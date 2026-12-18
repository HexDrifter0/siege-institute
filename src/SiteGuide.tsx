import { useState } from 'react';
import type { MapGuide } from './mapGuides';

type Props = { guide: MapGuide; lang: 'en' | 'es' };

// Step flow (map → site → side) so players see one decision at a time.
export default function SiteGuidePanel({ guide, lang }: Props) {
  const [siteId, setSiteId] = useState(guide.sites[0].id);
  const [side, setSide] = useState<'attack' | 'defence'>('attack');
  const site = guide.sites.find(item => item.id === siteId) || guide.sites[0];
  const es = lang === 'es';
  const ops = side === 'attack' ? site.attackOperators : site.defenceOperators;
  return <section className="map-dossier-section site-guide" aria-labelledby={`guide-${guide.slug}`}>
    <div className="map-section-heading"><div><small>{es ? '01 / GUÍA POR SITIO · ' : '01 / SITE GUIDE · '}{guide.season.toUpperCase()}</small><h2 id={`guide-${guide.slug}`}>{es ? 'Plan por sitio de bomba' : 'Bomb site playbook'}</h2><p>{es ? 'Elige un sitio y luego un lado: ataque o defensa.' : 'Pick a site, then a side: attack or defence.'}</p></div></div>
    {guide.seasonNote && <p className="site-guide-season"><b>{es ? 'Esta temporada: ' : 'This season: '}</b>{guide.seasonNote[lang]}</p>}
    <ol className="site-guide-steps" aria-label={es ? 'Pasos' : 'Steps'}>
      <li><small>1 · {es ? 'ELIGE SITIO' : 'PICK A SITE'}</small>
        <div className="site-tabs" role="tablist" aria-label={es ? 'Sitios de bomba' : 'Bomb sites'}>{guide.sites.map(item => <button key={item.id} role="tab" aria-selected={item.id === site.id} className={item.id === site.id ? 'active' : ''} onClick={() => setSiteId(item.id)}><span>{item.floor}</span> {item.name}</button>)}</div></li>
      <li><small>2 · {es ? 'ELIGE LADO' : 'PICK A SIDE'}</small>
        <div className="side-tabs" role="tablist" aria-label={es ? 'Lado' : 'Side'}><button role="tab" aria-selected={side === 'attack'} className={side === 'attack' ? 'active' : ''} onClick={() => setSide('attack')}>{es ? 'ATAQUE' : 'ATTACK'}</button><button role="tab" aria-selected={side === 'defence'} className={side === 'defence' ? 'active' : ''} onClick={() => setSide('defence')}>{es ? 'DEFENSA' : 'DEFENCE'}</button></div></li>
    </ol>
    <article className="site-focus site-guide-card" key={site.id + side} aria-live="polite">
      <small>{site.floor} / {site.name}</small>
      <p className="muted">{site.summary[lang]}</p>
      <h3>{side === 'attack' ? (es ? 'Cómo atacar' : 'How to attack') : (es ? 'Cómo defender' : 'How to defend')}</h3>
      <p>{site[side][lang]}</p>
      <div className="floor-room-grid">{ops.map(op => <span key={op}>{op}</span>)}</div>
      <h3>{side === 'attack' ? (es ? 'Error común' : 'Common mistake') : (es ? 'Error del ataque que puedes castigar' : 'Attacker mistake to punish')}</h3>
      <p>{site.mistake[lang]}</p>
    </article>
    <div className="site-guide-sources"><small>{es ? 'FUENTES · COMPROBADO ' : 'SOURCES · CHECKED '}{guide.verifiedAt}</small><ul>{guide.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a></li>)}</ul><p className="map-source-note">{es ? 'Resumen propio de las fuentes citadas. Los mapas cambian con cada temporada: compruébalo en una partida personalizada.' : 'Our own summary of the cited sources. Maps change every season: check it in a custom game.'}</p></div>
  </section>;
}
