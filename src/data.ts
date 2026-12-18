import { playerProfiles } from './playerProfiles';

export type Section='overview'|'academy'|'academy-lessons'|'academy-manuals'|'lesson-detail'|'maps'|'map-detail'|'players'|'research'|'archive'|'competitive'|'tools'|'institute'|'player-lab'|'team-hub'|'tactical-lab'|'utility-lab'|'match-prep'|'vod-studio'|'performance-lab'|'scouting'|'competition-centre'|'operations'|'intelligence-hub'|'legal'|'privacy'|'cookies'|'terms'|'contact'|'coming-soon';

export const levels=[
  ['Recruit','Foundational','Understand the round, objective, terminology and basic mechanics.'],
  ['Operator','Developing','Build map knowledge, role awareness and repeatable fundamentals.'],
  ['Specialist','Intermediate','Coordinate utility, information, spacing and team decisions.'],
  ['Elite','Advanced','Adapt plans, manage tempo and solve mid-round problems.'],
  ['Champion','High performance','Improve consistency through deliberate practice and evidence-led review.'],
  ['Professional','Performance pathway','A development framework for organised competitive play.']
];

export const lessons=[
  {id:'EDU-FND-001',level:'Recruit',track:'Foundations',title:'The round as an information problem',minutes:10,objective:'Explain how time, objective state, map control, resources and information constrain decisions.',concepts:['Preparation creates initial conditions; it does not determine the whole round.','Opening actions create or deny access and information.','Mid-round decisions should respond to the current state, not the original script.','The closing phase is shaped by time, numbers, utility and objective access.'],exercise:'Review one round. Pause at three moments and write down the known facts, unknowns, available options and most urgent constraint.',checkpoint:'Can you describe the round state without using hindsight?',refs:['Ubisoft game updates and official mode descriptions']},
  {id:'EDU-FND-002',level:'Recruit',track:'Foundations',title:'Attacker and defender win conditions',minutes:25,objective:'Describe the different constraints and responsibilities of attack and defence.',concepts:['Attack must create access, information and a viable execution.','Defence must preserve site integrity, deny access and manage time.','Both sides trade space, utility and information.','A role is a responsibility in a round, not a permanent identity.'],exercise:'For one map objective, write three attacker requirements and three defender requirements. Identify which requirement is most vulnerable.',checkpoint:'Can you explain why a composition must be chosen for an objective rather than for a map name alone?',refs:['Official map and operator information']},
  {id:'EDU-MEC-001',level:'Recruit',track:'Mechanics',title:'Movement, stance and exposure',minutes:20,objective:'Recognise how movement choices change exposure, sound, timing and available cover.',concepts:['Every movement has an information and exposure cost.','Avoid exposing multiple threat directions without a reason.','Use cover to reduce the number of angles that can contest you.','Do not treat rapid movement as a substitute for clearing.'],exercise:'In a custom session, cross the same route using three different paths. Record exposure points, sound cues and places where you can stop safely.',checkpoint:'Can you identify where you become visible before you commit to a route?',refs:['Custom-game observation; record current build']},
  {id:'EDU-MEC-002',level:'Operator',track:'Mechanics',title:'Crosshair placement and target acquisition',minutes:25,objective:'Separate crosshair preparation from reactive flicking and explain why predictable exposure matters.',concepts:['Pre-aim likely threat areas before exposing yourself.','Keep the crosshair at a plausible head-height line for the current geometry.','Avoid unnecessary corrections caused by poor route planning.','Review misses by cause: placement, timing, tracking, recoil or decision.'],exercise:'Run a short custom-map route. Before each doorway, state the likely threat area and place the crosshair before moving into exposure.',checkpoint:'Can you classify a missed engagement by its primary cause?',refs:['Controlled practice; no universal sensitivity prescription']},
  {id:'EDU-MEC-003',level:'Operator',track:'Mechanics',title:'Recoil control as a repeatable skill',minutes:25,objective:'Build a controlled practice routine for recoil without assuming one pattern or setting is universal.',concepts:['Weapon, attachment, stance, input and game version matter.','Separate initial recoil response from sustained correction.','Test one weapon at a time under repeatable conditions.','A short high-quality block is more useful than fatigued repetition.'],exercise:'Choose one weapon. Record attachment, distance, stance and input. Fire repeated controlled bursts at a fixed surface and compare dispersion.',checkpoint:'Can another player reproduce your test conditions?',refs:['RES-MEC-001 research protocol']},
  {id:'EDU-MAP-001',level:'Operator',track:'Map intelligence',title:'Build a mental map',minutes:30,objective:'Connect rooms, floors, routes, objective spaces, vertical relationships and rotations.',concepts:['Learn the route network, not just room names.','Connect each objective to access routes and adjacent control areas.','Distinguish safe staging, contested space and high-exposure transitions.','Use a consistent team callout convention.'],exercise:'Draw a simplified route graph for one floor. Mark objective rooms, two access routes, a rotation and a likely attacker staging area.',checkpoint:'Can you explain two routes to the same area and the risks of each?',refs:['Ubisoft official map catalogue; in-game map inspection']},
  {id:'EDU-MAP-002',level:'Specialist',track:'Map intelligence',title:'Lines of sight and angle discipline',minutes:25,objective:'Describe an angle by origin, target area, exposure, cover and escape option.',concepts:['A line of sight is useful only if it supports a purpose.','Long exposure without information increases risk.','Consider vertical threats and secondary lines.','A safe disengagement route is part of angle selection.'],exercise:'Capture three example angles on one map. Annotate what each angle controls, what it exposes and how the player can disengage.',checkpoint:'Can you explain the cost and purpose of each angle?',refs:['Map dossier template ARC-MAP-001']},
  {id:'EDU-UTL-001',level:'Specialist',track:'Utility',title:'Utility as a finite resource',minutes:25,objective:'Classify utility by purpose and track its opportunity cost across round phases.',concepts:['Information, access, denial, protection, displacement and area control are distinct functions.','Utility spent early is unavailable later.','A gadget can have value even when it does not directly secure a kill.','Track what has been used, what remains and what problem still needs solving.'],exercise:'Review a round and list each major utility use, the problem it addressed and the option it removed from the closing phase.',checkpoint:'Can you state why a utility item was spent at that moment?',refs:['RES-UTL-001']},
  {id:'EDU-TEAM-001',level:'Specialist',track:'Teamplay',title:'Information that creates action',minutes:20,objective:'Deliver concise, actionable callouts with location, identity, certainty and timing.',concepts:['Separate confirmed information from inference.','Lead with the location and immediate threat.','State whether information is live, stale or uncertain.','A callout should help a teammate choose an action.'],exercise:'Take five VOD moments and rewrite the information as a short callout. Remove commentary that does not change a decision.',checkpoint:'Could a teammate act on the callout without asking what you mean?',refs:['RES-COM-001']},
  {id:'EDU-TEAM-002',level:'Specialist',track:'Teamplay',title:'Trading, spacing and refrag potential',minutes:25,objective:'Evaluate whether teammate spacing and timing create a realistic trade opportunity.',concepts:['A trade requires timing, access and a viable line of engagement.','Too much spacing can isolate players; too little can expose multiple players to one action.','Verticality and walls can break apparent proximity.','The objective is coordinated pressure, not standing close together.'],exercise:'Review three lost engagements. Mark teammate distance, route, timing and whether a trade was realistically available.',checkpoint:'Can you distinguish a failed trade from a situation where no trade was possible?',refs:['RES-TRD-001']},
  {id:'EDU-ADV-001',level:'Elite',track:'Advanced play',title:'Tempo, pressure and adaptation',minutes:30,objective:'Identify when a team should accelerate, stabilise, regroup or change its plan.',concepts:['Tempo depends on time, information, player count and available utility.','Pressure can force rotations without direct engagement.','A plan should have triggers for adaptation.','Do not confuse speed with urgency or hesitation with control.'],exercise:'Review a round and mark two moments where the team could reasonably change tempo. Explain the trigger and trade-off.',checkpoint:'Can you identify a specific round-state change that justifies a tempo shift?',refs:['RES-TEM-001']},
  {id:'EDU-ADV-002',level:'Elite',track:'Advanced play',title:'Mid-round problem solving',minutes:30,objective:'Use a repeatable decision reset when the original plan no longer fits the round.',concepts:['State the objective and current constraint.','Separate facts, assumptions and missing information.','Assign responsibilities before the next action.','Choose a low-regret action that preserves future options.'],exercise:'Pause a VOD at a failed opening. Write a 20-second team reset: state, information, roles, next action.',checkpoint:'Can the team understand the next action and its purpose in one short exchange?',refs:['COM-STR-001']},
  {id:'EDU-ANL-001',level:'Champion',track:'Analysis',title:'VOD review without hindsight bias',minutes:30,objective:'Evaluate decisions using only information available at the time they were made.',concepts:['Outcome quality and decision quality are not identical.','Record what the player knew at the decision point.','Separate observation, interpretation and recommendation.','Look for the earliest controllable decision, not only the final mistake.'],exercise:'Review one round twice: first pause before each key decision and record known information; then watch the outcome and compare.',checkpoint:'Can you explain why a decision was reasonable or unreasonable without relying on the final result?',refs:['RES-VOD-001; ARC-VOD-001']},
  {id:'EDU-PER-001',level:'Champion',track:'Performance',title:'Build a deliberate practice loop',minutes:25,objective:'Convert one recurring performance issue into a focused practice task and a review criterion.',concepts:['Diagnose from evidence, not mood.','Select one priority and define an observable behaviour.','Isolate the skill before adding full match complexity.','Transfer the behaviour into live rounds and review again.'],exercise:'Create a one-week plan with one target behaviour, two practice blocks and one VOD review checkpoint.',checkpoint:'Can you tell whether the practice changed the target behaviour?',refs:['Player development plan ARC-PRF-001']},
  {id:'EDU-SET-001',level:'Operator',track:'Player setup',title:'Sensitivity, DPI and consistency',minutes:25,objective:'Understand the relationship between DPI, in-game sensitivity and multiplier, and evaluate settings without copying blindly.',concepts:['A published pro setup is a reference snapshot, not a universal optimum.','Record DPI, horizontal/vertical sensitivity and multiplier together.','ADS values, FOV, aspect ratio and platform context matter.','Change one variable at a time and allow a consistent adaptation period.'],exercise:'Record your current setup. Change only one variable in a controlled practice block and compare control, correction and comfort.',checkpoint:'Can you reproduce your exact setup and explain what changed?',refs:['Public player profiles; RES-PLT-001']},
  {id:'EDU-STR-001',level:'Specialist',track:'Strategy',title:'Build a site plan from responsibilities',minutes:35,objective:'Translate an objective into a role-based plan with prerequisites and contingencies.',concepts:['Identify the site problem before selecting operators.','Assign access, information, utility, flank and execution responsibilities.','List prerequisites and the order in which they matter.','Define an alternative if the key resource is removed.'],exercise:'Build a five-role plan for one site. Include the win condition, required control, utility dependencies and one contingency.',checkpoint:'Can another team understand and execute the plan without the author present?',refs:['ARC-STR-001; COM-STR-001']},
  {id:'EDU-STR-002',level:'Elite',track:'Strategy',title:'Preparation, adaptation and anti-stratting',minutes:35,objective:'Prepare a plan that can adapt to opponent behaviour without becoming a rigid script.',concepts:['Distinguish tendencies from certainties.','Prepare a primary plan and two meaningful adaptations.','Use opponent evidence with dates and confidence.','Avoid overfitting to a small sample of rounds.'],exercise:'Create an opponent brief with three observed tendencies, the evidence for each and one counter-adjustment.',checkpoint:'Can you distinguish a repeated tendency from a one-off event?',refs:['ANA-OPP-001; COM-STR-001']},
  {id:'EDU-IGL-001',level:'Elite',track:'Leadership',title:'IGL communication under pressure',minutes:25,objective:'Structure concise calls that align the team while preserving space for new information.',concepts:['State the call, owner and timing.','Use a shared vocabulary and avoid competing instructions.','Invite critical information without reopening settled decisions unnecessarily.','Update the plan when a key assumption changes.'],exercise:'Review a team VOD and annotate moments of duplicate, late, contradictory or missing calls.',checkpoint:'Can you identify which communication changed the team’s action?',refs:['RES-COM-001']},
  {id:'EDU-PRO-001',level:'Professional',track:'Team performance',title:'From individual skill to team system',minutes:40,objective:'Connect roles, preparation, communication, adaptation and review into a coherent team operating model.',concepts:['Team systems create repeatable conditions for individual skill.','Roles must be clear but flexible.','Practice objectives should connect to competitive goals.','Review findings must have owners and follow-up checks.'],exercise:'Draft a team operating brief covering identity, roles, preparation, match-day communication, review and improvement ownership.',checkpoint:'Can the team explain its system and how it adapts?',refs:['COM-STR-001; ANA-VOD-001']},
  {id:'EDU-TEAM-003',level:'Specialist',track:'Teamplay',title:'The six attacking roles: responsibilities and synergy',minutes:30,objective:'Explain how six complementary attacking responsibilities create access, pressure, information and a protected execution.',concepts:[
    'Hard Breacher: opens reinforced walls and hatches that define access to the objective; requires denial removal, timing and a team ready to exploit the opening.',
    'Soft Breacher: creates openings through destructible, unreinforced surfaces and applies vertical pressure from adjacent floors.',
    'Entry Fragger: takes first contact, contests space and creates the initial advantage; needs information, trade support and a cleared route.',
    'Anti-Roamer: locates, isolates and removes or displaces defenders playing away from site so the execute is not hit from the side or rear.',
    'Support: manages information and utility interactions, clears defensive devices and enables the hard breach at the right time.',
    'Flank Watcher: protects the team from late rotations and counter-attacks by watching routes, maintaining drones or deploying flank-denial utility.',
    'These are responsibilities, not fixed operator classes. One operator can cover more than one function; the lineup should adapt to map, site, bans and opponent.',
    'The roles form a sequence of dependencies: information, access, pressure, protection and objective control.'
  ],exercise:'Choose one map and site. Assign all six responsibilities to a five-player lineup (some players may cover multiple functions). Name the operator choice, prerequisite, timing cue and fallback for each responsibility.',checkpoint:'Can you identify which attacking responsibility is missing from a plan and explain how that gap could affect the execute?',refs:['Video reference supplied by the user; adapted into an original role framework.','RES-OPS-001; ARC-OPS-001']}
];

export type MapRecord={name:string;group:string;status:string;detail:string;attack:string;defence:string;source:string;sourceUrl:string;sourceName:string;verifiedAt:string;statusReview:'verified'|'needs_review';attackPicks?:string[];defencePicks?:string[];plan?:string;commonError?:string};
export const maps:MapRecord[] = [
  {
    "name": "Bank",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked · Y11S4",
    "detail": "Prioriza apertura y control vertical. La actualización Y11S4 añadió una entrada de atacante detrás del edificio, cobertura exterior y cambios en las posiciones defensivas de segunda planta.",
    "attack": "Abre una pared principal con Ace o Thermite; reserva Hibana para trampillas y Buck para presión vertical. Dokkaebi ayuda a localizar defensores antes de entrar.",
    "defence": "Azami crea coberturas en zonas expuestas; Mute dificulta el dron inicial; Kaid protege paredes y trampillas y Smoke guarda sus botes para la ejecución.",
    "attackPicks": [
      "Ace",
      "Thermite",
      "Hibana",
      "Buck",
      "Dokkaebi"
    ],
    "defencePicks": [
      "Azami",
      "Mute",
      "Smoke",
      "Kaid",
      "Valkyrie"
    ],
    "plan": "Prioriza apertura y control vertical. No gastes todos los recursos de brecha antes de confirmar dónde está la defensa. En Y11S4, adapta los holds de segunda planta a la geometría actualizada.",
    "commonError": "No atacar sin abrir la pared clave ni entrar sin información.",
    "source": "MobaAura \u2014 Bank map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/bank/",
    "sourceName": "MobaAura \u2014 Bank map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Border",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Coordina apertura y flashes; conserva un jugador para vigilar el flanco durante la ejecución.",
    "attack": "Usa Thermite/Ace para abrir la pared de ejecución; Ying fuerza a los anclajes a abandonar cobertura y Nomad protege la retaguardia. Buck castiga defensas bajo o sobre el objetivo.",
    "defence": "Wamai/Jäger protegen posiciones de utilidad; Smoke retrasa la entrada final y Azami corta líneas de visión. Mute reduce el reconocimiento.",
    "attackPicks": [
      "Thermite",
      "Ace",
      "Ying",
      "Nomad",
      "Buck"
    ],
    "defencePicks": [
      "Wamai",
      "Jäger",
      "Smoke",
      "Azami",
      "Mute"
    ],
    "plan": "Coordina apertura y flashes; conserva un jugador para vigilar el flanco durante la ejecución.",
    "commonError": "No lanzar flashes sin limpiar ADS/MAG-NET ni descuidar los flancos.",
    "source": "MobaAura \u2014 Border map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/border/",
    "sourceName": "MobaAura \u2014 Border map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Chalet",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Ataca con apertura coordinada y presión vertical; evita concentrar a todo el equipo en una sola puerta.",
    "attack": "Maverick puede abrir líneas en superficies reforzadas si la defensa niega brecha; Ace/Thermite aportan apertura rápida. Buck presiona desde otro piso y Thatcher apoya contra electrónica.",
    "defence": "Kaid/Bandit protegen las paredes importantes; alterna con Azami para sostener ángulos y Valkyrie para informar de aproximaciones. Smoke frena el plant.",
    "attackPicks": [
      "Maverick",
      "Ace",
      "Thermite",
      "Buck",
      "Thatcher"
    ],
    "defencePicks": [
      "Kaid",
      "Bandit",
      "Azami",
      "Valkyrie",
      "Smoke"
    ],
    "plan": "Ataca con apertura coordinada y presión vertical; evita concentrar a todo el equipo en una sola puerta.",
    "commonError": "No intentes abrir una pared electrificada sin plan de counter.",
    "source": "MobaAura \u2014 Chalet map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/chalet/",
    "sourceName": "MobaAura \u2014 Chalet map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Clubhouse",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "En CCTV/Cash, prepara la disputa por Garage y la pared exterior; en Church/Arsenal, valora la protección de trampillas y la presión vertical.",
    "attack": "Maverick sirve para trabajar superficies reforzadas cuando la electricidad complica la apertura; Ace/Thermite abren grandes brechas. Buck genera presión vertical y Thatcher ayuda a limpiar dispositivos.",
    "defence": "Bandit/Kaid protegen paredes y trampillas críticas; Azami construye coberturas y Smoke retrasa el execute. Mute dificulta el dron y el scouting.",
    "attackPicks": [
      "Maverick",
      "Ace",
      "Thermite",
      "Buck",
      "Thatcher"
    ],
    "defencePicks": [
      "Bandit",
      "Kaid",
      "Azami",
      "Smoke",
      "Mute"
    ],
    "plan": "En CCTV/Cash, prepara la disputa por Garage y la pared exterior; en Church/Arsenal, valora la protección de trampillas y la presión vertical.",
    "commonError": "No dejar Garage o las trampillas sin disputar cuando sean esenciales para el objetivo.",
    "source": "MobaAura \u2014 Clubhouse map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/clubhouse/",
    "sourceName": "MobaAura \u2014 Clubhouse map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Villa",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Aprovecha la verticalidad y adapta el plan a los emplazamientos disponibles tras la actualización del mapa.",
    "attack": "Buck es valioso para limpiar desde arriba/abajo; Ace/Hibana cubren paredes y trampillas. Nomad protege el flank y Iana aporta reconocimiento seguro.",
    "defence": "Azami bloquea líneas y crea posiciones; Valkyrie aporta cámaras; Kaid protege superficies y Smoke/Wamai ayudan a aguantar la ejecución.",
    "attackPicks": [
      "Buck",
      "Ace",
      "Hibana",
      "Nomad",
      "Iana"
    ],
    "defencePicks": [
      "Azami",
      "Valkyrie",
      "Smoke",
      "Kaid",
      "Wamai"
    ],
    "plan": "Aprovecha la verticalidad y adapta el plan a los emplazamientos disponibles tras la actualización del mapa.",
    "commonError": "No asumir que las antiguas rutas o salas siguen idénticas tras el rework.",
    "source": "MobaAura \u2014 Villa map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/villa/",
    "sourceName": "MobaAura \u2014 Villa map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Fortress",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Prioriza drones y control de espacios antes de comprometerte a una entrada.",
    "attack": "Combina hard breach con apertura de trampillas; Buck limpia posiciones verticales y Nomad cubre rotaciones exteriores.",
    "defence": "Kaid protege superficies reforzadas; Mute reduce información; Azami y Smoke ayudan a mantener zonas y retrasar entradas.",
    "attackPicks": [
      "Ace",
      "Thermite",
      "Hibana",
      "Buck",
      "Nomad"
    ],
    "defencePicks": [
      "Kaid",
      "Azami",
      "Mute",
      "Smoke",
      "Valkyrie"
    ],
    "plan": "Prioriza drones y control de espacios antes de comprometerte a una entrada.",
    "commonError": "No ejecutar por una única ruta: el diseño favorece rutas y conexiones alternativas.",
    "source": "MobaAura \u2014 Fortress map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/fortress/",
    "sourceName": "MobaAura \u2014 Fortress map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Kafe Dostoyevsky",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Gana control de la planta superior o inferior antes de entrar al objetivo; usa la verticalidad para desalojar anclajes.",
    "attack": "Buck presiona desde plantas adyacentes; Hibana abre trampillas y Ace abre paredes. Nomad cubre flancos y Thatcher apoya la apertura.",
    "defence": "Kaid protege trampillas y paredes; Mute niega drones; Valkyrie informa y Smoke controla escaleras/entradas. Azami refuerza posiciones.",
    "attackPicks": [
      "Buck",
      "Hibana",
      "Ace",
      "Thatcher",
      "Nomad"
    ],
    "defencePicks": [
      "Kaid",
      "Mute",
      "Smoke",
      "Valkyrie",
      "Azami"
    ],
    "plan": "Gana control de la planta superior o inferior antes de entrar al objetivo; usa la verticalidad para desalojar anclajes.",
    "commonError": "No entrar al objetivo sin controlar las posiciones verticales que dominan la sala.",
    "source": "MobaAura \u2014 Kafe Dostoyevsky map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/kafe-dostoyevsky/",
    "sourceName": "MobaAura \u2014 Kafe Dostoyevsky map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Lair",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Usa drones para despejar salas conectadas y evita dispersar al equipo por los múltiples accesos.",
    "attack": "Ace/Thermite crean la brecha; Flores elimina dispositivos desde una posición segura; Buck presiona verticalmente y Nomad protege el flanco.",
    "defence": "Azami crea coberturas; Kaid protege superficies; Mute frena drones y Smoke/Wamai retrasan la ejecución.",
    "attackPicks": [
      "Ace",
      "Thermite",
      "Flores",
      "Nomad",
      "Buck"
    ],
    "defencePicks": [
      "Azami",
      "Kaid",
      "Mute",
      "Smoke",
      "Wamai"
    ],
    "plan": "Usa drones para despejar salas conectadas y evita dispersar al equipo por los múltiples accesos.",
    "commonError": "No avanzar a ciegas por corredores ni dejar que el equipo pierda el control de rutas.",
    "source": "MobaAura \u2014 Lair map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/lair/",
    "sourceName": "MobaAura \u2014 Lair map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Nighthaven Labs",
    "group": "Professional · Ranked",
    "status": "Professional · Ranked",
    "detail": "Divide el mapa en sectores: despeja, controla rotaciones y ejecuta con utilidad restante.",
    "attack": "Buck aporta presión vertical; Ace/Hibana abren superficies; Iana explora y Nomad evita flanqueos.",
    "defence": "Azami controla ángulos, Valkyrie aporta información, Kaid protege paredes y Wamai/Mute ayudan a conservar posiciones.",
    "attackPicks": [
      "Buck",
      "Ace",
      "Hibana",
      "Iana",
      "Nomad"
    ],
    "defencePicks": [
      "Azami",
      "Valkyrie",
      "Kaid",
      "Wamai",
      "Mute"
    ],
    "plan": "Divide el mapa en sectores: despeja, controla rotaciones y ejecuta con utilidad restante.",
    "commonError": "No sobreextenderse en el roaming ofensivo ni ignorar rutas de rotación.",
    "source": "MobaAura \u2014 Nighthaven Labs map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/nighthaven-labs/",
    "sourceName": "MobaAura \u2014 Nighthaven Labs map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Oregon",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "Planifica la apertura antes de entrar y controla las plantas adyacentes al objetivo.",
    "attack": "Thermite/Ace abren superficies; Hibana es útil para trampillas; Buck despeja verticalmente y Nomad vigila flancos.",
    "defence": "Kaid protege trampillas y paredes; Smoke retrasa el plant; Mute frena drones y Azami/Jäger sostienen posiciones.",
    "attackPicks": [
      "Thermite",
      "Ace",
      "Hibana",
      "Buck",
      "Nomad"
    ],
    "defencePicks": [
      "Smoke",
      "Kaid",
      "Mute",
      "Azami",
      "Jäger"
    ],
    "plan": "Planifica la apertura antes de entrar y controla las plantas adyacentes al objetivo.",
    "commonError": "No gastar la utilidad de apertura antes de eliminar la denegación defensiva.",
    "source": "MobaAura \u2014 Oregon map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/oregon/",
    "sourceName": "MobaAura \u2014 Oregon map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Coastline",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "El mapa permite rondas dinámicas: combina información y control de flancos con una ejecución rápida.",
    "attack": "Iana y Dokkaebi aportan información; Ace abre superficies y Ying fuerza posiciones. Nomad protege los flancos.",
    "defence": "Valkyrie ofrece cámaras, Azami corta ángulos, Lesion informa de pasos y Smoke retrasa entradas.",
    "attackPicks": [
      "Iana",
      "Ace",
      "Ying",
      "Dokkaebi",
      "Nomad"
    ],
    "defencePicks": [
      "Valkyrie",
      "Azami",
      "Jäger",
      "Lesion",
      "Smoke"
    ],
    "plan": "El mapa permite rondas dinámicas: combina información y control de flancos con una ejecución rápida.",
    "commonError": "No asumir que una entrada rápida sustituye el control de información.",
    "source": "MobaAura \u2014 Coastline map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/coastline/",
    "sourceName": "MobaAura \u2014 Coastline map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Consulate",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "Coordina la brecha con la limpieza de utilidades y mantén un jugador vigilando la retaguardia.",
    "attack": "Thermite/Ace abren paredes importantes; Thatcher apoya contra electrónica y Buck crea presión vertical. Nomad cubre rotaciones.",
    "defence": "Kaid/Bandit protegen paredes; Mute niega drones; Smoke y Azami sostienen el objetivo.",
    "attackPicks": [
      "Thermite",
      "Ace",
      "Buck",
      "Thatcher",
      "Nomad"
    ],
    "defencePicks": [
      "Kaid",
      "Bandit",
      "Smoke",
      "Azami",
      "Mute"
    ],
    "plan": "Coordina la brecha con la limpieza de utilidades y mantén un jugador vigilando la retaguardia.",
    "commonError": "No intentar abrir paredes electrificadas sin eliminar o evitar la denegación.",
    "source": "MobaAura \u2014 Consulate map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/consulate/",
    "sourceName": "MobaAura \u2014 Consulate map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Kanal",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "Ten presente la separación entre edificios y los cambios de ruta; asegura el spawn y el trayecto antes de comprometerte.",
    "attack": "Ace/Hibana abren superficies; Twitch puede eliminar dispositivos y Nomad controla los flancos. Buck aporta presión vertical.",
    "defence": "Valkyrie informa sobre aproximaciones; Kaid protege paredes, Azami crea cobertura y Mute/Wamai ayudan a mantener posiciones.",
    "attackPicks": [
      "Ace",
      "Hibana",
      "Twitch",
      "Nomad",
      "Buck"
    ],
    "defencePicks": [
      "Valkyrie",
      "Kaid",
      "Azami",
      "Mute",
      "Wamai"
    ],
    "plan": "Ten presente la separación entre edificios y los cambios de ruta; asegura el spawn y el trayecto antes de comprometerte.",
    "commonError": "No rotar entre edificios sin cubrir el desplazamiento.",
    "source": "MobaAura \u2014 Kanal map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/kanal/",
    "sourceName": "MobaAura \u2014 Kanal map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Outback",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "Controla las salas conectadas al objetivo y evita que el equipo se fragmente.",
    "attack": "Buck despeja verticalmente; Ace abre paredes; Iana explora y Nomad protege los flancos. Ying sirve para una entrada coordinada.",
    "defence": "Azami crea posiciones seguras; Lesion aporta información; Smoke retrasa el plant y Jäger protege de proyectiles.",
    "attackPicks": [
      "Buck",
      "Ace",
      "Iana",
      "Nomad",
      "Ying"
    ],
    "defencePicks": [
      "Azami",
      "Lesion",
      "Smoke",
      "Jäger",
      "Kaid"
    ],
    "plan": "Controla las salas conectadas al objetivo y evita que el equipo se fragmente.",
    "commonError": "No entrar sin drones ni ignorar las rotaciones interiores.",
    "source": "MobaAura \u2014 Outback map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/outback/",
    "sourceName": "MobaAura \u2014 Outback map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Calypso Casino",
    "group": "Ranked additional · según rotación",
    "status": "Ranked additional",
    "detail": "Explora las rutas verticales y la red de drones; la actualización del mapa incluye nuevas conexiones y opciones de acceso.",
    "attack": "Buck aprovecha la verticalidad; Ace aporta apertura, Flores elimina dispositivos y Dokkaebi facilita la localización. Nomad cubre rutas de flanco.",
    "defence": "Azami modifica líneas de visión; Valkyrie informa; Mute protege contra drones; Kaid/Smoke ayudan a mantener el objetivo.",
    "attackPicks": [
      "Buck",
      "Ace",
      "Flores",
      "Dokkaebi",
      "Nomad"
    ],
    "defencePicks": [
      "Azami",
      "Valkyrie",
      "Mute",
      "Smoke",
      "Kaid"
    ],
    "plan": "Explora las rutas verticales y la red de drones; la actualización del mapa incluye nuevas conexiones y opciones de acceso.",
    "commonError": "No tratarlo como un mapa plano: comprueba siempre las rutas verticales.",
    "source": "MobaAura \u2014 Calypso Casino map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "sourceUrl": "https://mobaaura.com/r6s/maps/calypso-casino/",
    "sourceName": "MobaAura \u2014 Calypso Casino map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "verifiedAt": "2026-12-18T20:00:00+01:00",
    "statusReview": "verified"
  },
  {
    "name": "Emerald Plains",
    "group": "Otros mapas · disponibilidad según playlist",
    "status": "Otros mapas",
    "detail": "Divide el ataque por pisos y mantén drones vivos para evitar perder el control del recorrido.",
    "attack": "Ace/Hibana abren superficies; Buck despeja verticalmente; Iana y Nomad aportan reconocimiento y control de flancos.",
    "defence": "Azami construye coberturas; Valkyrie informa; Mute bloquea drones y Kaid protege superficies.",
    "attackPicks": [
      "Ace",
      "Buck",
      "Iana",
      "Nomad",
      "Hibana"
    ],
    "defencePicks": [
      "Azami",
      "Valkyrie",
      "Smoke",
      "Mute",
      "Kaid"
    ],
    "plan": "Divide el ataque por pisos y mantén drones vivos para evitar perder el control del recorrido.",
    "commonError": "No avanzar por escaleras o pasillos sin limpiar las salas adyacentes.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Favela",
    "group": "Otros mapas · principalmente casual/playlist",
    "status": "Otros mapas",
    "detail": "Aprovecha la destrucción y la información para limpiar rutas antes de entrar.",
    "attack": "Ash/Zofia presionan entradas; Buck abre superficies destructibles; Iana explora y Nomad cubre flancos.",
    "defence": "Kapkan/Frost castigan entradas previsibles; Lesion informa; Valkyrie aporta cámaras y Smoke niega espacio.",
    "attackPicks": [
      "Ash",
      "Buck",
      "Iana",
      "Zofia",
      "Nomad"
    ],
    "defencePicks": [
      "Kapkan",
      "Lesion",
      "Smoke",
      "Valkyrie",
      "Frost"
    ],
    "plan": "Aprovecha la destrucción y la información para limpiar rutas antes de entrar.",
    "commonError": "No correr por puertas sin revisar trampas.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Hereford Base",
    "group": "Otros mapas · disponibilidad según playlist",
    "status": "Otros mapas",
    "detail": "Usa la verticalidad y despeja por sectores, sin perder el control de las escaleras.",
    "attack": "Thermite/Hibana abren superficies; Buck limpia verticalmente; Ying fuerza posiciones y Nomad protege la retaguardia.",
    "defence": "Smoke retrasa el execute; Kaid protege superficies; Kapkan castiga accesos y Mute niega drones.",
    "attackPicks": [
      "Thermite",
      "Buck",
      "Ying",
      "Nomad",
      "Hibana"
    ],
    "defencePicks": [
      "Smoke",
      "Kaid",
      "Kapkan",
      "Azami",
      "Mute"
    ],
    "plan": "Usa la verticalidad y despeja por sectores, sin perder el control de las escaleras.",
    "commonError": "No agruparse en una misma escalera o entrada.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "House",
    "group": "Otros mapas · casual",
    "status": "Otros mapas",
    "detail": "En partidas casuales, prioriza limpiar habitaciones y vigilar ventanas y accesos.",
    "attack": "Ash y Amaru favorecen entradas rápidas; Buck abre superficies y Ying/Iana ayudan a forzar o reconocer posiciones.",
    "defence": "Kapkan/Frost preparan trampas; Ela y Lesion dificultan el avance; Valkyrie da información.",
    "attackPicks": [
      "Ash",
      "Buck",
      "Amaru",
      "Ying",
      "Iana"
    ],
    "defencePicks": [
      "Kapkan",
      "Frost",
      "Ela",
      "Valkyrie",
      "Lesion"
    ],
    "plan": "En partidas casuales, prioriza limpiar habitaciones y vigilar ventanas y accesos.",
    "commonError": "No confundir la velocidad de la ronda con entrar sin comprobar trampas.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Presidential Plane",
    "group": "Otros mapas · casual",
    "status": "Otros mapas",
    "detail": "La geometría estrecha favorece escudos, flashes y control de pasillos; avanza con apoyo y cobertura.",
    "attack": "Montagne puede liderar avances en espacios estrechos; Ying y Blitz generan presión cercana; Fuze castiga posiciones detrás de cobertura.",
    "defence": "Kapkan/Frost cubren puertas; Lesion detecta pasos y Smoke controla pasillos. Mute reduce información y ciertos dispositivos.",
    "attackPicks": [
      "Montagne",
      "Blitz",
      "Ying",
      "Fuze",
      "Thatcher"
    ],
    "defencePicks": [
      "Kapkan",
      "Frost",
      "Smoke",
      "Lesion",
      "Mute"
    ],
    "plan": "La geometría estrecha favorece escudos, flashes y control de pasillos; avanza con apoyo y cobertura.",
    "commonError": "No separar al escudero del equipo ni ignorar trampas en puertas.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Skyscraper",
    "group": "Otros mapas · disponibilidad según playlist",
    "status": "Otros mapas",
    "detail": "Controla el exterior y los flancos antes de entrar; utiliza la presión vertical para desalojar posiciones.",
    "attack": "Nomad protege flancos exteriores; Buck aporta verticalidad; Ace abre superficies y Dokkaebi/Iana ayudan a localizar defensores.",
    "defence": "Azami controla ventanas y ángulos; Valkyrie informa; Smoke retrasa el plant y Wamai protege utilidad.",
    "attackPicks": [
      "Nomad",
      "Buck",
      "Ace",
      "Dokkaebi",
      "Iana"
    ],
    "defencePicks": [
      "Azami",
      "Valkyrie",
      "Smoke",
      "Wamai",
      "Lesion"
    ],
    "plan": "Controla el exterior y los flancos antes de entrar; utiliza la presión vertical para desalojar posiciones.",
    "commonError": "No exponerse a runouts ni dejar ventanas y balcones sin vigilancia.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Stadium Alpha",
    "group": "Mapa de playlist/evento",
    "status": "Playlist / evento",
    "detail": "Adapta la composición al modo y al emplazamiento activo; no des por hecho que se juega con reglas de Ranked.",
    "attack": "Ace abre superficies; Buck aporta verticalidad; Ash presiona entradas e Iana explora. Nomad protege la retaguardia.",
    "defence": "Azami crea coberturas; Jäger/Wamai protegen de proyectiles; Valkyrie informa y Smoke retrasa el avance.",
    "attackPicks": [
      "Ace",
      "Buck",
      "Ash",
      "Iana",
      "Nomad"
    ],
    "defencePicks": [
      "Azami",
      "Jäger",
      "Smoke",
      "Valkyrie",
      "Wamai"
    ],
    "plan": "Adapta la composición al modo y al emplazamiento activo; no des por hecho que se juega con reglas de Ranked.",
    "commonError": "No extrapolar automáticamente estrategias de mapas competitivos a variantes de evento.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Stadium Bravo",
    "group": "Mapa de playlist/evento",
    "status": "Playlist / evento",
    "detail": "Confirma el modo y el diseño activo antes de elegir operadores; juega con control de flancos y utilidad coordinada.",
    "attack": "Ace/Hibana abren superficies; Buck aporta presión vertical; Ying crea oportunidad de entrada y Nomad protege flancos.",
    "defence": "Kaid protege superficies; Azami corta líneas; Wamai y Smoke retrasan la ejecución; Valkyrie aporta información.",
    "attackPicks": [
      "Ace",
      "Buck",
      "Ying",
      "Nomad",
      "Hibana"
    ],
    "defencePicks": [
      "Kaid",
      "Azami",
      "Wamai",
      "Smoke",
      "Valkyrie"
    ],
    "plan": "Confirma el modo y el diseño activo antes de elegir operadores; juega con control de flancos y utilidad coordinada.",
    "commonError": "No asumir que las reglas o el layout de una edición de Stadium son idénticos a otra.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Theme Park",
    "group": "Otros mapas · disponibilidad según playlist",
    "status": "Otros mapas",
    "detail": "Limpia salas conectadas al objetivo y coordina el avance por más de una ruta.",
    "attack": "Buck despeja desde verticalidad; Ace/Hibana abren superficies; Ying fuerza defensores y Nomad cubre flancos.",
    "defence": "Azami sostiene líneas, Smoke retrasa entradas, Kaid protege superficies y Valkyrie/Mute aportan información o denegación.",
    "attackPicks": [
      "Buck",
      "Ace",
      "Ying",
      "Nomad",
      "Hibana"
    ],
    "defencePicks": [
      "Azami",
      "Smoke",
      "Kaid",
      "Valkyrie",
      "Mute"
    ],
    "plan": "Limpia salas conectadas al objetivo y coordina el avance por más de una ruta.",
    "commonError": "No ejecutar desde un único acceso sin despejar las salas laterales.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Tower",
    "group": "Otros mapas · principalmente casual/playlist",
    "status": "Otros mapas",
    "detail": "La información y la orientación son prioritarias: avanza en grupo y confirma cada planta.",
    "attack": "Dokkaebi ayuda a localizar defensores; Iana explora; Ash/Buck abren rutas y Nomad protege el flanco.",
    "defence": "Valkyrie aporta cámaras; Kapkan/Lesion castigan el movimiento; Vigil puede jugar roaming y Smoke controla accesos.",
    "attackPicks": [
      "Dokkaebi",
      "Iana",
      "Ash",
      "Nomad",
      "Buck"
    ],
    "defencePicks": [
      "Valkyrie",
      "Kapkan",
      "Lesion",
      "Smoke",
      "Vigil"
    ],
    "plan": "La información y la orientación son prioritarias: avanza en grupo y confirma cada planta.",
    "commonError": "No dispersarse ni perder tiempo buscando al último defensor sin información.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Yacht",
    "group": "Otros mapas · principalmente casual/playlist",
    "status": "Otros mapas",
    "detail": "Aprovecha los pasillos estrechos con utilidad y avance coordinado.",
    "attack": "Thermite/Hibana abren superficies; Montagne puede proteger avances estrechos y Fuze castiga defensores tras cobertura.",
    "defence": "Kapkan/Frost cubren puertas; Smoke controla pasillos; Mute dificulta drones y Valkyrie informa.",
    "attackPicks": [
      "Thermite",
      "Hibana",
      "Montagne",
      "Fuze",
      "Thatcher"
    ],
    "defencePicks": [
      "Kapkan",
      "Smoke",
      "Mute",
      "Valkyrie",
      "Frost"
    ],
    "plan": "Aprovecha los pasillos estrechos con utilidad y avance coordinado.",
    "commonError": "No entrar en fila por un pasillo sin drones ni control de trampas.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  },
  {
    "name": "Close Quarter",
    "group": "Team Deathmatch · modo de combate",
    "status": "Team Deathmatch",
    "detail": "Adapta la elección a tu precisión, sensibilidad y estilo de combate; rota y evita repetir la misma línea de visión.",
    "attack": "No hay selección de ataque/defensa como en Bombas. Prioriza operadores y armas con las que ganes duelos, movilidad y reconocimiento.",
    "defence": "Tampoco existe defensa de objetivo tradicional. Elige por movilidad, engaño y capacidad de ganar enfrentamientos.",
    "attackPicks": [
      "Ash",
      "Iana",
      "Zofia",
      "Sledge",
      "Oryx"
    ],
    "defencePicks": [
      "Ela",
      "Vigil",
      "Alibi",
      "Oryx",
      "Caveira"
    ],
    "plan": "Adapta la elección a tu precisión, sensibilidad y estilo de combate; rota y evita repetir la misma línea de visión.",
    "commonError": "No aplicar composiciones de Bombas a un modo de reaparición.",
    "source": "",
    "sourceUrl": "",
    "sourceName": "",
    "verifiedAt": "",
    "statusReview": "needs_review"
  }
];

export const players = playerProfiles;

export const research=[
  ['RES-MEC-001','Recoil consistency: test design framework','Mechanics','Experimental','PC / Console','A repeatable protocol for comparing recoil observations without confusing settings, input method, platform, sample size or patch context.'],
  ['RES-INFO-001','Information value and decision windows','Game theory','Experimental','All platforms','A proposed model for evaluating whether information arrives early enough, with sufficient confidence, to change a team decision.'],
  ['RES-MAP-001','Verticality and map-control dependency','Map systems','Experimental','All platforms','A test framework for describing how control of one floor may change the safety and options of another. Requires map-specific validation.'],
  ['RES-DOC-001','Evidence classification standard','Methodology','Verified','All platforms','Institutional rules for separating repeatable findings, observations and hypotheses. Verified as an internal editorial standard, not as a game-mechanics claim.'],
  ['RES-COM-001','Callout precision and communication load','Team systems','Experimental','All platforms','A proposed review method for measuring whether callouts are timely, specific, actionable and appropriately qualified.'],
  ['RES-UTL-001','Utility economy across round phases','Utility','Experimental','All platforms','A framework for logging utility spent, utility preserved, objective relevance and the opportunity cost of each use.'],
  ['RES-TRD-001','Trade distance and refrag opportunity','Team systems','Experimental','All platforms','A review protocol for classifying spacing, timing, visibility and whether a teammate could realistically convert a contact.'],
  ['RES-TEM-001','Tempo shifts and round-state changes','Game theory','Experimental','All platforms','A hypothesis-led framework for identifying when a team should accelerate, pause, regroup or change its win condition.'],
  ['RES-VOD-001','Reducing hindsight bias in VOD review','Performance','Experimental','All platforms','A structured annotation method that records what was knowable at the decision point before reviewing the eventual outcome.'],
  ['RES-OPS-001','Operator role and composition dependency','Operator systems','Experimental','All platforms','A framework for describing role, utility contribution, map context and dependencies without treating any composition as universally optimal.'],
  ['RES-SET-001','Setup repeatability and adaptation','Strategy','Experimental','All platforms','A method for documenting setup intent, prerequisites, known counters, adaptation triggers and patch-specific limitations.'],
  ['RES-PLT-001','Platform and input-method comparability','Methodology','Experimental','PC / Console','A protocol for preventing invalid comparisons across platform, input method, sensitivity, frame conditions and control settings.'],
  ['RES-SET-OBS-001','Published PC settings snapshot register','Player data','Observed','PC','Observed record: the public player directory stores dated PC configuration snapshots with DPI, polling rate, H/V sensitivity, multiplier, ADS, FOV, resolution and aspect ratio where published. This describes the directory sample only; it is not a recommendation or a universal performance finding.'],
  ['RES-MAP-OBS-001','Bank objective and floor reference review','Map systems','Observed','All platforms','Observed reference record: Bank dossier separates the four bomb sites and the roof, second floor, first floor and basement. Room names and route relationships are study references and must be checked against the live game after map updates.'],
  ['RES-ACA-VER-001','Public learning and assessment standard','Education','Verified','All platforms','Institutional content standard: each public lesson must state an objective, concepts, a guided exercise, a checkpoint and a knowledge assessment. This verifies the educational structure, not every gameplay claim in each lesson.']
];

export const archive=[
  ['ARC-MAP-001','Map dossier template','Map','Template','A structured record for layout, sites, routes, verticality, tactical dependencies, source links and patch history.'],
  ['ARC-MAP-002','Map control worksheet','Map','Template','A worksheet for recording areas, access routes, rotations, safe staging points, exposure and objective relevance.'],
  ['ARC-OPR-001','Operator dossier template','Operator','Template','A consistent format for role, utility, interactions, counters, composition context and version history.'],
  ['ARC-OPR-002','Operator interaction matrix','Operator','Template','A matrix for recording utility interactions, prerequisites, outcomes, evidence and unresolved edge cases.'],
  ['ARC-STR-001','Strategy record template','Strategy','Template','A versioned record for setup, execution, contingencies, counters, prerequisites and evidence.'],
  ['ARC-STR-002','Attacking execution worksheet','Strategy','Template','A planning sheet for map control, entry conditions, utility sequence, plant conditions, post-plant and fallback options.'],
  ['ARC-STR-003','Defensive setup worksheet','Strategy','Template','A planning sheet for site intent, reinforcements, rotations, utility allocation, crossfires and adaptation triggers.'],
  ['ARC-VOD-001','VOD review worksheet','Analysis','Template','A review worksheet separating observable events, interpretation, decision quality and improvement actions.'],
  ['ARC-VOD-002','Round timeline annotation','Analysis','Template','A timestamped record for round phase, information, utility, player decisions and state changes.'],
  ['ARC-GLO-001','Glossary and callout convention','Reference','Reference','Shared terminology rules for clear bilingual communication. Local callouts must be checked against the team’s chosen convention.'],
  ['ARC-VER-001','Version and patch ledger','Reference','Template','A change log linking each record to game version, platform, date checked, reviewer and affected claims.'],
  ['ARC-SCR-001','Scrim preparation brief','Analysis','Template','A pre-session brief for objectives, opponent questions, map pool, role assignments and review priorities.'],
  ['ARC-PRF-001','Player development plan','Reference','Template','A private coaching worksheet for strengths, development priorities, practice design and review cadence.'],
  ['ARC-RES-001','Research protocol record','Reference','Template','A reusable protocol for question, hypothesis, variables, method, sample, limitations, results and replication status.'],
  ['ARC-SET-001','Player settings record','Player data','Template','A profile schema for platform, DPI, polling rate, multiplier, H/V, ADS, FOV, resolution, source and verification date.'],
  ['ARC-SET-002','Sensitivity change log','Player data','Template','A dated history of configuration changes with source evidence and the exact fields affected.'],
  ['ARC-STR-004','Opponent tendency brief','Strategy','Template','A cautious scouting record separating repeated tendencies, one-off events, sample size and confidence.'],
  ['ARC-TRN-001','Practice session plan','Education','Template','A session template for objective, constraints, repetitions, feedback, transfer and next review.'],
  ['ARC-TRN-002','Skill assessment rubric','Education','Template','A rubric for observable behaviours across mechanics, information, decision-making, teamplay and consistency.'],
  ['ARC-OPS-001','Operator role matrix','Operator','Template','A matrix for role, utility function, prerequisites, synergies, counters and patch context.']
];

export type AttackingRole = {id:string;name:string;purpose:string;responsibilities:string[];dependencies:string[];failure:string;examples:string;};
export const attackingRoles:AttackingRole[] = [
  {id:'ATK-ROLE-01',name:'Hard Breacher',purpose:'Create access through reinforced walls and hatches that shape the route to the objective.',responsibilities:['Identify the surface that changes the execute, not simply the easiest wall to open.','Coordinate with Support to remove electrification, jammers or other denial.','Synchronise the breach with drones, entry pressure and the teammate ready to take the space.','Preserve charges when a second opening or hatch may be required.'],dependencies:['Reliable information about the site setup.','Denial removal or a viable counter-breach method.','A trade partner and a clear exploitation plan.'],failure:'Opening a reinforced surface before denial is cleared or before the team is ready to occupy the space.',examples:'Ace · Thermite · Hibana · Maverick'},
  {id:'ATK-ROLE-02',name:'Soft Breacher',purpose:'Create openings through destructible, unreinforced surfaces and apply vertical pressure.',responsibilities:['Clear useful floors or ceilings to dislodge anchors and destroy defensive utility.','Create sightlines that support a teammate rather than opening surfaces without a purpose.','Drone the sector before exposing the player to vertical threats.','Coordinate timing with the entry and objective-level players.'],dependencies:['Map and site knowledge.','Information about defender positions and utility.','A teammate ready to exploit the pressure.'],failure:'Destroying surfaces without control of the adjacent floor or a coordinated player ready to exploit the pressure.',examples:'Buck · Sledge · Ram · Ash (context-dependent)'},
  {id:'ATK-ROLE-03',name:'Entry Fragger',purpose:'Take first contact, contest space and create the initial advantage for the attacking team.',responsibilities:['Lead a cleared route and contest the space that enables the next action.','Use crosshair preparation, timing and utility rather than taking isolated duels.','Communicate contact and position immediately.','Maintain trade distance or a realistic disengagement option.'],dependencies:['Drone or teammate information.','Trade support and coordinated timing.','A route with known threats and a fallback.'],failure:'Taking first contact without information, trade support or a realistic escape route.',examples:'Ash · Iana · entry-oriented flex picks'},
  {id:'ATK-ROLE-04',name:'Anti-Roamer',purpose:'Locate, isolate and remove or displace defenders operating away from site.',responsibilities:['Drone likely roam routes and distinguish confirmed positions from assumptions.','Cut rotations and isolate defenders instead of chasing indefinitely.','Use time and numbers to force a decision or secure map control.','Stop the hunt when the execute clock requires a regroup.'],dependencies:['A time-aware plan and reliable information.','Crossfire or trade support.','Flank coverage while the team is split.'],failure:'Chasing a roamer too long and losing the time needed for the objective execute.',examples:'Dokkaebi · Jackal · Lion · Deimos (depending on bans and context)'},
  {id:'ATK-ROLE-05',name:'Support',purpose:'Enable the plan through information, utility interaction and protection of key actions.',responsibilities:['Identify and clear defensive devices that block the intended execute.','Coordinate EMP, disable or other utility with the Hard Breacher.','Maintain drones and communicate the state of the route.','Preserve utility for the execute rather than spending it without a defined problem.'],dependencies:['A clear priority list of defensive devices.','Communication with Hard Breach and Entry.','Correct utility timing and follow-up.'],failure:'Spending utility before confirming which defensive device or denial layer must be removed.',examples:'Thatcher · Twitch · Flores · Brava · IQ (context-dependent)'},
  {id:'ATK-ROLE-06',name:'Flank Watcher',purpose:'Protect the team from late rotations and counter-attacks while the attack commits resources elsewhere.',responsibilities:['Watch the most likely rotation routes and update coverage when the execute moves.','Maintain a drone or deploy flank-denial utility where appropriate.','Communicate confirmed movement early and precisely.','Avoid passive watching when the team needs a proactive reposition or refreshed drone.'],dependencies:['A defined flank route and coverage owner.','Working information tools or denial utility.','Updates when the team changes its route or timing.'],failure:'Watching a flank passively while the drone expires or the team changes its route.',examples:'Nomad · Gridlock · Zero · operators with claymores (context-dependent)'}
];

export const divisions=[
  ['01','THE INSTITUTE','Governance, standards, direction and institutional integrity.'],
  ['02','ACADEMY','Structured education and player development.'],
  ['03','RESEARCH','Testing, analysis and evidence-led publications.'],
  ['04','COMPETITIVE','Players, teams, coaching, scouting and performance.'],
  ['05','ARCHIVE','A maintained record of maps, mechanics, operators and strategy.'],
  ['06','NETWORK','A future home for community, collaboration and events.']
];

export const resources=[
  {name:'Ubisoft — Season updates',type:'Official',url:'https://www.ubisoft.com/es-es/game/rainbow-six/siege/news-updates/seasons',why:'Primary source for seasonal content and current game changes.'},
  {name:'Ubisoft — Operation Vital Signal',type:'Official',url:'https://news.ubisoft.com/en-gb/article/28fhVJ6bhKcr6znRfV8eRn/play-rainbow-six-siege-operation-vital-signal-doc-remaster-ranked-playlist-update-new-mbz19-and-more',why:'Y11S4 launch notes and Bank update reference.'},
  {name:'Ubisoft — Map catalogue',type:'Official',url:'https://www.ubisoft.com/en-gb/game/rainbow-six/siege/game-info/maps',why:'Map reference; verify playlist and current layout in-game.'},
  {name:'ProSettings — R6 player settings',type:'Community database',url:'https://prosettings.net/lists/rainbow-six-siege/',why:'Dated public settings and gear snapshots. Check individual player page and source date.'},
  {name:'R6Sens',type:'Community database',url:'https://www.r6sens.com/',why:'Player-submitted settings database; useful for cross-checking, not an official source.'},
  {name:'R6SiegeCenter — Pro profiles',type:'Community database',url:'https://r6siegecenter.com/r6-siege-pro-files/',why:'Historical player profiles and public configuration references.'},
  {name:'SiegeGG',type:'Esports media',url:'https://siege.gg/',why:'Competitive coverage, match reporting and scene context.'},
  {name:'R6Calls',type:'Community tool',url:'https://r6calls.com/',why:'Map callout learning reference; validate names with your team.'},
  {name:'SiteRep',type:'Community tool',url:'https://siterep.gg/',why:'Operator and site setup reference; independently validate patch context.'},
  {name:'Web.dev — Core Web Vitals',type:'Engineering standard',url:'https://web.dev/articles/vitals',why:'Field performance targets for loading, responsiveness and layout stability.'},
  {name:'Vite — Performance',type:'Engineering documentation',url:'https://vite.dev/guide/performance',why:'Profiling and performance guidance for the Vite toolchain.'}
];


export const bankOperatorGuides=[
 {name:'Ace',side:'Attack',role:'Hard breach / secondary opening',mission:'Launch SELMAs from cover onto the surface that enables the entry or removes a key defensive line. Check electrification and denial first, coordinate with anti-gadget utility, and assign a teammate to cover the breach. Do not spend both charges on one wall without an exploitation plan.',source:''},
 {name:'Thermite',side:'Attack',role:'Primary hard breach',mission:'Open a large breach that changes the geometry of the objective. Secure the placement area, identify electrification, wait for the counter to be handled, then synchronise detonation with site clearance. An open wall without space control does not win the round.',source:''},
 {name:'Hibana',side:'Attack',role:'Hatches / controlled openings',mission:'Select the hatches and openings that enable an execution route or dislodge an anchor. Match pellet count to the opening, preserve capacity for a second action, and do not open a hatch before controlling where the team will land.',source:''},
 {name:'Buck',side:'Attack',role:'Vertical pressure',mission:'Take control of an adjacent floor and use vertical pressure to dislodge anchors, destroy gadgets or force rotations. Drone each sector before opening the floor and coordinate pressure with the player entering on the objective level.',source:''},
 {name:'Dokkaebi',side:'Attack',role:'Information / disruption',mission:'Use Logic Bomb immediately before the coordinated action to expose defender positions or disrupt attention. Recover dropped phones to access cameras and turn the information into a concrete entry decision.',source:''},
 {name:'Azami',side:'Defence',role:'Site geometry / cover',mission:'Use Kiba barriers to cut the line that lets attackers dominate the objective or to protect an anchor position. Prioritise angles that change the engagement while keeping allied rotations open; distribute barriers across sectors when the site needs it.',source:''},
 {name:'Mute',side:'Defence',role:'Drone denial / information protection',mission:'Distribute jammers to deny drones and protect site information, reinforced surfaces and preparation access. Think about the drone routes attackers need for their execution; avoid stacking devices where one action can clear them all.',source:''},
 {name:'Smoke',side:'Defence',role:'Late-round denial / anchor',mission:'Play near a retreat route and preserve gas canisters for the final entry or plant denial. Use the shotgun for agreed rotations. Do not spend gas for early damage or remain trapped without an exit in the closing phase.',source:''},
 {name:'Kaid',side:'Defence',role:'Reinforced-surface denial',mission:'Hide Electroclaws to electrify the reinforced walls or hatches that actually condition the execution. Seek positions that cover more than one surface where viable, coordinate counter detection, and avoid redundant electrification.',source:''},
 {name:'Valkyrie',side:'Defence',role:'Camera network / flank intelligence',mission:'Place discreet cameras to watch access routes and flanks. Use the information to help roamers disengage or anchors prepare a crossfire. Avoid constant marking that reveals a camera; prioritise concise callouts.',source:''}
] as const;
