import { useMemo, useState, type KeyboardEvent } from 'react';
import { maps } from './data';
import { searchCatalog } from './homeSearch';

export default function HomeSearch({ lang, onOpenMap }: { lang: 'en' | 'es'; onOpenMap: (name: string) => void }) {
  const es = lang === 'es';
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const hits = useMemo(() => searchCatalog(q, maps), [q]);
  const open = (i: number) => { const hit = hits[i]; if (hit) { onOpenMap(hit.map); setQ(''); } };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); open(active); }
    else if (e.key === 'Escape') setQ('');
  };
  const side = (s: 'Attack' | 'Defence') => es ? (s === 'Attack' ? 'ataque' : 'defensa') : (s === 'Attack' ? 'attack' : 'defence');
  return <div className="home-search" role="search">
    <label htmlFor="home-search-input">{es ? 'Busca un mapa u operador' : 'Search a map or operator'}</label>
    <div className="home-search-field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="home-search-input" type="search" autoComplete="off" value={q} placeholder={es ? 'Ej. Clubhouse, Thermite…' : 'e.g. Clubhouse, Thermite…'}
      role="combobox" aria-expanded={hits.length > 0} aria-controls="home-search-results" aria-activedescendant={hits.length ? `home-hit-${active}` : undefined}
      onChange={e => { setQ(e.target.value); setActive(0); }} onKeyDown={onKey} /></div>
    {q.trim().length >= 2 && <ul id="home-search-results" role="listbox" className="home-search-results">
      {hits.length ? hits.map((h, i) => <li key={h.kind + h.name + h.map + i} id={`home-hit-${i}`} role="option" aria-selected={i === active}
        className={i === active ? 'active' : ''} onMouseEnter={() => setActive(i)} onMouseDown={e => { e.preventDefault(); open(i); }}>
        <b>{h.name}</b>
        <small>{h.kind === 'map' ? (es ? 'Mapa · abrir dossier' : 'Map · open dossier') : `${es ? 'Operador' : 'Operator'} · ${side(h.side)} · ${h.map}`}</small>
      </li>) : <li className="empty">{es ? 'Sin resultados.' : 'No results.'}</li>}
    </ul>}
  </div>;
}
