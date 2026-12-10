export type Section='overview'|'academy'|'research'|'archive'|'competitive'|'institute';

export const levels=[
  ['Recruit','Foundational','Learn the language, objectives and essential mechanics of Siege.'],
  ['Operator','Developing','Build reliable map knowledge, role understanding and round fundamentals.'],
  ['Specialist','Intermediate','Apply utility, coordination and structured decision-making.'],
  ['Elite','Advanced','Develop adaptation, advanced team systems and opponent-specific preparation.'],
  ['Champion','High performance','Refine consistency, review quality and high-level execution.'],
  ['Professional','Performance pathway','A development framework for players pursuing organised esports.']
];

export const lessons=[
  ['EDU-FND-001','Recruit','Foundations','The round as an information problem','Learn the relationship between time, map control, information and win conditions. Map the round into preparation, opening, mid-round and closing decisions.'],
  ['EDU-FND-002','Recruit','Foundations','Attacker and defender responsibilities','Compare the asymmetry of objectives, resources, time and information. Identify what each side must protect, create or deny.'],
  ['EDU-MEC-001','Recruit','Mechanics','Movement, stance and exposure','Understand how movement choices change the information and risk you give an opponent. Build a deliberate mechanics practice log.'],
  ['EDU-MEC-002','Operator','Mechanics','Aim training with a purpose','Separate crosshair placement, target acquisition, recoil control and decision quality. Define a repeatable warm-up without treating aim as a substitute for positioning.'],
  ['EDU-MAP-001','Operator','Map knowledge','Building a mental map','Connect rooms, routes, verticality, rotations and objective spaces. Create a personal map notebook with consistent naming conventions.'],
  ['EDU-MAP-002','Operator','Map knowledge','Lines of sight and exposure','Describe an angle by its source, target area, exposure cost and available cover. Learn to distinguish a useful line from an unnecessarily risky peek.'],
  ['EDU-UTL-001','Specialist','Utility','Utility as a resource system','Classify utility by information, denial, displacement, protection and access. Track what has been spent and what remains relevant to the win condition.'],
  ['EDU-TEAM-001','Specialist','Teamplay','Information that creates action','Turn callouts into concise, actionable team decisions. Practise location, identity, certainty, timing and recommended response.'],
  ['EDU-TEAM-002','Specialist','Teamplay','Trading, spacing and refrag potential','Study how teammate distance, timing and crossfires affect the ability to convert contact into a favourable exchange.'],
  ['EDU-ADV-001','Elite','Advanced play','Tempo, pressure and adaptation','Recognise when to accelerate, stabilise or change the pace of a round. Explain the decision using time, map control and available information.'],
  ['EDU-ADV-002','Elite','Advanced play','Mid-round problem solving','Use a structured reset: state the objective, list known facts, identify unknowns, assign roles and choose the next low-regret action.'],
  ['EDU-ANL-001','Champion','Analysis','VOD review without hindsight bias','Separate what was knowable at the time from what became obvious afterwards. Record the decision, available information, alternative and lesson.'],
  ['EDU-PER-001','Champion','Performance','Building a repeatable review loop','Create a deliberate practice cycle from VOD evidence: diagnose, select one priority, practise, measure and review.'],
  ['EDU-PRO-001','Professional','Team performance','From individual skill to team system','Connect role clarity, preparation, communication, adaptation and review into a coherent team operating model.']
];

export const research=[
  ['RES-MEC-001','Recoil consistency: test design framework','Mechanics','Experimental','PC / Console','A repeatable protocol for comparing recoil observations without confusing settings, input method, platform, sample size or patch context. No results are claimed until controlled tests are recorded.'],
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
  ['RES-PLT-001','Platform and input-method comparability','Methodology','Experimental','PC / Console','A protocol for preventing invalid comparisons across platform, input method, sensitivity, frame conditions and control settings.']
];

export const archive=[
  ['ARC-MAP-001','Map dossier template','Map','Template','A structured record for layout, sites, routes, vertical play, tactical dependencies, source links and patch history.'],
  ['ARC-MAP-002','Map control worksheet','Map','Template','A worksheet for recording areas, access routes, rotations, safe staging points, exposure and objective relevance.'],
  ['ARC-OPR-001','Operator dossier template','Operator','Template','A consistent format for role, utility, interactions, counters, composition context and version history.'],
  ['ARC-OPR-002','Operator interaction matrix','Operator','Template','A matrix for recording utility interactions, prerequisites, outcomes, evidence and unresolved edge cases.'],
  ['ARC-STR-001','Strategy record template','Strategy','Template','A versioned record for setup, execution, contingencies, counters, prerequisites and evidence.'],
  ['ARC-STR-002','Attacking execution worksheet','Strategy','Template','A planning sheet for map control, entry conditions, utility sequence, plant conditions, post-plant and fallback options.'],
  ['ARC-STR-003','Defensive setup worksheet','Strategy','Template','A planning sheet for site intent, reinforcements, rotations, utility allocation, crossfires and adaptation triggers.'],
  ['ARC-VOD-001','VOD review worksheet','Analysis','Template','A review worksheet separating observable events, interpretation, decision quality and improvement actions.'],
  ['ARC-VOD-002','Round timeline annotation','Analysis','Template','A timestamped record for round phase, information, utility, player decisions and state changes.'],
  ['ARC-GLO-001','Glossary and callout convention','Reference','Draft','Shared terminology rules for clear bilingual communication. Local callouts must be checked against the team's chosen convention.'],
  ['ARC-VER-001','Version and patch ledger','Reference','Template','A change log linking each record to game version, platform, date checked, reviewer and affected claims.'],
  ['ARC-SCR-001','Scrim preparation brief','Analysis','Template','A pre-session brief for objectives, opponent questions, map pool, role assignments and review priorities.'],
  ['ARC-PRF-001','Player development plan','Reference','Template','A private coaching worksheet for strengths, development priorities, practice design and review cadence.'],
  ['ARC-RES-001','Research protocol record','Reference','Template','A reusable protocol for question, hypothesis, variables, method, sample, limitations, results and replication status.']
];

export const divisions=[
  ['01','THE INSTITUTE','Governance, standards, direction and institutional integrity.'],
  ['02','ACADEMY','Structured education and player development.'],
  ['03','RESEARCH','Testing, analysis and evidence-led publications.'],
  ['04','COMPETITIVE','Players, teams, coaching, scouting and performance.'],
  ['05','ARCHIVE','A maintained record of maps, mechanics, operators and strategy.'],
  ['06','NETWORK','A future home for community, collaboration and events.']
];