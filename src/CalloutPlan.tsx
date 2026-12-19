import { useEffect, useMemo, useRef, useState } from 'react';
import { calloutMaps, type Callout, type CalloutFloor } from './mapCallouts';

const floorName = (f: CalloutFloor, es: boolean) => ({ B: es ? 'Sótano' : 'Basement', '1F': es ? '1.ª planta' : '1st floor', '2F': es ? '2.ª planta' : '2nd floor', Roof: es ? 'Tejado' : 'Roof', OUT: es ? 'Exterior' : 'Outside' })[f];
const isStairs = (name: string) => /stairs/i.test(name);

const CHIP_H = 26;
type Placed = Callout & { px: number; py: number; w: number; site: number };

/** Lays out chips at their blueprint positions and nudges overlapping ones down so every callout stays readable. */
export function layoutCallouts(labels: Callout[], siteRooms: string[][], es: boolean): Placed[] {
  const placed: Placed[] = [];
  const sorted = [...labels].sort((a, b) => a.y - b.y || a.x - b.x);
  for (const label of sorted) {
    const text = es ? label.es : label.en;
    const w = Math.max(60, text.length * 8.4 + 22);
    const h = CHIP_H;
    let py = label.y;
    for (let tries = 0; tries < 12; tries++) {
      const clash = placed.find(p => Math.abs(p.px - label.x) < (p.w + w) / 2 + 2 && Math.abs(p.py - py) < h + 2);
      if (!clash) break;
      py = clash.py + h + 3;
    }
    const site = siteRooms.findIndex(rooms => rooms.includes(label.en));
    placed.push({ ...label, px: label.x, py, w, site });
  }
  return placed;
}

export default function CalloutPlan({ mapName, lang }: { mapName: string; lang: 'en' | 'es' }) {
  const data = calloutMaps[mapName];
  const es = lang === 'es';
  const [floor, setFloor] = useState<CalloutFloor>('1F');
  const [names, setNames] = useState<'local' | 'en'>('local');
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = scrollRef.current; if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, [floor, mapName]);
  const showEs = es && names === 'local';
  const sitesOnFloor = data ? data.sites.filter(s => s.floor === floor) : [];
  const placed = useMemo(() => {
    if (!data) return [];
    const labels = data.labels.filter(l => l.floor === floor || (floor === '1F' && l.floor === 'OUT'));
    return layoutCallouts(labels, sitesOnFloor.map(s => s.rooms), showEs);
  }, [data, floor, showEs, sitesOnFloor]);
  if (!data) return null;
  const pad = 40;
  const minX = Math.min(...placed.map(p => p.px - p.w / 2)) - pad, maxX = Math.max(...placed.map(p => p.px + p.w / 2)) + pad;
  const minY = Math.min(...placed.map(p => p.py - CHIP_H / 2)) - pad, maxY = Math.max(...placed.map(p => p.py + CHIP_H / 2)) + pad;
  const siteColour = ['#f5b43c', '#ea580c'];
  return <div className="callout-plan">
    <div className="callout-plan-bar">
      <div className="floor-tabs" role="tablist" aria-label={es ? `Plantas de ${mapName}` : `${mapName} floors`}>
        {data.floors.map(f => <button key={f} role="tab" aria-selected={floor === f} className={floor === f ? 'active' : ''} onClick={() => setFloor(f)}>{floorName(f, es)}</button>)}
      </div>
      {es && <button type="button" className="quiet-button callout-lang" onClick={() => setNames(n => n === 'local' ? 'en' : 'local')} aria-pressed={names === 'en'}>{names === 'en' ? 'Ver nombres en español' : 'Ver callouts en inglés (comms)'}</button>}
    </div>
    <figure className="callout-figure">
      <div ref={scrollRef} className="callout-scroll" tabIndex={0} aria-label={es ? 'Plano desplazable' : 'Scrollable plan'}><svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} role="img" aria-labelledby={`callout-title-${mapName}`}>
        <title id={`callout-title-${mapName}`}>{es ? `Esquema de callouts de ${mapName}, ${floorName(floor, true)}` : `${mapName} callout schematic, ${floorName(floor, false)}`}</title>
        <defs><pattern id="callout-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(245,180,60,.07)" strokeWidth="1" /></pattern></defs>
        <rect x={minX} y={minY} width={maxX - minX} height={maxY - minY} fill="url(#callout-grid)" />
        {placed.map(p => {
          const site = p.site >= 0;
          const stroke = site ? siteColour[0] : p.outdoor ? 'rgba(255,255,255,.18)' : 'rgba(245,180,60,.35)';
          return <g key={p.floor + p.en} transform={`translate(${p.px},${p.py})`}>
            <title>{p.en}{es ? ` · ${p.es}` : ''}</title>
            <rect x={-p.w / 2} y={-CHIP_H / 2} width={p.w} height={CHIP_H} rx={6} fill={site ? 'rgba(245,180,60,.18)' : p.outdoor ? 'rgba(255,255,255,.04)' : 'rgba(10,8,6,.85)'} stroke={stroke} strokeWidth={site ? 1.6 : 1} strokeDasharray={p.outdoor ? '3 3' : undefined} />
            <text x={0} y={5} textAnchor="middle" fontSize="15" fill={site ? '#ffd88a' : p.outdoor ? 'rgba(255,255,255,.55)' : '#efe6d8'} fontWeight={site ? 700 : 400}>{isStairs(p.en) ? '↕ ' : ''}{showEs ? p.es : p.en}</text>
          </g>;
        })}
      </svg></div>
      {/* mobile hint */}<p className="callout-hint">{es ? 'Desliza para ver todo el plano →' : 'Swipe to see the whole plan →'}</p>
      <figcaption>
        {sitesOnFloor.length > 0 && <div className="callout-sites"><b>{es ? 'Sitios de bomba en esta planta:' : 'Bomb sites on this floor:'}</b> {sitesOnFloor.map(s => es ? s.es : s.en).join(' · ')}</div>}
        <div className="callout-legend"><span className="lg-site">{es ? 'Sala de objetivo' : 'Objective room'}</span><span className="lg-room">{es ? 'Sala' : 'Room'}</span><span className="lg-out">{es ? 'Exterior' : 'Outside'}</span><span>↕ {es ? 'Escaleras' : 'Stairs'}</span></div>
        <small>{es
          ? 'Esquema de callouts, no a escala y sin paredes: cada nombre está en su posición relativa sobre el plano oficial. Para la geometría exacta abre el visor interactivo.'
          : 'Callout schematic, not to scale and without walls: each name sits at its relative position on the official blueprint. Open the interactive viewer for exact geometry.'}
          {' '}{es ? 'Fuentes:' : 'Sources:'} {data.sources.map((s, i) => <span key={s.url + i}>{i ? ' · ' : ''}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>)} · {es ? 'revisado' : 'checked'} {data.checkedAt}.</small>
      </figcaption>
    </figure>
  </div>;
}
