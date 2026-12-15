import { featureFlags } from './featureFlags';
import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { supabase, useCloudAuth } from './CloudAuth';

type Language = 'en' | 'es';
type Submission = { id: string; claimed_rank: string; claimed_division: string | null; season: string; verification_status: string; submitted_at: string; reviewer_note: string | null };
type Entitlement = { feature_key: string; grant_reason: string; granted_at: string; expires_at: string | null };
declare global { interface Window { Tesseract?: { recognize: (image: File, lang: string, options?: Record<string, unknown>) => Promise<{ data: { text: string } }> } } }

const ranks = ['Unranked','Copper','Bronze','Silver','Gold','Platinum','Emerald','Diamond','Champion'];
const divisions = ['I','II','III','IV','V'];
const features: Record<string,{en:string;es:string}> = {
  advanced_vod: {en:'Advanced VOD analysis',es:'Análisis VOD avanzado'},
  team_analytics: {en:'Team analytics',es:'Analítica de equipo'},
  competitive_lab: {en:'Competitive Lab',es:'Laboratorio competitivo'},
  scouting_tools: {en:'Scouting tools',es:'Herramientas de scouting'}
};

export default function PlayerOnboarding({lang}:{lang:Language}) {
  const { user } = useCloudAuth();
  const es = lang === 'es';
  const [platform,setPlatform] = useState('PC');
  const [ubisoftName,setUbisoftName] = useState('');
  const [rank,setRank] = useState('Unranked');
  const [division,setDivision] = useState('V');
  const [season,setSeason] = useState('Y11S4');
  const [file,setFile] = useState<File|null>(null);
  const [ocrText,setOcrText] = useState('');
  const [ocrRank,setOcrRank] = useState('');
  const [ocrBusy,setOcrBusy] = useState(false);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [submissions,setSubmissions] = useState<Submission[]>([]);
  const [entitlements,setEntitlements] = useState<Entitlement[]>([]);
  const [answers,setAnswers] = useState<string[]>(['','','','','']);
  const [diagnosticSaved,setDiagnosticSaved] = useState(false);

  const score = useMemo(() => answers.filter(Boolean).length, [answers]);
  const recommended = useMemo(() => {
    const focus = ['Fundamentos y estado de ronda','Mecánicas y control de mira','Información y comunicación','Posicionamiento y control del mapa','Decisión y adaptación'];
    return focus.filter((_,i)=>answers[i] !== 'confident');
  },[answers]);

  useEffect(() => {
    if (!user || !supabase) { setSubmissions([]); setEntitlements([]); return; }
    let active = true;
    void Promise.all([
      supabase.from('player_rank_submissions').select('id,claimed_rank,claimed_division,season,verification_status,submitted_at,reviewer_note').order('submitted_at',{ascending:false}).limit(5),
      supabase.from('player_feature_entitlements').select('feature_key,grant_reason,granted_at,expires_at').order('granted_at',{ascending:false})
    ]).then(([s,e]) => {
      if (!active) return;
      if (!s.error) setSubmissions((s.data ?? []) as Submission[]);
      if (!e.error) setEntitlements((e.data ?? []) as Entitlement[]);
    });
    return () => { active = false; };
  },[user?.id]);

  useEffect(() => {
    if (!user || !supabase) return;
    let active = true;
    void supabase.from('player_diagnostics').select('answers').eq('user_id',user.id).maybeSingle().then(({data,error})=>{
      if (!active || error || !data?.answers || !Array.isArray(data.answers)) return;
      setAnswers(data.answers.slice(0,5).map((value:unknown)=>typeof value==='string'?value:''));
      setDiagnosticSaved(true);
    });
    return () => { active = false; };
  },[user?.id]);

  useEffect(() => {
    if (window.Tesseract) return;
    const existing = document.querySelector<HTMLScriptElement>('script[data-si-ocr]');
    if (existing) return;
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    script.async = true;
    script.dataset.siOcr = 'true';
    document.head.appendChild(script);
  },[]);

  const handleFile = async (event:ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    setFile(null); setOcrText(''); setOcrRank(''); setMessage('');
    if (!selected) return;
    if (!['image/jpeg','image/png','image/webp'].includes(selected.type) || selected.size > 5*1024*1024) {
      setMessage(es?'Usa una imagen JPG, PNG o WebP de máximo 5 MB.':'Choose a JPG, PNG or WebP image up to 5 MB.');
      event.target.value = '';
      return;
    }
    setFile(selected);
    setOcrBusy(true);
    try {
      let engine = window.Tesseract;
      for (let i=0; !engine && i<30; i++) await new Promise(resolve=>setTimeout(resolve,300));
      engine = window.Tesseract;
      if (!engine) throw new Error('OCR library unavailable');
      const result = await engine.recognize(selected,'eng');
      const text = result.data.text.slice(0,5000);
      setOcrText(text);
      const detected = ranks.find(r=>r!=='Unranked' && new RegExp('\\b'+r+'\\b','i').test(text));
      if (detected) { setOcrRank(detected); setRank(detected); }
      setMessage(detected ? (es?'Rango detectado por OCR. Compruébalo antes de enviar.':'OCR detected a rank. Check it before submitting.') : (es?'OCR ejecutado, pero no se ha identificado un rango con suficiente confianza. Selecciónalo manualmente.':'OCR ran, but no rank could be identified confidently. Select it manually.'));
    } catch {
      setMessage(es?'No se pudo ejecutar el OCR. Puedes continuar seleccionando el rango manualmente.':'OCR could not run. You can continue by selecting the rank manually.');
    } finally { setOcrBusy(false); }
  };

  const submit = async () => {
    if (!user || !supabase || !file || !ubisoftName.trim()) return;
    setBusy(true); setMessage('');
    try {
      const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
      const path = user.id + '/' + crypto.randomUUID() + '.' + ext;
      const upload = await supabase.storage.from('rank-evidence').upload(path,file,{contentType:file.type,upsert:false});
      if (upload.error) throw upload.error;
      const insert = await supabase.from('player_rank_submissions').insert({
        user_id:user.id, platform, ubisoft_name:ubisoftName.trim(), claimed_rank:rank,
        claimed_division:rank==='Unranked'?null:division, season, screenshot_path:path,
        ocr_text:ocrText || null, ocr_rank:ocrRank || null, verification_status:'pending'
      });
      if (insert.error) {
        await supabase.storage.from('rank-evidence').remove([path]);
        throw insert.error;
      }
      const refreshed = await supabase.from('player_rank_submissions').select('id,claimed_rank,claimed_division,season,verification_status,submitted_at,reviewer_note').order('submitted_at',{ascending:false}).limit(5);
      if (!refreshed.error) setSubmissions((refreshed.data ?? []) as Submission[]);
      setFile(null); setOcrText(''); setOcrRank('');
      setMessage(es?'Evidencia enviada. Tu rango figura como pendiente de revisión; todavía no desbloquea funciones.':'Evidence submitted. Your rank is pending review and does not unlock features yet.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : (es?'No se pudo enviar la evidencia.':'Could not submit evidence.'));
    } finally { setBusy(false); }
  };

  const saveDiagnostic = async () => {
    if (!user || !supabase || answers.some(a=>!a)) return;
    setBusy(true);
    const { error } = await supabase.from('player_diagnostics').upsert({
      user_id:user.id, answers, score, recommended, completed_at:new Date().toISOString()
    },{onConflict:'user_id'});
    setBusy(false);
    setDiagnosticSaved(!error);
    setMessage(error ? error.message : (es?'Diagnóstico guardado en tu espacio personal.':'Diagnostic saved to your personal workspace.'));
  };

  const statusLabel = (status:string) => status==='verified'?(es?'Verificado':'Verified'):status==='rejected'?(es?'Rechazado':'Rejected'):status==='needs_review'?(es?'Revisión adicional':'Needs review'):(es?'Pendiente':'Pending');
  return <section className="block si-onboarding">
    <div className="si-onboarding-heading"><small>PLAYER DEVELOPMENT / ONBOARDING</small><h2>{es?'Configura tu perfil competitivo':'Set up your competitive profile'}</h2><p>{es?'El rango orienta el punto de partida; el diagnóstico identifica competencias. Una captura no se considera verificada hasta su revisión.':'Rank helps orient the starting point; the diagnostic identifies competencies. A screenshot is not verified until reviewed.'}</p></div>
    {!user ? <div className="notice"><b>i</b><span>{es?'Inicia sesión para guardar tu diagnóstico y enviar evidencias de rango.':'Sign in to save your diagnostic and submit rank evidence.'}</span></div> : <>
      <div className="si-onboarding-grid">
        {featureFlags.rankUpload && <article className="si-onboarding-card">
          <small>01 / RANK EVIDENCE</small><h3>{es?'Verificación de rango':'Rank verification'}</h3>
          <p>{es?'Selecciona plataforma, Ubisoft ID, rango y temporada. Adjunta una captura legible de la pantalla de rango.':'Choose platform, Ubisoft ID, rank and season. Attach a readable screenshot of the rank screen.'}</p>
          <label>{es?'Plataforma':'Platform'}<select value={platform} onChange={e=>setPlatform(e.target.value)}><option>PC</option><option>PlayStation</option><option>Xbox</option></select></label>
          <label>Ubisoft ID<input value={ubisoftName} onChange={e=>setUbisoftName(e.target.value)} maxLength={64} placeholder="Ubisoft username"/></label>
          <div className="si-onboarding-row"><label>{es?'Rango':'Rank'}<select value={rank} onChange={e=>setRank(e.target.value)}>{ranks.map(r=><option key={r}>{r}</option>)}</select></label>{rank!=='Unranked'&&<label>{es?'División':'Division'}<select value={division} onChange={e=>setDivision(e.target.value)}>{divisions.map(d=><option key={d}>{d}</option>)}</select></label>}</div>
          <label>{es?'Temporada':'Season'}<input value={season} onChange={e=>setSeason(e.target.value.toUpperCase())} maxLength={12}/></label>
          <label className="si-upload-label">{es?'Captura de rango (máx. 5 MB)':'Rank screenshot (max 5 MB)'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile}/></label>
          {ocrBusy&&<p className="si-muted">{es?'Analizando imagen con OCR…':'Reading image with OCR…'}</p>}
          {ocrRank&&<p className="si-ocr-result">{es?'Rango detectado:':'Detected rank:'} <b>{ocrRank}</b> · {es?'confirma manualmente':'confirm manually'}</p>}
          <button className="primary" type="button" disabled={!file||!ubisoftName.trim()||busy||ocrBusy} onClick={submit}>{busy?(es?'Enviando…':'Submitting…'):(es?'Enviar para revisión':'Submit for review')}</button>
          <small className="si-muted">{es?'La imagen se guarda en almacenamiento privado y solo tu cuenta puede leerla. No se conecta a Ubisoft ni se solicitan credenciales.':'The image is stored privately and only your account can read it. No Ubisoft connection or credentials are requested.'}</small>
        </article>}
        <article className="si-onboarding-card">
          <small>02 / COMPETENCY DIAGNOSTIC</small><h3>{es?'Diagnóstico inicial':'Initial diagnostic'}</h3>
          <p>{es?'Indica tu nivel de confianza actual. No es un examen; genera prioridades de aprendizaje.':'Rate your current confidence. This is not an exam; it generates learning priorities.'}</p>
          {['Fundamentos y estado de ronda','Mecánicas y control de mira','Información y comunicación','Posicionamiento y control del mapa','Decisión y adaptación'].map((topic,i)=><label key={topic}>{es?topic:['Round fundamentals','Mechanics and crosshair control','Information and communication','Positioning and map control','Decision-making and adaptation'][i]}<select value={answers[i]} onChange={e=>setAnswers(old=>old.map((a,j)=>j===i?e.target.value:a))}><option value="">{es?'Selecciona…':'Choose…'}</option><option value="new">{es?'Necesito aprenderlo':'Need to learn'}</option><option value="some">{es?'Lo conozco, pero fallo':'Know it, inconsistent'}</option><option value="confident">{es?'Lo domino con consistencia':'Consistent mastery'}</option></select></label>)}
          <div className="si-diagnostic-result"><b>{score}/5</b><span>{es?'áreas evaluadas':'areas assessed'}</span><p>{es?'Prioridades sugeridas:':'Suggested priorities:'} {recommended.length?recommended.join(' · '):(es?'Mantener y validar con ejercicios prácticos.':'Maintain and validate through practical drills.')}</p></div>
          <button className="primary" type="button" disabled={answers.some(a=>!a)||busy} onClick={saveDiagnostic}>{diagnosticSaved?(es?'Diagnóstico guardado':'Diagnostic saved'):(es?'Guardar diagnóstico':'Save diagnostic')}</button>
        </article>
      </div>
      <article className="si-onboarding-card si-entitlements">
        <small>03 / ACCESS & PROGRESSION</small><h3>{es?'Funciones y desbloqueos':'Features and unlocks'}</h3>
        <p>{es?'Los desbloqueos se asignan después de verificar la evidencia. El rango declarado o el OCR por sí solos no conceden acceso.':'Unlocks are assigned after evidence review. A self-declared rank or OCR alone never grants access.'}</p>
        <div className="si-feature-grid">{Object.entries(features).map(([key,name])=>{const grant=entitlements.find(e=>e.feature_key===key && (!e.expires_at || new Date(e.expires_at)>new Date()));return <div className="si-feature" key={key}><b>{es?name.es:name.en}</b><span className={grant?'is-unlocked':'is-locked'}>{grant?(es?'DESBLOQUEADO':'UNLOCKED'):(es?'BLOQUEADO':'LOCKED')}</span></div>})}</div>
        <h4>{es?'Historial de verificaciones':'Verification history'}</h4>
        {!submissions.length?<p className="si-muted">{es?'Todavía no has enviado evidencias.':'No evidence submitted yet.'}</p>:submissions.map(s=><div className="si-submission" key={s.id}><span>{s.claimed_rank}{s.claimed_division?' · '+s.claimed_division:''} · {s.season}</span><b>{statusLabel(s.verification_status)}</b>{s.reviewer_note&&<small>{s.reviewer_note}</small>}</div>)}
      </article>
    </>}
    {message&&<p className="account-message" role="status">{message}</p>}
  </section>;
}
