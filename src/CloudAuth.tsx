import { createPortal } from 'react-dom';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from 'react';
import { createClient, type Session } from '@supabase/supabase-js';
import { migrateLegacyWorkspace } from './legacyMigration';
import { shakeField } from './shake';
import { applyWorkspaceUpdate, clearGuestWorkspace, createDebouncedSave, mergeGuestIntoCloud, readGuestWorkspace, writeGuestWorkspace } from './workspaceSync';

const safeStorage = () => { try { return typeof window !== 'undefined' ? window.localStorage : undefined; } catch { return undefined; } };

type WorkspaceSave = { userId: string; accessToken: string; workspace: Record<string, unknown> };

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://gxqsyjqvzgugivwnwxgz.supabase.co';
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_CeIbguiwJZr9WDqPOZY4og_AquTgPtT';
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
}) : null;

type CloudContextValue = {
  session: Session | null;
  authReady: boolean;
  workspaceReady: boolean;
  workspace: Record<string, unknown>;
  syncError: string;
  updateWorkspaceValue: (key: string, value: SetStateAction<unknown>, fallback?: unknown) => void;
  flushPendingSave: () => Promise<void>;
};

const CloudContext = createContext<CloudContextValue | null>(null);

export function AuthWorkspaceProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [workspace, setWorkspace] = useState<Record<string, unknown>>({});
  const [syncError, setSyncError] = useState('');
  const workspaceRef = useRef<Record<string, unknown>>({});
  const sessionRef = useRef<Session | null>(null);
  const authTransition = useRef<Promise<void>>(Promise.resolve());
  const saveDebouncer = useRef(createDebouncedSave<WorkspaceSave>(async ({ userId, accessToken, workspace: nextWorkspace }) => {
    if (!supabase || sessionRef.current?.user.id !== userId) return;
    const response = await fetch(`${supabaseUrl}/rest/v1/user_workspace?on_conflict=user_id`, {
      method: 'POST',
      keepalive: true,
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        user_id: userId,
        workspace: nextWorkspace,
        updated_at: new Date().toISOString()
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      const message = detail || `Cloud save failed (HTTP ${response.status}).`;
      if (sessionRef.current?.user.id === userId) setSyncError(message);
      throw new Error(message);
    }
    if (sessionRef.current?.user.id === userId) setSyncError('');
  }, 800));

  useEffect(() => {
    const flush = () => {
      void saveDebouncer.current.flush({ keepalive: true }).catch((error: unknown) => {
        setSyncError(error instanceof Error ? error.message : 'Cloud save failed.');
      });
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', flush);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, []);

  useEffect(() => {
    if (!supabase) { setAuthReady(true); return; }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setSyncError(error.message);
      sessionRef.current = data.session;
      setSession(data.session);
      setAuthReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      authTransition.current = authTransition.current.then(async () => {
        if (!active) return;
        const previous = sessionRef.current;
        if (previous?.user.id !== nextSession?.user.id && previous?.user.id) {
          try {
            await saveDebouncer.current.flush({
              shouldSave: (pending) => pending.userId === previous.user.id && sessionRef.current?.user.id === previous.user.id
            });
          } catch (error) {
            setSyncError(error instanceof Error ? error.message : 'Pending workspace save failed.');
          }
        }
        sessionRef.current = nextSession;
        setSession(nextSession);
        setAuthReady(true);
      });
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    const user = session?.user;
    if (!supabase || !user) {
      // Guest mode: progress lives in this browser until the player signs in.
      const guest = readGuestWorkspace(safeStorage());
      workspaceRef.current = guest;
      setWorkspace(guest);
      setWorkspaceReady(true);
      return;
    }
    let active = true;
    setWorkspaceReady(false);
    setSyncError('');
    const load = async () => {
      const result = await migrateLegacyWorkspace({
        userId: user.id,
        storage: localStorage,
        loadCloud: async () => {
          const { data, error } = await supabase.from('user_workspace')
            .select('workspace').eq('user_id', user.id).maybeSingle();
          if (error) throw error;
          return data?.workspace && typeof data.workspace === 'object' && !Array.isArray(data.workspace)
            ? data.workspace as Record<string, unknown>
            : null;
        },
        saveCloud: async (nextWorkspace) => {
          const { error } = await supabase.from('user_workspace').upsert({
            user_id: user.id, workspace: nextWorkspace, updated_at: new Date().toISOString()
          }, { onConflict: 'user_id' });
          if (error) throw error;
        },
        readCloud: async () => {
          const { data, error } = await supabase.from('user_workspace')
            .select('workspace').eq('user_id', user.id).maybeSingle();
          if (error) throw error;
          return data?.workspace && typeof data.workspace === 'object' && !Array.isArray(data.workspace)
            ? data.workspace as Record<string, unknown>
            : null;
        },
        upsertProfile: async () => {
          const { error } = await supabase.from('profiles').upsert({
            id: user.id,
            display_name: typeof user.user_metadata?.full_name === 'string'
              ? user.user_metadata.full_name.slice(0, 100)
              : (user.email?.split('@')[0] ?? 'Player').slice(0, 100)
          }, { onConflict: 'id' });
          if (error) throw error;
        }
      });
      let finalWorkspace = result.workspace;
      let guestError = '';
      const guest = readGuestWorkspace(safeStorage());
      if (Object.keys(guest).length) {
        const { merged, changed } = mergeGuestIntoCloud(result.workspace, guest);
        try {
          if (changed) {
            const { error } = await supabase.from('user_workspace').upsert({
              user_id: user.id, workspace: merged, updated_at: new Date().toISOString()
            }, { onConflict: 'user_id' });
            if (error) throw error;
          }
          finalWorkspace = merged;
          clearGuestWorkspace(safeStorage());
        } catch (error) {
          // Keep the guest copy so nothing is lost; retry on next sign-in.
          guestError = error instanceof Error ? error.message : 'Guest progress could not be synced.';
        }
      }
      if (active) {
        result.workspace = finalWorkspace;
        if (guestError) result.syncError = [result.syncError, guestError].filter(Boolean).join(' / ');
        workspaceRef.current = result.workspace;
        setWorkspace(result.workspace);
        setSyncError(result.syncError);
        setWorkspaceReady(true);
      }
    };
    load().catch((error: unknown) => {
      if (!active) return;
      setSyncError(error instanceof Error ? error.message : 'Cloud workspace could not be loaded.');
      setWorkspaceReady(true);
    });
    return () => { active = false; };
  }, [session?.user.id]);

  const updateWorkspaceValue = useCallback((key: string, value: SetStateAction<unknown>, fallback?: unknown) => {
    if (!session?.user) {
      const next = applyWorkspaceUpdate(workspaceRef.current, key, value, fallback);
      workspaceRef.current = next;
      setWorkspace(next);
      if (!writeGuestWorkspace(safeStorage(), next)) setSyncError('This browser blocked local storage; progress will be lost when you close the tab. / Este navegador bloquea el almacenamiento local.');
      return;
    }
    if (!workspaceReady) {
      setSyncError('Your workspace is still loading. Please try saving again.');
      return;
    }
    const next = applyWorkspaceUpdate(workspaceRef.current, key, value, fallback);
    workspaceRef.current = next;
    setWorkspace(next);
    saveDebouncer.current.schedule({ userId: session.user.id, accessToken: session.access_token, workspace: next });
  }, [session?.user.id, workspaceReady]);

  const flushPendingSave = useCallback(async () => {
    const userId = sessionRef.current?.user.id;
    if (!userId) return;
    await saveDebouncer.current.flush({
      shouldSave: (pending) => pending.userId === userId && sessionRef.current?.user.id === userId
    });
  }, []);

  return <CloudContext.Provider value={{ session, authReady, workspaceReady, workspace, syncError, updateWorkspaceValue, flushPendingSave }}>
    {syncError && !session && <div role="alert" aria-live="assertive" style={{ position: 'fixed', zIndex: 9999, left: '50%', bottom: 16, transform: 'translateX(-50%)', maxWidth: 'min(92vw, 560px)', padding: '12px 16px', border: '1px solid #b45309', borderRadius: 8, background: '#451a03', color: '#fff7ed', boxShadow: '0 8px 28px #0005' }}>{syncError}</div>}
    {children}
  </CloudContext.Provider>;
}

export function useCloudAuth() {
  const { session, authReady, workspaceReady, syncError } = useCloudContext();
  return { session, user: session?.user ?? null, authReady, workspaceReady, syncError };
}

function useCloudContext() {
  const value = useContext(CloudContext);
  if (!value) throw new Error('Cloud hooks must be used inside AuthWorkspaceProvider.');
  return value;
}

export function useWorkspaceState<T>(key: string, fallback: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
  const { workspace, workspaceReady, updateWorkspaceValue } = useCloudContext();
  const defaultValue = typeof fallback === 'function' ? (fallback as () => T)() : fallback;
  const value = workspaceReady && Object.prototype.hasOwnProperty.call(workspace, key)
    ? workspace[key] as T
    : defaultValue;

  const setValue: Dispatch<SetStateAction<T>> = (nextValue) => {
    updateWorkspaceValue(key, nextValue as SetStateAction<unknown>, defaultValue);
  };
  return [value, setValue];
}

export function AccountControl({ lang }: { lang: 'en' | 'es' }) {
  const { session, authReady, workspaceReady, syncError, flushPendingSave } = useCloudContext();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [profile, setProfile] = useState({ username: '', gamerTag: '', platform: 'PC' });
  const [profileReady, setProfileReady] = useState(false);
  const [profileBusy, setProfileBusy] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const es = lang === 'es';
  const user = session?.user;
  const redirectTo = 'https://hexdrifter0.github.io/siege-institute/';

  useEffect(() => {
    if (!user || !supabase) { setProfileReady(false); return; }
    let active = true;
    setProfileReady(false);
    void (async () => {
      try {
        const { data, error } = await supabase.from('profiles').select('username,gamer_tag,platform').eq('id', user.id).maybeSingle();
        if (!active) return;
        if (error) {
          setMessage(es ? 'No se pudo cargar el perfil. Inténtalo de nuevo.' : 'Could not load your profile. Please try again.');
          setProfileReady(true);
          return;
        }
        const next = { username: data?.username ?? '', gamerTag: data?.gamer_tag ?? '', platform: data?.platform ?? 'PC' };
        setProfile(next);
        setProfileReady(true);
        if (!next.username) setOpen(true);
      } catch {
        if (active) { setMessage(es ? 'No se pudo cargar el perfil.' : 'Could not load your profile.'); setProfileReady(true); }
      }
    })();
    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusable = () => Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])'
    ) ?? []).filter(element => element.offsetParent !== null);
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); return; }
      if (event.key !== 'Tab') return;
      const elements = focusable();
      if (!elements.length) { event.preventDefault(); return; }
      const first = elements[0], last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  const signInGoogle = async () => {
    if (!supabase) return;
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
    if (error) { setMessage(error.message); setBusy(false); }
  };
  const sendMagicLink = async () => {
    if (!email.trim()) shakeField('si-login-email');
    if (!supabase || !email.trim()) return;
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: redirectTo, shouldCreateUser: true }
    });
    setBusy(false);
    if (error) shakeField('si-login-email');
    setMessage(error ? error.message : (es ? `Revisa ${email.trim()}: hemos enviado un enlace de acceso.` : `Check ${email.trim()}: a sign-in link has been sent.`));
  };
  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || !user) return;
    const username = profile.username.trim();
    if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
      setMessage(es ? 'El usuario debe tener entre 3 y 20 caracteres: letras, números o _.': 'Username must be 3–20 characters using letters, numbers or _.');
      shakeField('si-profile-username');
      return;
    }
    setProfileBusy(true); setMessage('');
    const { error } = await supabase.from('profiles').upsert({
      id: user.id, username, display_name: username,
      gamer_tag: profile.gamerTag.trim() || null,
      platform: profile.platform,
      updated_at: new Date().toISOString()
    }, { onConflict: 'id' });
    setProfileBusy(false);
    if (error) {
      const duplicate = error.code === '23505' || /profiles_username_unique_ci|duplicate key/i.test(error.message);
      setMessage(duplicate ? (es ? 'Ese nombre de usuario ya está ocupado. Prueba otro.' : 'That username is already taken. Try another.') : error.message);
      return;
    }
    setProfile(current => ({ ...current, username }));
    setMessage(es ? 'Perfil guardado correctamente.' : 'Profile saved successfully.');
  };

  const signOut = async () => {
    if (!supabase || !user) return;
    setBusy(true);
    setMessage('');
    try {
      await flushPendingSave();
    } catch (error) {
      setBusy(false);
      setMessage(error instanceof Error ? error.message : (es ? 'No se pudieron guardar los cambios pendientes.' : 'Pending changes could not be saved.'));
      return;
    }
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    setMessage(error ? error.message : (es ? 'Sesión cerrada.' : 'Signed out.'));
    if (!error) setOpen(false);
  };

  return <div className="account-control">
    <button ref={triggerRef} className="account-trigger" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-haspopup="dialog">
      <span className="account-dot" />{user ? (profile.username || (es ? 'Mi cuenta' : 'My account')) : (es ? 'Iniciar sesión' : 'Sign in')}
    </button>
    {open && createPortal(<div className="account-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section ref={dialogRef} className="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-modal-title">
        <div className="account-modal-topline"><span>SI / ACCOUNT ACCESS</span><span>SECURE WORKSPACE</span></div>
        <div className="account-popover-head">
          <div><small>{user ? 'PERSONAL WORKSPACE' : 'SIEGE INSTITUTE · MEMBER ACCESS'}</small><h3 id="account-modal-title">{user ? (es ? 'Tu cuenta' : 'Your account') : (es ? 'Accede al Instituto' : 'Access the Institute')}</h3></div>
          <button type="button" className="account-close" onClick={() => setOpen(false)} aria-label={es ? 'Cerrar' : 'Close'}>×</button>
        </div>
        {!supabase && <p className="account-message">{es ? 'La conexión cloud todavía no está configurada en el despliegue.' : 'Cloud connection is not configured in this deployment yet.'}</p>}
        {user ? <>
          <p className="account-copy">{es ? 'Tu identidad de jugador se guarda en tu cuenta y se reconoce automáticamente cada vez que vuelvas a entrar.' : 'Your player identity is saved to your account and recognised automatically whenever you sign in again.'}</p>
          <p className="account-email">{user.email}</p>
          {!profileReady ? <p className="account-sync">{es ? 'Cargando perfil…' : 'Loading profile…'}</p> : <form className="account-profile-form" onSubmit={saveProfile}>
            <label className="account-email-label">{es ? 'Usuario de Siege Institute' : 'Siege Institute username'}<input id="si-profile-username" onInvalid={event=>shakeField(event.currentTarget)} required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]{3,20}" autoComplete="nickname" value={profile.username} onChange={event => setProfile(current => ({ ...current, username: event.target.value }))} placeholder="YourPlayerName" /></label>
            <small className="account-footnote">{es ? 'Único · 3–20 caracteres · letras, números y guion bajo.' : 'Unique · 3–20 characters · letters, numbers and underscores.'}</small>
            <label className="account-email-label">{es ? 'Ubisoft ID / nombre en Siege (opcional)' : 'Ubisoft ID / Siege name (optional)'}<input maxLength={64} autoComplete="off" value={profile.gamerTag} onChange={event => setProfile(current => ({ ...current, gamerTag: event.target.value }))} placeholder="Ubisoft username" /></label>
            <small className="account-footnote">{es ? 'Se asocia a tu perfil, pero no verifica la titularidad ni inicia sesión en Ubisoft.' : 'This links the name to your profile; it does not verify ownership or sign in to Ubisoft.'}</small>
            <label className="account-email-label">{es ? 'Plataforma' : 'Platform'}<select value={profile.platform} onChange={event => setProfile(current => ({ ...current, platform: event.target.value }))}><option>PC</option><option>PlayStation</option><option>Xbox</option></select></label>
            <button className="account-action account-email-submit" type="submit" disabled={profileBusy || !profile.username.trim()}>{profileBusy ? (es ? 'Guardando…' : 'Saving…') : (es ? 'Guardar identidad' : 'Save player identity')}</button>
          </form>}
          <p className="account-sync"><span className="account-dot" />{workspaceReady ? (es ? 'Espacio sincronizado' : 'Workspace synced') : (es ? 'Sincronizando datos…' : 'Syncing workspace…')}</p>
          {syncError && <p className="account-error">{syncError}</p>}
          <button className="account-action" type="button" onClick={signOut} disabled={busy}>{busy ? '…' : (es ? 'Cerrar sesión' : 'Sign out')}</button>
        </> : <>
          <p className="account-copy">{es ? 'Todo funciona sin cuenta: tu progreso se guarda en este navegador. Inicia sesión para pasarlo a la nube y usarlo en otros dispositivos.' : 'Everything works without an account: your progress is saved in this browser. Sign in to move it to the cloud and use it on other devices.'}</p>
          <div className="account-provider-grid">
            <button className="account-action account-google" type="button" onClick={signInGoogle} disabled={!supabase || busy}><span className="provider-g" aria-hidden="true">G</span>{es ? 'Continuar con Google' : 'Continue with Google'}</button>
          </div>
          <div className="account-divider"><span>{es ? 'O CON TU CORREO' : 'OR CONTINUE WITH EMAIL'}</span></div>
          <label className="account-email-label">{es ? 'Dirección de correo' : 'Email address'}<input id="si-login-email" type="email" autoComplete="email" autoFocus value={email} onChange={event => setEmail(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && email.includes('@') && !busy) void sendMagicLink(); }} placeholder="you@example.com" /></label>
          <button className="account-action account-email-submit" type="button" onClick={sendMagicLink} disabled={!supabase || busy || !email.includes('@')}>{busy ? (es ? 'Enviando…' : 'Sending…') : (es ? 'Enviar enlace de acceso' : 'Send sign-in link')}</button>
          <small className="account-footnote">{es ? 'Sin contraseñas. Recibirás un enlace de un solo uso en tu correo.' : 'No passwords. We will send a one-time sign-in link to your inbox.'}</small>
        </>}
        {syncError && !user && <p className="account-error" role="alert">{syncError}</p>}
        {message && <p className="account-message" role="status">{message}</p>}
        {!authReady && <small className="account-footnote">{es ? 'Comprobando sesión…' : 'Checking session…'}</small>}
        <div className="account-modal-footer"><span>INDEPENDENT COMPETITIVE KNOWLEDGE PLATFORM</span><span>SECURE ACCESS</span></div>
      </section>
    </div>, document.body)}
  </div>;
}
