import { useMemo, useState } from 'react';
import { getMapProvenance } from './mapProvenance';
import { guideFor } from './mapGuides';
import SiteGuidePanel from './SiteGuide';
import { mapLabel } from './mapLabels';
type MapRecord = {
  name: string; group: string; status: string; detail: string; attack: string; defence: string;
  attackPicks?: string[]; defencePicks?: string[]; plan?: string; commonError?: string;
  sourceUrl?: string; sourceName?: string; verifiedAt?: string; statusReview?: 'verified' | 'needs_review';
};
type Props = { map: MapRecord; lang: 'en' | 'es'; onBack: () => void };

const bankFloors = [
  { id: 'Roof', es: 'Azotea', name: 'Roof', note: 'Exterior approach layer. Use it to understand rappel access, skylight pressure and the routes that lead attackers toward the upper floor.', esNote: 'Capa exterior de aproximación. Sirve para entender los accesos por rápel, la presión sobre el lucernario y las rutas hacia la planta superior.', rooms: ['High Roof', 'Low Roof', 'Plaza', 'Garage Ramp', 'Alley Access'], esRooms: ['Tejado alto', 'Tejado bajo', 'Plaza', 'Rampa del garaje', 'Acceso del callejón'] },
  { id: '2F', es: '2.ª planta', name: 'Second floor · 2F', note: 'Executive area with CEO Office, Executive Lounge, Janitor, Stock and Meeting. The floor is connected by the central stairs and the Square / skylight stairwell.', esNote: 'Zona ejecutiva con CEO Office, Executive Lounge, Janitor, Stock y Meeting. Se conecta mediante las escaleras centrales y el hueco de Square / lucernario.', rooms: ['CEO Office', 'Executive Lounge', 'Janitor', 'Stock', 'Meeting', 'Banana', 'Square'], esRooms: ['CEO Office', 'Executive Lounge', 'Janitor', 'Stock', 'Meeting', 'Banana', 'Square'] },
  { id: '1F', es: '1.ª planta', name: 'First floor · 1F', note: 'Public banking floor. Lobby, Open Area, Staff Room, Tellers, Archives and Admin create several linked routes and vertical interactions with the floors above and below.', esNote: 'Planta pública del banco. Lobby, Open Area, Staff Room, Tellers, Archives y Admin conectan varias rutas e interacciones verticales con las plantas superior e inferior.', rooms: ['Lobby', 'Open Area', 'Staff Room', 'Tellers', 'Archives', 'Admin', 'Printer', 'Square'], esRooms: ['Lobby', 'Open Area', 'Staff Room', 'Tellers', 'Archives', 'Admin', 'Printer', 'Square'] },
  { id: 'B', es: 'Sótano', name: 'Basement · B', note: 'Lower security level containing CCTV Room, Lockers, Server, Vault, Red Hallway and the Blue / Red stair connections. Tunnel provides an additional external route.', esNote: 'Nivel de seguridad inferior con CCTV Room, Lockers, Server, Vault, Red Hallway y conexiones de escaleras Blue / Red. Tunnel añade una ruta desde el exterior.', rooms: ['CCTV Room', 'Lockers', 'Server', 'Vault', 'Red Hallway', 'Blue Stairs', 'Tunnel'], esRooms: ['CCTV Room', 'Lockers', 'Server', 'Vault', 'Red Hallway', 'Blue Stairs', 'Tunnel'] }
];

const bankSites = [
  { id: 'ceo', name: 'CEO Office / Executive Lounge', es: 'CEO Office / Executive Lounge', floor: '2F', focus: 'Control the executive floor, deny the main breach and manage pressure from the Square / skylight side. Attackers need coordinated access and a way to dislodge the site anchors.', esFocus: 'Controla la planta ejecutiva, niega la brecha principal y gestiona la presión desde Square / lucernario. El ataque necesita accesos coordinados y una forma de desplazar a los anclajes.' },
  { id: 'staff', name: 'Staff Room / Open Area', es: 'Staff Room / Open Area', floor: '1F', focus: 'Treat the ceiling and the adjacent upper-floor rooms as part of the site fight. Attackers should establish safe vertical control before committing to the ground-floor execute.', esFocus: 'Considera el techo y las salas de la planta superior como parte de la defensa del objetivo. El ataque debe asegurar el control vertical antes de ejecutar en la planta baja.' },
  { id: 'tellers', name: "Tellers' Office / Archives", es: "Tellers' Office / Archives", floor: '1F', focus: 'The fight revolves around the Lobby / Tellers connections and control of the surrounding rooms. Clear information and coordinated breach pressure matter more than an isolated rush.', esFocus: 'El combate gira en torno a las conexiones Lobby / Tellers y el control de las salas colindantes. La información y la presión coordinada importan más que una entrada aislada.' },
  { id: 'basement', name: 'CCTV Room / Lockers', es: 'CCTV Room / Lockers', floor: 'B', focus: 'The Server / CCTV wall and the routes through Blue Stairs, Red Hallway and Tunnel define the approach. Attackers must coordinate hard breach, flank control and hatch pressure.', esFocus: 'La pared Server / CCTV y las rutas por Blue Stairs, Red Hallway y Tunnel definen el ataque. Hay que coordinar brecha, control de flancos y presión sobre trampillas.' }
];

const operatorRoles: Record<string, { role: string; esRole: string; use: string; esUse: string }> = {
  Ace: { role: 'Hard breach', esRole: 'Brecha reforzada', use: 'Creates a ranged opening on a reinforced surface. Coordinate denial removal and cover the breach before anyone crosses it.', esUse: 'Abre superficies reforzadas a distancia. Coordina la eliminación de la denegación y cubre la brecha antes de cruzarla.' },
  Thermite: { role: 'Primary hard breach', esRole: 'Brecha principal', use: 'Creates a large opening that changes site geometry. Needs a protected placement and a team ready to exploit the opening.', esUse: 'Crea una apertura amplia que cambia la geometría del objetivo. Necesita una colocación protegida y un equipo preparado para aprovecharla.' },
  Hibana: { role: 'Hatches / precision breach', esRole: 'Trampillas / brecha precisa', use: 'Opens selected hatches or smaller reinforced surfaces. Choose the opening for a defined route, not simply because it is available.', esUse: 'Abre trampillas o superficies reforzadas de menor tamaño. Elige la apertura para habilitar una ruta concreta.' },
  Buck: { role: 'Vertical pressure', esRole: 'Presión vertical', use: 'Controls an adjacent floor and pressures anchors or utility from above or below. Drone the area before creating openings.', esUse: 'Controla una planta adyacente y presiona anclajes o dispositivos desde arriba o abajo. Dronéala antes de abrir el suelo.' },
  Dokkaebi: { role: 'Information / disruption', esRole: 'Información / disrupción', use: 'Forces defender phones to ring and can expose camera access. Trigger it close to a coordinated action so the information changes the execute.', esUse: 'Hace sonar los teléfonos defensores y permite acceder a cámaras. Actívala cerca de una acción coordinada para que la información afecte a la ejecución.' },
  Nomad: { role: 'Flank protection', esRole: 'Protección de flancos', use: 'Places Airjabs on rotation routes to reduce the risk of a late flank while the team commits to map control or a plant.', esUse: 'Coloca Airjabs en rutas de rotación para reducir el riesgo de un flanco tardío durante el control de mapa o la plantada.' },
  Ying: { role: 'Entry / flash pressure', esRole: 'Entrada / presión con flashes', use: 'Creates a timed flash window for a coordinated entry. Clear projectile denial first and avoid blinding teammates who need to trade.', esUse: 'Crea una ventana de entrada con flashes coordinados. Limpia antes la denegación y evita cegar a los compañeros que deben tradear.' },
  Thatcher: { role: 'Anti-electronics', esRole: 'Antielectrónica', use: 'Disables nearby electronic devices to support a breach or clear a utility problem. Confirm what must be removed before spending EMPs.', esUse: 'Desactiva dispositivos electrónicos cercanos para facilitar una brecha o resolver un problema de utilidad. Confirma qué debes eliminar antes de gastar EMP.' },
  Maverick: { role: 'Alternative hard breach', esRole: 'Brecha alternativa', use: 'Creates openings or sightlines through reinforced surfaces with careful torch work. Requires time, cover and coordination with the execute.', esUse: 'Crea aperturas o líneas de visión en superficies reforzadas con el soplete. Necesita tiempo, cobertura y coordinación.' },
  Iana: { role: 'Reusable information', esRole: 'Información reutilizable', use: 'Uses the Gemini Replicator to gather visual information and test contested rooms before committing a player.', esUse: 'Usa Gemini Replicator para obtener información visual y comprobar salas disputadas antes de comprometer a un jugador.' },
  Flores: { role: 'Remote utility clear', esRole: 'Limpieza remota de utilidad', use: 'Uses RCE drones to remove or displace defensive utility from positions that are difficult to clear safely.', esUse: 'Usa drones RCE para eliminar o desplazar utilidad defensiva de posiciones difíciles de limpiar con seguridad.' },
  Azami: { role: 'Site geometry / cover', esRole: 'Geometría / cobertura', use: 'Uses Kiba barriers to reshape sightlines, protect anchors and create safer positions without blocking essential rotations.', esUse: 'Usa barreras Kiba para modificar líneas de visión, proteger anclajes y crear posiciones seguras sin bloquear rotaciones.' },
  Mute: { role: 'Drone denial', esRole: 'Denegación de drones', use: 'Jams drones and selected electronics around key routes or site areas. Spread devices to avoid one clear removing the whole network.', esUse: 'Bloquea drones y electrónica en rutas o zonas clave. Distribuye los dispositivos para evitar que una sola limpieza anule toda la red.' },
  Smoke: { role: 'Late-round denial', esRole: 'Denegación de cierre', use: 'Preserves gas canisters to deny a final entry or plant. Play with a retreat route and avoid spending the full resource early.', esUse: 'Reserva los botes de gas para negar la entrada final o la plantada. Mantén una ruta de retirada y no gastes todo pronto.' },
  Kaid: { role: 'Reinforced-surface denial', esRole: 'Denegación de superficies', use: 'Electrifies the reinforced walls or hatches that define the attack. Hide Electroclaws and coordinate against vertical or ranged counters.', esUse: 'Electrifica paredes o trampillas que condicionan el ataque. Esconde las Electroclaws y prevé los counters verticales o a distancia.' },
  Valkyrie: { role: 'Camera network', esRole: 'Red de cámaras', use: 'Places cameras to watch access and flank routes. Convert the information into short callouts rather than constant pings.', esUse: 'Coloca cámaras para vigilar accesos y flancos. Convierte la información en callouts breves en lugar de marcar constantemente.' },
  Wamai: { role: 'Projectile denial', esRole: 'Denegación de proyectiles', use: 'Uses Mag-NETs to catch or redirect projectiles that would otherwise clear defensive utility or dislodge anchors.', esUse: 'Usa Mag-NETs para capturar o desviar proyectiles que podrían limpiar utilidad defensiva o desplazar anclajes.' },
  Jäger: { role: 'Projectile interception', esRole: 'Interceptación de proyectiles', use: 'Deploys ADS devices to intercept projectiles and protect important defensive utility or positions.', esUse: 'Despliega ADS para interceptar proyectiles y proteger utilidad o posiciones defensivas importantes.' },
  Bandit: { role: 'Wall denial', esRole: 'Denegación de brecha', use: 'Uses Shock Wire to deny reinforced walls. Coordinate timing and watch for vertical or ranged counters.', esUse: 'Usa Shock Wire para negar paredes reforzadas. Coordina el timing y vigila counters verticales o a distancia.' },
  Lesion: { role: 'Route denial / intel', esRole: 'Denegación de rutas / info', use: 'Places Gu mines on likely entry and rotation paths to create sound cues and slow attackers.', esUse: 'Coloca minas Gu en rutas de entrada y rotación para generar avisos sonoros y ralentizar al ataque.' },
  Vigil: { role: 'Roam / intel denial', esRole: 'Roam / denegación de info', use: 'Uses ERC-7 to disrupt drone information while repositioning. Avoid isolated roaming without a fallback route.', esUse: 'Usa ERC-7 para dificultar la información de drones mientras rota. Evita el roaming aislado sin ruta de repliegue.' },
  Kapkan: { role: 'Entry punishment', esRole: 'Castigo de entradas', use: 'Places EDD traps on likely doorways and windows. Vary placement and avoid predictable stacking.', esUse: 'Coloca trampas EDD en puertas y ventanas probables. Varía la colocación y evita patrones previsibles.' },
  Frost: { role: 'Entry control', esRole: 'Control de entradas', use: 'Uses Welcome Mats to punish predictable vaults and drops. Protect traps with crossfires or place them where attackers cannot safely check.', esUse: 'Usa Welcome Mats para castigar saltos y descensos previsibles. Protege las trampas con crossfires o colócalas donde no puedan revisarse fácilmente.' },
  Ela: { role: 'Disruption / roam support', esRole: 'Disrupción / apoyo al roam', use: 'Uses Grzmot mines to disrupt entries and support close-range engagements or rotations.', esUse: 'Usa minas Grzmot para interrumpir entradas y apoyar enfrentamientos cercanos o rotaciones.' },
  Caveira: { role: 'Roam / interrogation threat', esRole: 'Roam / amenaza de interrogatorio', use: 'Threatens isolated attackers and can convert a down into team-wide information. Needs disciplined timing and a safe disengage route.', esUse: 'Amenaza a atacantes aislados y puede convertir una caída en información para todo el equipo. Necesita timing y retirada segura.' },
  Alibi: { role: 'Deception / intel', esRole: 'Engaño / información', use: 'Uses Prisma holograms to create uncertainty and gather information when attackers interact with them.', esUse: 'Usa hologramas Prisma para generar incertidumbre y obtener información cuando el ataque interactúa con ellos.' },
  Oryx: { role: 'Vertical rotation / roam', esRole: 'Rotación vertical / roam', use: 'Uses Remah Dash and hatches to rotate quickly between levels and contest vertical pressure.', esUse: 'Usa Remah Dash y trampillas para rotar rápidamente entre niveles y disputar la presión vertical.' },
  Montagne: { role: 'Space denial / plant cover', esRole: 'Control de espacio / cobertura de plant', use: 'Can occupy a doorway or exposed lane and create a protected plant opportunity when teammates coordinate around the shield.', esUse: 'Puede ocupar una puerta o línea expuesta y crear una oportunidad de plantada protegida si el equipo coordina alrededor del escudo.' },
  Blitz: { role: 'Close-range entry', esRole: 'Entrada a corta distancia', use: 'Pressures isolated defenders in close spaces. Needs drone information and teammate trade support; do not send him into uncleared crossfires.', esUse: 'Presiona a defensores aislados en espacios cerrados. Necesita información de dron y apoyo para tradear; no lo envíes a crossfires sin limpiar.' },
  Fuze: { role: 'Area denial / utility clear', esRole: 'Denegación de zona / limpieza', use: 'Uses cluster charges to pressure rooms and clear utility from above or through suitable surfaces. Confirm floor and teammate positions first.', esUse: 'Usa cargas de racimo para presionar salas y limpiar utilidad desde arriba o a través de superficies adecuadas. Confirma planta y posiciones aliadas.' },
  Ash: { role: 'Fast entry / soft utility clear', esRole: 'Entrada rápida / limpieza', use: 'Uses breaching rounds to remove selected soft utility or open a route while maintaining entry tempo.', esUse: 'Usa cargas de brecha para eliminar utilidad blanda o abrir una ruta manteniendo el ritmo de entrada.' },
  Zofia: { role: 'Breach / dislodgement', esRole: 'Brecha / desplazamiento', use: 'Uses impact and concussion rounds to remove soft utility or force defenders out of protected positions.', esUse: 'Usa impactos y concusión para limpiar utilidad blanda o desplazar defensores de posiciones protegidas.' },
  Sledge: { role: 'Soft breach / vertical pressure', esRole: 'Brecha blanda / presión vertical', use: 'Creates openings through soft surfaces and pressures defenders from an adjacent floor when the route is safe.', esUse: 'Abre superficies blandas y presiona defensores desde una planta adyacente cuando la ruta es segura.' },
  Amaru: { role: 'Rapid vertical access', esRole: 'Acceso vertical rápido', use: 'Uses Garra Hook to reach selected windows or hatches quickly. Requires precise information and a team ready to trade the entry.', esUse: 'Usa Garra Hook para alcanzar ventanas o trampillas rápidamente. Requiere información precisa y un equipo preparado para tradear.' },
};
const genericGuide = (name: string, side: 'Attack' | 'Defence', lang: 'en' | 'es') => {
  const role = operatorRoles[name];
  if (role) return { title: lang === 'es' ? role.esRole : role.role, body: lang === 'es' ? role.esUse : role.use };
  return { title: lang === 'es' ? (side === 'Attack' ? 'Función de ataque' : 'Función defensiva') : (side === 'Attack' ? 'Attacking function' : 'Defensive function'), body: lang === 'es' ? 'Evalúa este operador según el objetivo, los dispositivos del rival, los vetos y la función que falte en la composición. Confirma su utilidad en una ronda de prueba antes de fijarlo como elección.' : 'Evaluate this operator against the site, enemy utility, bans and the missing role in your composition. Validate the pick in a test round before treating it as a fixed selection.' };
};

export default function MapDossier({ map, lang, onBack }: Props) {
  const [floor, setFloor] = useState('2F');
  const [siteId, setSiteId] = useState('ceo');
  const [side, setSide] = useState<'Attack' | 'Defence'>('Attack');
  const isBank = map.name === 'Bank';
  const guide = guideFor(map.name);
  const floorData = isBank ? bankFloors.find(item => item.id === floor) || bankFloors[1] : null;
  const picks = side === 'Attack' ? (map.attackPicks || []) : (map.defencePicks || []);
  const guides = useMemo(() => picks.map(name => ({ name, ...genericGuide(name, side, lang) })), [picks, side, lang]);
  const activeSite = bankSites.find(site => site.id === siteId) || bankSites[0];
  const title = lang === 'es' ? 'DOSSIER DE MAPA' : 'MAP DOSSIER';
  const provenance = getMapProvenance(map);
  const mapSlugs: Record<string, string> = { Bank:'bank', Border:'border', Chalet:'chalet', Clubhouse:'club-house', Villa:'villa', Fortress:'fortress', 'Kafe Dostoyevsky':'kafe-dostoyevsky', Lair:'lair', 'Nighthaven Labs':'nighthaven-labs', Oregon:'oregon', Coastline:'coastline', Consulate:'consulate', Kanal:'kanal', Outback:'outback', 'Calypso Casino':'calypso-casino', 'Emerald Plains':'emerald-plains', Favela:'favela', 'Hereford Base':'hereford', House:'house', 'Presidential Plane':'plane', Skyscraper:'skyscraper', 'Stadium Alpha':'stadium-alpha', 'Stadium Bravo':'stadium-bravo', 'Theme Park':'theme-park', Tower:'tower', Yacht:'yacht', 'Close Quarter':'close-quarter' };
  const mapSlug = mapSlugs[map.name] || map.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const floorToken = floor === 'B' ? 'b' : floor === 'Roof' ? 'r' : floor === '2F' ? '2' : '1';
  const externalMapUrl = 'https://r6maps.org/#' + mapSlug + '/' + floorToken + '/bomb';

  return <div className="page map-dossier-page">
    <div className="map-dossier-top">
      <button className="quiet-button" onClick={onBack}>← {lang === 'es' ? 'VOLVER A MAPAS' : 'BACK TO MAP LIBRARY'}</button>
      <span>{title} / {mapLabel(map.group, lang).toUpperCase()}</span>
    </div>
    <header className="map-dossier-hero">
      <div><small>{lang === 'es' ? 'SI / INTELIGENCIA DE MAPA' : 'SI / MAP INTELLIGENCE'} · {mapLabel(map.status, lang).toUpperCase()}</small><h1>{map.name}</h1><p>{guide ? guide.overview[lang] : lang === 'es' ? map.detail : 'Full site-by-site guide in preparation. Until it is reviewed, use the interactive floor plan and the operator roles below.'}</p></div>
      <div className="map-dossier-stamp"><b>SI</b><span>{lang === 'es' ? <>REFERENCIA<br/>TÁCTICA</> : <>TACTICAL<br/>REFERENCE</>}</span><small>{mapLabel(map.group, lang)}</small></div>
    </header>
    <section className="map-dossier-section" role="status" aria-live="polite">
      <div className="map-section-heading"><div><small>{lang === 'es' ? 'PROCEDENCIA EDITORIAL' : 'EDITORIAL PROVENANCE'}</small><h2>{lang === 'es' ? 'Fuente y verificación' : 'Source & verification'}</h2></div><b>{provenance.isVerified ? (lang === 'es' ? 'VERIFICADO' : 'VERIFIED') : (lang === 'es' ? 'PENDIENTE DE REVISIÓN' : 'REVIEW PENDING')}</b></div>
      <p>{provenance.isVerified
        ? (lang === 'es' ? 'La ficha tiene una fuente identificable y una fecha de revisión registrada.' : 'This dossier has an identifiable source and a recorded review date.')
        : provenance.reason === 'missing-source'
          ? (lang === 'es' ? 'No se considera verificado: falta una fuente pública válida y su nombre identificable.' : 'This dossier is not treated as verified: a valid public source and identifiable source name are missing.')
          : provenance.reason === 'missing-date'
            ? (lang === 'es' ? 'No se considera verificado: falta una fecha de revisión válida.' : 'This dossier is not treated as verified: a valid review date is missing.')
            : (lang === 'es' ? 'Este contenido está pendiente de revisión. No interpretes sus recomendaciones como meta vigente.' : 'This content is awaiting review. Do not treat its recommendations as current meta.')}</p>
      {map.sourceUrl && <p><a href={map.sourceUrl} target="_blank" rel="noreferrer">{map.sourceName || map.sourceUrl}</a></p>}
      {map.verifiedAt && <small>{lang === 'es' ? 'Fecha registrada: ' : 'Recorded review date: '}{map.verifiedAt.slice(0, 10)}</small>}
    </section>
    <div className="map-dossier-metrics"><div><b>{guide ? String(guide.floors.length) : isBank ? '4' : (lang === 'es' ? 'En preparación' : 'In preparation')}</b><small>{lang === 'es' ? 'PLANTAS' : 'FLOORS'}</small></div><div><b>{guide ? String(guide.sites.length) : isBank ? '4' : (lang === 'es' ? 'En preparación' : 'In preparation')}</b><small>{lang === 'es' ? 'SITIOS DE BOMBA' : 'BOMB SITES'}</small></div><div><b>{map.verifiedAt?.slice(0, 10) || (lang === 'es' ? 'Sin verificar' : 'Unverified')}</b><small>{lang === 'es' ? 'FECHA DE VERIFICACIÓN' : 'VERIFIED AT'}</small></div></div>
    {guide && <SiteGuidePanel guide={guide} lang={lang} />}

    <section className="map-dossier-section">
      <div className="map-section-heading"><div><small>{lang === 'es' ? '01 / ESTRUCTURA' : '01 / ARCHITECTURE'}</small><h2>{lang === 'es' ? 'Estructura y plantas' : 'Building architecture'}</h2><p>{lang === 'es' ? 'Selecciona una planta para consultar su estructura, zonas clave y conexiones.' : 'Select a floor to review its structure, key areas and connections.'}</p></div><a className="map-external-link" href={externalMapUrl} target="_blank" rel="noreferrer">{lang === 'es' ? 'ABRIR VISOR DE MAPA ↗' : 'OPEN MAP VIEWER ↗'}</a></div>
      {isBank ? <>
        <div className="floor-tabs" role="tablist" aria-label={lang === 'es' ? 'Plantas de Bank' : 'Bank floors'}>{bankFloors.map(item => <button key={item.id} role="tab" aria-selected={floor === item.id} className={floor === item.id ? 'active' : ''} onClick={() => setFloor(item.id)}>{lang === 'es' ? item.es : item.id}</button>)}</div>
        {floorData && <div className="floor-blueprint">
          <div className="floor-blueprint-head"><div><small>{lang === 'es' ? 'PLANO DE PLANTA / BANCO' : 'FLOOR PLAN / BANK'}</small><h3>{lang === 'es' ? floorData.es : floorData.name}</h3></div><span>{floorData.id} / 04</span></div>
          <p>{lang === 'es' ? floorData.esNote : floorData.note}</p>
          <div className="floor-room-grid">{(lang === 'es' ? floorData.esRooms : floorData.rooms).map(room => <span key={room}>{room}</span>)}</div>
          <div className="map-viewer-link"><b>{lang === 'es' ? 'VISOR INTERACTIVO EXTERNO' : 'EXTERNAL INTERACTIVE VIEWER'}</b><p>{lang === 'es' ? 'El proveedor bloquea la visualización incrustada. Abre el plano en una pestaña independiente para evitar el error de conexión.' : 'The provider blocks embedded viewing. Open the map in a separate tab to avoid the connection error.'}</p><a className="map-external-link" href={externalMapUrl} target="_blank" rel="noreferrer">{lang === 'es' ? 'ABRIR PLANO INTERACTIVO ↗' : 'OPEN INTERACTIVE MAP ↗'}</a></div>
          <a className="map-external-link" href="https://r6coach.com/maps/bank/" target="_blank" rel="noreferrer">{lang === 'es' ? 'EXPLORAR MODELO 3D DE BANK ↗' : 'EXPLORE BANK 3D MODEL ↗'}</a>
        </div>}
        <p className="map-source-note">{lang === 'es' ? 'El visor integrado es R6 Maps, un proyecto comunitario basado en el proyecto abierto R6Maps (MIT); los planos y recursos del juego derivan de Ubisoft. Los diseños pueden cambiar con las actualizaciones de temporada.' : 'Embedded viewer: R6 Maps, a community project based on the open-source R6Maps project (MIT); floor plans and game assets derive from Ubisoft. Layouts may change with seasonal updates.'}</p>
      </> : <div className="floor-blueprint floor-blueprint-generic">
        <h3>{lang === 'es' ? 'Plano en preparación' : 'Floor plan in preparation'}</h3>
        <p>{lang === 'es' ? 'La ficha reúne la doctrina y los operadores del mapa. La disponibilidad del plano interactivo depende de la cobertura publicada por R6 Maps; algunos mapas recientes ofrecen vistas de referencia.' : 'This dossier keeps the map’s tactical references and operator picks together. Interactive floor-plan coverage depends on R6 Maps; some newer maps provide reference previews only.'}</p>
        <a className="map-external-link" href={externalMapUrl} target="_blank" rel="noreferrer">{lang === 'es' ? 'ABRIR PLANO INTERACTIVO ↗' : 'OPEN INTERACTIVE FLOOR PLAN ↗'}</a>
        <div className="map-viewer-link"><b>{lang === 'es' ? 'VISOR INTERACTIVO EXTERNO' : 'EXTERNAL INTERACTIVE VIEWER'}</b><p>{lang === 'es' ? 'Abre el plano en una pestaña independiente. La cobertura depende del proveedor.' : 'Open the map in a separate tab. Coverage depends on the provider.'}</p></div>
        <small className="map-floor-note">{lang === 'es' ? 'Los niveles y las conexiones varían según el mapa. Consulta el visor para ver su geometría exacta.' : 'Floor count and connections vary by map. Use the viewer for exact geometry.'}</small>
      </div>}
    </section>

    {!guide && <section className="map-dossier-section">
      <div className="map-section-heading"><div><small>{lang === 'es' ? '02 / OBJETIVOS' : '02 / OBJECTIVE INTELLIGENCE'}</small><h2>{lang === 'es' ? 'Preparación por objetivo' : 'Site preparation'}</h2><p>{lang === 'es' ? 'El plan cambia según el sitio. Selecciona el objetivo para ver sus prioridades.' : 'The plan changes with the objective. Select a site to review its priorities.'}</p></div></div>
      {isBank ? <>
        <div className="site-tabs">{bankSites.map(site => <button key={site.id} className={siteId === site.id ? 'active' : ''} onClick={() => { setSiteId(site.id); setFloor(site.floor); }}>{lang === 'es' ? site.es : site.name}</button>)}</div>
        <article className="site-focus"><small>{activeSite.floor} / {lang === 'es' ? 'OBJETIVO' : 'OBJECTIVE'}</small><h3>{lang === 'es' ? activeSite.es : activeSite.name}</h3><p>{lang === 'es' ? activeSite.esFocus : activeSite.focus}</p></article>
      </> : <div className="site-focus"><p>{lang === 'es' ? map.plan || map.attack : 'Site-by-site plans for this map are being researched and sourced. They will appear here once reviewed.'}</p><small>{lang === 'es' ? 'PRIORIDADES GENERALES DEL MAPA' : 'GENERAL MAP PRIORITIES'}</small></div>}
    </section>}

    <section className="map-dossier-section">
      <div className="map-section-heading"><div><small>{lang === 'es' ? '03 / DOCTRINA DE OPERADORES' : '03 / OPERATOR DOCTRINE'}</small><h2>{lang === 'es' ? 'Operadores y responsabilidades' : 'Operators & responsibilities'}</h2><p>{lang === 'es' ? 'No es una tier list: cada elección debe resolver una necesidad del plan.' : 'This is not a tier list: every pick should solve a requirement in the plan.'}</p></div></div>
      <div className="side-tabs"><button className={side === 'Attack' ? 'active' : ''} onClick={() => setSide('Attack')}>{lang === 'es' ? 'ATAQUE' : 'ATTACK'} · {map.attackPicks?.length || 0}</button><button className={side === 'Defence' ? 'active' : ''} onClick={() => setSide('Defence')}>{lang === 'es' ? 'DEFENSA' : 'DEFENCE'} · {map.defencePicks?.length || 0}</button></div>
      {lang === 'es' && !guide && <p className="operator-side-context">{side === 'Attack' ? map.attack : map.defence}</p>}
      <div className="dossier-operator-grid">{guides.map((guide, index) => <article key={guide.name} className="dossier-operator-card"><div><small>{String(index + 1).padStart(2, '0')} / {lang === 'es' ? (side === 'Attack' ? 'ATAQUE' : 'DEFENSA') : side.toUpperCase()}</small><h3>{guide.name}</h3></div><b>{guide.title}</b><p>{guide.body}</p></article>)}</div>
    </section>

    {!guide && lang === 'es' && <section className="map-dossier-section map-dossier-last">
      <div className="map-section-heading"><div><small>{lang === 'es' ? '04 / NOTAS DE CAMPO' : '04 / FIELD NOTES'}</small><h2>{lang === 'es' ? 'Plan y errores que evitar' : 'Plan & common mistakes'}</h2></div></div>
      <div className="cards two"><article><small>FOCO DEL PLAN</small><p>{map.plan || map.detail}</p></article><article><small>RIESGO COMÚN</small><p>{map.commonError || (lang === 'es' ? 'No fijes una composición sin confirmar el objetivo, los vetos y el estilo rival.' : 'Do not lock a lineup before confirming the site, bans and opponent style.')}</p></article></div>
    </section>}
  </div>;
}
