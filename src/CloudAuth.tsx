import { createContext, useCallback, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { createClient, type Session } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://gxqsyjqvzgugivwnwxgz.supabase.co';
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_CeIbguiwJZr9WDqPOZY4og_AquTgPtT';
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
}) : null;

const LEGACY_KEYS = [
  'si_player_lab', 'si_team_roster', 'si_vod_intelligence', 'si_scrims', 'si_strategies',
  'si_vod_reviews', 'si_completed_lessons', 'si_practice_history'
] as const;

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

type CloudContextValue = {
  session: Session | null;
  authReady: boolean;
  workspaceReady: boolean;
  workspace: Record<string, unknown>;
  syncError: string;
  updateWorkspaceValue: (key: string, value: unknown) => void;
};

const CloudContext = createContext<CloudContextValue | null>(null);

export function AuthWorkspaceProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [workspace, setWorkspace] = useState<Record<string, unknown>>({});
  const [syncError, setSyncError] = useState('');
  const workspaceRef = useRef<Record<string, unknown>>({});
  const saveQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    if (!supabase) { setAuthReady(true); return; }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setSyncError(error.message);
      setSession(data.session);
      setAuthReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    const user = session?.user;
    if (!supabase || !user) {
      workspaceRef.current = {};
      setWorkspace({});
      setWorkspaceReady(true);
      return;
    }
    let active = true;
    setWorkspaceReady(false);
    setSyncError('');
    const load = async () => {
      const { data, error } = await supabase.from('user_workspace').select('workspace').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      let nextWorkspace: Record<string, unknown>;
      if (data?.workspace && typeof data.workspace === 'object' && !Array.isArray(data.workspace)) {
        nextWorkspace = data.workspace as Record<string, unknown>;
      } else {
        nextWorkspace = {};
        for (const key of LEGACY_KEYS) {
          const raw = localStorage.getItem(key);
          if (raw !== null) {
            try { nextWorkspace[key] = JSON.parse(raw) as unknown; } catch { /* Invalid legacy entries remain untouched for manual recovery. */ }
          }
        }
        const { error: saveError } = await supabase.from('user_workspace').upsert({
          user_id: user.id, workspace: nextWorkspace, updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' });
        if (saveError) throw saveError;
      }
      await supabase.from('profiles').upsert({
        id: user.id,
        display_name: typeof user.user_metadata?.full_name === 'string'
          ? user.user_metadata.full_name.slice(0, 100)
          : (user.email?.split('@')[0] ?? 'Player').slice(0, 100)
      }, { onConflict: 'id' });
      if (active) {
        workspaceRef.current = nextWorkspace;
        setWorkspace(nextWorkspace);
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

  const updateWorkspaceValue = useCallback((key: string, value: unknown) => {
    if (!supabase || !session?.user || !workspaceReady) return;
    const next = { ...workspaceRef.current, [key]: value };
    workspaceRef.current = next;
    setWorkspace(next);
    const userId = session.user.id;
    saveQueue.current = saveQueue.current.then(async () => {
      const { error } = await supabase.from('user_workspace').upsert({
        user_id: userId, workspace: next, updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
      if (error) setSyncError(error.message);
      else setSyncError('');
    }).catch((error: unknown) => {
      setSyncError(error instanceof Error ? error.message : 'Cloud save failed.');
    });
  }, [session?.user.id, workspaceReady]);

  return <CloudContext.Provider value={{ session, authReady, workspaceReady, workspace, syncError, updateWorkspaceValue }}>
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
  const { session, workspace, workspaceReady, updateWorkspaceValue } = useCloudContext();
  const defaultValue = typeof fallback === 'function' ? (fallback as () => T)() : fallback;
  const [guestValue, setGuestValue] = useState<T>(() => readLocal(key, defaultValue));

  useEffect(() => {
    if (!session) setGuestValue(readLocal(key, defaultValue));
  }, [session?.user.id, key]);

  const value = session
    ? (workspaceReady && Object.prototype.hasOwnProperty.call(workspace, key) ? workspace[key] as T : guestValue)
    : guestValue;

  const setValue: Dispatch<SetStateAction<T>> = (nextValue) => {
    const next = typeof nextValue === 'function' ? (nextValue as (previous: T) => T)(value) : nextValue;
    if (session) {
      updateWorkspaceValue(key, next);
    } else {
      setGuestValue(next);
      try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Guest mode remains usable when browser storage is unavailable. */ }
    }
  };
  return [value, setValue];
}

export function AccountControl({ lang }: { lang: 'en' | 'es' }) {
  const { session, authReady, workspaceReady, syncError } = useCloudContext();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const es = lang === 'es';
  const user = session?.user;
  const redirectTo = typeof window !== 'undefined' ? window.location.origin + import.meta.env.BASE_URL : undefined;

  const signInGoogle = async () => {
    if (!supabase) return;
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
    if (error) { setMessage(error.message); setBusy(false); }
  };
  const sendMagicLink = async () => {
    if (!supabase || !email.trim()) return;
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: redirectTo, shouldCreateUser: true }
    });
    setBusy(false);
    setMessage(error ? error.message : (es ? 'Revisa tu correo: hemos enviado un enlace de acceso.' : 'Check your inbox: a sign-in link has been sent.'));
  };
  const signOut = async () => {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    setMessage(error ? error.message : (es ? 'Sesión cerrada.' : 'Signed out.'));
    if (!error) setOpen(false);
  };

  return <div className="account-control">
    <button className="account-trigger" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>
      <span className="account-dot" />{user ? (user.email ?? (es ? 'Cuenta activa' : 'Account active')) : (es ? 'Acceder' : 'Sign in')}
    </button>
    {open && <section className="account-popover" aria-label={es ? 'Cuenta' : 'Account'}>
      <div className="account-popover-head">
        <div><small>PERSONAL WORKSPACE</small><h3>{user ? (es ? 'Tu cuenta' : 'Your account') : (es ? 'Accede al Instituto' : 'Access the Institute')}</h3></div>
        <button type="button" className="account-close" onClick={() => setOpen(false)} aria-label={es ? 'Cerrar' : 'Close'}>×</button>
      </div>
      {!supabase && <p className="account-message">{es ? 'La conexión cloud todavía no está configurada en el despliegue.' : 'Cloud connection is not configured in this deployment yet.'}</p>}
      {user ? <>
        <p className="account-email">{user.email}</p>
        <p className="account-sync"><span className="account-dot" />{workspaceReady ? (es ? 'Espacio sincronizado' : 'Workspace synced') : (es ? 'Sincronizando datos…' : 'Syncing workspace…')}</p>
        {syncError && <p className="account-error">{syncError}</p>}
        <button className="account-action" type="button" onClick={signOut} disabled={busy}>{es ? 'Cerrar sesión' : 'Sign out'}</button>
      </> : <>
        <p className="account-copy">{es ? 'El contenido público sigue abierto. Inicia sesión para guardar tu progreso y tus espacios personales en la nube.' : 'Public content stays open. Sign in to save your progress and personal workspaces to the cloud.'}</p>
        <button className="account-action account-google" type="button" onClick={signInGoogle} disabled={!supabase || busy}>{busy ? '…' : 'G'} {es ? 'Continuar con Google' : 'Continue with Google'}</button>
        <label className="account-email-label">{es ? 'O accede con tu correo' : 'Or use your email'}<input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" /></label>
        <button className="account-action" type="button" onClick={sendMagicLink} disabled={!supabase || busy || !email.includes('@')}>{es ? 'Enviar enlace de acceso' : 'Send sign-in link'}</button>
        <button className="account-action account-apple" type="button" disabled title={es ? 'Requiere configuración de Apple Developer' : 'Requires Apple Developer configuration'}>Apple · {es ? 'Próximamente' : 'Coming soon'}</button>
        <small className="account-footnote">{es ? 'No guardamos contraseñas. El correo usa un enlace de un solo uso.' : 'No passwords are stored. Email sign-in uses a one-time link.'}</small>
      </>}
      {message && <p className="account-message" role="status">{message}</p>}
      {!authReady && <small className="account-footnote">{es ? 'Comprobando sesión…' : 'Checking session…'}</small>}
    </section>}
  </div>;
}
