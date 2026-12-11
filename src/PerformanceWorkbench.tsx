import { useMemo, useRef, useState } from 'react';
import './PerformanceWorkbench.css';
import { localizeTree, type Language } from './i18n';
import { useCloudAuth, useWorkspaceState } from './CloudAuth';

type VodEvent = {
  id: string;
  round: number;
  timestamp: string;
  phase: 'Preparation' | 'Action' | 'Post-round';
  category: 'Information' | 'Positioning' | 'Utility' | 'Decision' | 'Execution' | 'Communication' | 'Trade';
  observation: string;
  decision: string;
  learning: string;
  createdAt: string;
};

type VodReview = {
  id: string;
  map: string;
  mode: string;
  opponent: string;
  matchDate: string;
  events: VodEvent[];
};

const VOD_KEY = 'si_vod_reviews';
const COMPLETED_KEY = 'si_completed_lessons';
const HISTORY_KEY = 'si_practice_history';
const MAX_REVIEWS = 50;
const MAX_EVENTS = 300;

function isValidVodEvent(value: unknown): value is VodEvent {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && item.id.length <= 100 &&
    typeof item.createdAt === 'string' && !Number.isNaN(Date.parse(item.createdAt)) &&
    typeof item.timestamp === 'string' && /^\\d{1,2}:\\d{2}$/.test(item.timestamp) &&
    Number(item.timestamp.split(':')[1]) <= 59 &&
    typeof item.round === 'number' && Number.isInteger(item.round) && item.round >= 1 && item.round <= 9 &&
    ['Preparation', 'Action', 'Post-round'].includes(String(item.phase)) &&
    ['Information', 'Positioning', 'Utility', 'Decision', 'Execution', 'Communication', 'Trade'].includes(String(item.category)) &&
    ['observation', 'decision', 'learning'].every((key) => typeof item[key] === 'string' && (item[key] as string).length <= 500);
}

function isValidVodReview(value: unknown): value is VodReview {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && item.id.length <= 100 &&
    typeof item.map === 'string' && item.map.length <= 60 &&
    typeof item.mode === 'string' && item.mode.length <= 40 &&
    typeof item.opponent === 'string' && item.opponent.length <= 80 &&
    typeof item.matchDate === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(item.matchDate) &&
    Array.isArray(item.events) && item.events.length <= MAX_EVENTS &&
    item.events.every(isValidVodEvent);
}

function readReviews(): VodReview[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(VOD_KEY) || '[]');
    if (!Array.isArray(value)) return [];
    return value.filter(isValidVodReview).slice(0, MAX_REVIEWS);
  } catch {
    return [];
  }
}

function readArray(key: string): unknown[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function isValidBackup(value: unknown): value is {
  schemaVersion: number;
  data: { completedLessons: unknown[]; practiceHistory: unknown[]; vodReviews: VodReview[] };
} {
  if (!value || typeof value !== 'object') return false;
  const backup = value as Record<string, unknown>;
  if (backup.schemaVersion !== 1 || !backup.data || typeof backup.data !== 'object') return false;
  const data = backup.data as Record<string, unknown>;
  const validPracticeSession = (session: unknown) => {
    if (!session || typeof session !== 'object') return false;
    const item = session as Record<string, unknown>;
    return typeof item.id === 'string' && item.id.length <= 100 &&
      typeof item.date === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(item.date) &&
      typeof item.focus === 'string' && item.focus.length <= 80 &&
      typeof item.duration === 'number' && Number.isInteger(item.duration) && item.duration >= 1 && item.duration <= 240 &&
      typeof item.notes === 'string' && item.notes.length <= 2000 &&
      Array.isArray(item.blocks) && item.blocks.length <= 20 &&
      item.blocks.every((block) => typeof block === 'string' && block.length <= 80);
  };
  return Array.isArray(data.completedLessons) &&
    data.completedLessons.length <= 1000 &&
    data.completedLessons.every((lesson) => typeof lesson === 'string' && lesson.length <= 120) &&
    Array.isArray(data.practiceHistory) &&
    data.practiceHistory.length <= 1000 &&
    data.practiceHistory.every(validPracticeSession) &&
    Array.isArray(data.vodReviews) &&
    data.vodReviews.length <= MAX_REVIEWS &&
    data.vodReviews.every(isValidVodReview);
}

function downloadBackup(reviews: VodReview[], completedLessons: unknown[], practiceHistory: unknown[]) {
  const payload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    product: 'Siege Institute',
    data: {
      completedLessons,
      practiceHistory,
      vodReviews: reviews
    }
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `siege-institute-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PerformanceWorkbench({lang}:{lang:Language}) {
  const {session,workspaceReady}=useCloudAuth();
  const [reviews, setReviews] = useWorkspaceState<VodReview[]>(VOD_KEY, readReviews);
  const [completedLessons, setCompletedLessons] = useWorkspaceState<unknown[]>(COMPLETED_KEY, () => readArray(COMPLETED_KEY));
  const [practiceHistory, setPracticeHistory] = useWorkspaceState<unknown[]>(HISTORY_KEY, () => readArray(HISTORY_KEY));
  const [selectedId, setSelectedId] = useState('');
  const [map, setMap] = useState('Bank');
  const [mode, setMode] = useState('Ranked');
  const [opponent, setOpponent] = useState('');
  const [matchDate, setMatchDate] = useState(new Date().toISOString().slice(0, 10));
  const [round, setRound] = useState(1);
  const [timestamp, setTimestamp] = useState('00:00');
  const [phase, setPhase] = useState<VodEvent['phase']>('Action');
  const [category, setCategory] = useState<VodEvent['category']>('Decision');
  const [observation, setObservation] = useState('');
  const [decision, setDecision] = useState('');
  const [learning, setLearning] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const selected = reviews.find((review) => review.id === selectedId) || null;
  const eventCount = useMemo(() => reviews.reduce((sum, review) => sum + review.events.length, 0), [reviews]);

  const createReview = () => {
    const review: VodReview = {
      id: `vod-${Date.now()}`, map, mode, opponent: opponent.trim(),
      matchDate, events: []
    };
    setReviews((current) => [review, ...current].slice(0, MAX_REVIEWS));
    setSelectedId(review.id);
    setError('');
    setNotice('Review created. Add timestamped observations below.');
  };

  const addEvent = () => {
    if (!selected) return;
    if (!/^\d{1,2}:\d{2}$/.test(timestamp) || Number(timestamp.split(':')[1]) > 59) {
      setError('Use a valid timestamp in MM:SS format.');
      return;
    }
    if (!observation.trim() || !decision.trim() || !learning.trim()) {
      setError('Complete observation, decision and learning before saving.');
      return;
    }
    const event: VodEvent = {
      id: `event-${Date.now()}`, round, timestamp, phase, category,
      observation: observation.trim().slice(0, 500),
      decision: decision.trim().slice(0, 500),
      learning: learning.trim().slice(0, 500),
      createdAt: new Date().toISOString()
    };
    setReviews((current) => current.map((review) =>
      review.id === selected.id
        ? { ...review, events: [...review.events, event].sort((a, b) => a.round - b.round || (Number(a.timestamp.split(':')[0]) * 60 + Number(a.timestamp.split(':')[1])) - (Number(b.timestamp.split(':')[0]) * 60 + Number(b.timestamp.split(':')[1]))).slice(-MAX_EVENTS) }
        : review
    ));
    setObservation('');
    setDecision('');
    setLearning('');
    setError('');
    setNotice('Timeline entry saved to your workspace.');
  };

  const deleteEvent = (eventId: string) => {
    if (!selected) return;
    setReviews((current) => current.map((review) =>
      review.id === selected.id ? { ...review, events: review.events.filter((event) => event.id !== eventId) } : review
    ));
  };

  const deleteReview = (reviewId: string) => {
    if (!window.confirm('Delete this VOD review and its timeline? This cannot be undone.')) return;
    setReviews((current) => current.filter((review) => review.id !== reviewId));
    if (selectedId === reviewId) setSelectedId('');
    setNotice('Review deleted.');
  };

  const importBackup = async (file?: File) => {
    if (!file) return;
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('Backup exceeds the 5 MB safety limit.');
      const parsed: unknown = JSON.parse(await file.text());
      if (!isValidBackup(parsed)) throw new Error('This file is not a valid Siege Institute backup (schema v1).');
      const data = parsed.data;
      if (!window.confirm('Importing this backup will replace the academy progress, practice history and VOD reviews currently stored in this browser. Continue?')) return;
      setCompletedLessons(data.completedLessons);
      setPracticeHistory(data.practiceHistory);
      setReviews(data.vodReviews);
      setSelectedId('');
      setNotice('Backup imported into your current workspace.');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not import this backup.');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  if(!session)return <section className="block performance-workbench"><small>ACCOUNT REQUIRED / VOD STUDIO</small><h2>{lang==='es'?'Inicia sesión para guardar tus revisiones.':'Sign in to save your reviews.'}</h2><p className="muted">{lang==='es'?'Las revisiones VOD son privadas y se sincronizan con tu cuenta. Usa el botón Acceder de la barra superior.':'VOD reviews are private and sync to your account. Use the Sign in control in the top bar.'}</p></section>;
  if(!workspaceReady)return <section className="block performance-workbench"><h2>{lang==='es'?'Sincronizando tu espacio…':'Syncing your workspace…'}</h2></section>;

  return <>{localizeTree(<section className="block performance-workbench">
    <small>PERFORMANCE WORKBENCH / 01 · MANUAL VOD REVIEW</small>
    <h2>Turn rounds into evidence.</h2>
    <p className="muted">Build a match review, annotate decisive moments and convert observations into specific practice actions. Signed-in workspaces sync to your account; guest work remains on this device. No video is uploaded.</p>
    <div className="workbench-stats">
      <div><b>{reviews.length}</b><span>REVIEWS</span></div>
      <div><b>{eventCount}</b><span>TIMELINE ENTRIES</span></div>
      <div><b>WORKSPACE</b><span>ACCOUNT / GUEST</span></div>
    </div>

    <div className="vod-layout">
      <aside className="vod-library">
        <div className="vod-library-head"><b>REVIEW LIBRARY</b><span>{reviews.length}/{MAX_REVIEWS}</span></div>
        {reviews.map((review) => <div className={selectedId === review.id ? 'vod-review-card active' : 'vod-review-card'} key={review.id}>
          <button type="button" onClick={() => { setSelectedId(review.id); setError(''); }}><b>{review.map}</b><span>{review.mode} · {review.matchDate}</span><small>{review.events.length} TIMELINE ENTRIES</small></button>
          <button className="vod-delete" type="button" aria-label={`Delete review on ${review.map}`} onClick={() => deleteReview(review.id)}>×</button>
        </div>)}
        {reviews.length === 0 && <p className="vod-empty">No reviews yet. Create one to start your first match analysis.</p>}
      </aside>

      <div className="vod-main">
        {!selected ? <>
          <h3>Start a match review</h3>
          <div className="vod-form-grid">
            <label>MAP<input value={map} maxLength={60} onChange={(event) => setMap(event.target.value)} /></label>
            <label>MODE<select value={mode} onChange={(event) => setMode(event.target.value)}><option>Ranked</option><option>Standard</option><option>Quick Match</option><option>Scrim</option><option>Tournament</option><option>Custom</option></select></label>
            <label>DATE<input type="date" value={matchDate} onChange={(event) => setMatchDate(event.target.value)} /></label>
            <label>OPPONENT / TEAM (OPTIONAL)<input value={opponent} maxLength={80} onChange={(event) => setOpponent(event.target.value)} placeholder="Team name or personal label" /></label>
          </div>
          <button className="primary" type="button" disabled={!map.trim() || reviews.length >= MAX_REVIEWS} onClick={createReview}>Create VOD review</button>
        </> : <>
          <div className="vod-selected-head"><div><small>ACTIVE REVIEW / {selected.mode.toUpperCase()}</small><h3>{selected.map}</h3><p>{selected.matchDate}{selected.opponent ? ` · ${selected.opponent}` : ''}</p></div><button className="quiet-button" type="button" onClick={() => setSelectedId('')}>Close review</button></div>
          <h4>ADD TIMELINE MOMENT</h4>
          <div className="vod-form-grid three-col">
            <label>ROUND<input type="number" min="1" max="9" value={round} onChange={(event) => setRound(Math.min(9, Math.max(1, Number(event.target.value) || 1)))} /></label>
            <label>VIDEO TIME (MM:SS)<input value={timestamp} maxLength={5} onChange={(event) => setTimestamp(event.target.value)} placeholder="01:24" /></label>
            <label>PHASE<select value={phase} onChange={(event) => setPhase(event.target.value as VodEvent['phase'])}><option>Preparation</option><option>Action</option><option>Post-round</option></select></label>
            <label>CATEGORY<select value={category} onChange={(event) => setCategory(event.target.value as VodEvent['category'])}>{['Information','Positioning','Utility','Decision','Execution','Communication','Trade'].map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="vod-text-fields">
            <label>OBSERVATION / WHAT ACTUALLY HAPPENED<textarea rows={2} maxLength={500} value={observation} onChange={(event) => setObservation(event.target.value)} placeholder="Facts only: positions, utility, information available, timing…" /></label>
            <label>DECISION / WHAT WAS CHOSEN AND WHY<textarea rows={2} maxLength={500} value={decision} onChange={(event) => setDecision(event.target.value)} placeholder="What did you or the team decide? What information informed it?" /></label>
            <label>LEARNING / NEXT ACTION<textarea rows={2} maxLength={500} value={learning} onChange={(event) => setLearning(event.target.value)} placeholder="One controllable adjustment or drill to test next session…" /></label>
          </div>
          <button className="primary" type="button" onClick={addEvent}>Save timeline moment</button>
          {selected.events.length > 0 ? <div className="vod-timeline">
            <h4>ROUND TIMELINE / {selected.events.length}</h4>
            {selected.events.map((event) => <article key={event.id}>
              <div className="vod-event-marker"><b>R{event.round}</b><span>{event.timestamp}</span></div>
              <div className="vod-event-content"><small>{event.phase.toUpperCase()} · {event.category.toUpperCase()}</small><p><b>OBSERVATION</b>{event.observation}</p><p><b>DECISION</b>{event.decision}</p><p><b>LEARNING</b>{event.learning}</p></div>
              <button type="button" className="vod-delete" aria-label="Delete timeline moment" onClick={() => deleteEvent(event.id)}>×</button>
            </article>)}
          </div> : <p className="vod-empty">No moments recorded. Add the first timestamped observation above.</p>}
        </>}
        {error && <p className="vod-message error" role="alert">{error}</p>}
        {notice && <p className="vod-message" role="status">{notice}</p>}
      </div>
    </div>

    <div className="backup-panel">
      <div><small>DATA PORTABILITY / 02</small><h3>Your progress belongs to you.</h3><p>Export academy completion, practice history and VOD reviews to a JSON backup. Importing replaces the current local data on this device.</p></div>
      <div className="backup-actions"><button type="button" className="quiet-button" onClick={() => downloadBackup(reviews, completedLessons, practiceHistory)}>Export backup ↓</button><button type="button" className="quiet-button" onClick={() => fileRef.current?.click()}>Import backup ↑</button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(event) => void importBackup(event.target.files?.[0])} /></div>
    </div>
    <p className="vod-footnote">Privacy note: reviews and backups remain under your control. Signed-in notes and progress are stored in your private account workspace; match footage is never uploaded.</p>
  </section>,lang)}</>;
}
