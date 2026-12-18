// Per-site map guides for the Y11S4 ranked pool. Content is paraphrased from the cited sources;
// every guide lists its sources and the date it was checked. Do not add callouts or strats without a source.
export type Localized={en:string;es:string};
export type GuideSource={name:string;url:string;kind:'official'|'guide'|'reference'};
export type SiteGuide={id:string;name:string;floor:string;summary:Localized;attack:Localized;defence:Localized;mistake:Localized;attackOperators:string[];defenceOperators:string[]};
export type MapGuide={slug:string;name:string;pool:'pro'|'seasonal';floors:string[];overview:Localized;seasonNote?:Localized;attackOperators:string[];defenceOperators:string[];sites:SiteGuide[];sources:GuideSource[];verifiedAt:string;season:string};
export const mapGuides:MapGuide[]=[
 {
  "slug": "bank",
  "name": "Bank",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Vertical, layered bank in Los Angeles. Most rounds are decided by which floor the defence gives up, and when. Y11S4 (Vital Signal) added a new rear area by the Alley Access spawn with a faster attacker entry, more outside cover and new angles on the 2F site, so re-check any 2F plan in a custom game.",
   "es": "Banco vertical y por capas en Los Ángeles. Casi todas las rondas se deciden por qué planta cede la defensa y cuándo. Y11S4 (Vital Signal) añadió una zona trasera junto al spawn Alley Access con una entrada más rápida para el ataque, más cobertura exterior y ángulos nuevos sobre el sitio de 2F: revisa cualquier plan de 2F en una partida personalizada."
  },
  "seasonNote": {
   "en": "Y11S4 targeted update: new rear entry and exterior cover behind the building.",
   "es": "Actualización Y11S4: nueva entrada trasera y cobertura exterior detrás del edificio."
  },
  "attackOperators": [
   "Ace",
   "Hibana",
   "Thatcher",
   "Buck",
   "Nomad"
  ],
  "defenceOperators": [
   "Smoke",
   "Mira",
   "Kaid",
   "Castle",
   "Valkyrie"
  ],
  "sites": [
   {
    "id": "lockers-cctv",
    "name": "Lockers / CCTV Room",
    "floor": "B",
    "summary": {
     "en": "Basement site. Red Hallway joins both rooms; Server room sits beside them with doors to the Tunnel and Blue Stairs; the Admin room hatch above drops into CCTV.",
     "es": "Sitio del sótano. Red Hallway une las dos salas; Server está al lado, con puertas al Tunnel y a Blue Stairs; la trampilla de Admin, encima, cae en CCTV."
    },
    "attack": {
     "en": "Take Server through the Tunnel and the stairs, then open the CCTV wall while one player pressures the Admin hatch from above. Hard breach (Ace or Hibana) only after Thatcher clears the denial.",
     "es": "Toma Server por el Tunnel y las escaleras, y abre la pared de CCTV mientras uno presiona la trampilla de Admin desde arriba. La brecha (Ace o Hibana) solo cuando Thatcher haya limpiado la denegación."
    },
    "defence": {
     "en": "Kaid on the Server wall, a Mira window on Red Hallway and someone holding the Admin hatch. A roamer on 1F around Admin and Open Area keeps attackers off the hatches.",
     "es": "Kaid en la pared de Server, una Mira mirando a Red Hallway y alguien controlando la trampilla de Admin. Un roamer en 1F, por Admin y Open Area, impide que el ataque use las trampillas."
    },
    "mistake": {
     "en": "Coming down only one route. The basement has several entries; using one lets the anchors stack on it.",
     "es": "Bajar por una sola ruta. El sótano tiene varias entradas: si usas una, los anclas se acumulan en ella."
    },
    "attackOperators": [
     "Ace",
     "Hibana",
     "Thatcher",
     "Iana"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Jäger",
     "Vigil"
    ]
   },
   {
    "id": "staff-open",
    "name": "Staff Room / Open Area",
    "floor": "1F",
    "summary": {
     "en": "Ground-floor site in the middle of the building, beside the Admin room and under the 2F Stock and Square areas. The Open Area hatch drops into the basement.",
     "es": "Sitio de 1F en el centro del edificio, junto a Admin y bajo Stock y Square de 2F. La trampilla de Open Area cae al sótano."
    },
    "attack": {
     "en": "Win Stock and the top of Square on 2F, open the floor (Buck or Ram), then breach the Square wall and plant. Plant in Staff Room if you can: fewer angles.",
     "es": "Gana Stock y la parte alta de Square en 2F, abre el suelo (Buck o Ram) y luego abre la pared de Square y planta. Si puedes, planta en Staff Room: tiene menos ángulos."
    },
    "defence": {
     "en": "Close the hatches above, deny the Square wall and keep a roamer near Archives. Play around the site, not in the Open Area, which is easy to fill with grenades. Always watch Skylight Stairwell.",
     "es": "Cierra las trampillas de arriba, niega la pared de Square y deja un roamer cerca de Archives. Juega alrededor del sitio, no dentro de Open Area, que es fácil de llenar de granadas. Vigila siempre Skylight Stairwell."
    },
    "mistake": {
     "en": "Planting on 1F while defenders still hold the floor above.",
     "es": "Plantar en 1F mientras la defensa sigue controlando la planta de arriba."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Brava",
     "Nomad"
    ],
    "defenceOperators": [
     "Smoke",
     "Tachanka",
     "Kaid",
     "Valkyrie"
    ]
   },
   {
    "id": "tellers-archives",
    "name": "Tellers' Office / Archives",
    "floor": "1F",
    "summary": {
     "en": "Ground-floor site under the Executive Lounge and CEO Office, overlooked by the Lobby and by the Banana hallway above the teller windows.",
     "es": "Sitio de 1F bajo Executive Lounge y CEO Office, dominado por el Lobby y por el pasillo Banana sobre las ventanillas."
    },
    "attack": {
     "en": "Split floors: one group takes the Executive Lounge and opens the floor over the bomb while the rest come from Lobby. Clear Banana before walking through Lobby, and take Skylight Stairwell before the plant.",
     "es": "Divide plantas: un grupo toma Executive Lounge y abre el suelo sobre la bomba mientras el resto entra por Lobby. Limpia Banana antes de cruzar Lobby y toma Skylight Stairwell antes de plantar."
    },
    "defence": {
     "en": "Own the floor above: a defender in the CEO area with vertical angles and a nitro cell is the strongest piece of this site. Castle panels and a camera on Lobby help.",
     "es": "Controla la planta de arriba: un defensor en la zona CEO con ángulos verticales y una nitro es la pieza más fuerte del sitio. Ayudan los paneles de Castle y una cámara en Lobby."
    },
    "mistake": {
     "en": "Walking through Lobby without first clearing Banana, which looks down on it.",
     "es": "Cruzar Lobby sin limpiar antes Banana, que lo domina desde arriba."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Thatcher",
     "Gridlock"
    ],
    "defenceOperators": [
     "Castle",
     "Maestro",
     "Smoke",
     "Mira"
    ]
   },
   {
    "id": "ceo-executive",
    "name": "CEO Office / Executive Lounge",
    "floor": "2F",
    "summary": {
     "en": "Top-floor site next to Janitor and the Skylight Stairwell up from Square. The Y11S4 rear area changes how attackers reach this floor.",
     "es": "Sitio de la última planta, junto a Janitor y a Skylight Stairwell, que sube desde Square. La zona trasera de Y11S4 cambia cómo llega el ataque a esta planta."
    },
    "attack": {
     "en": "Come up from Stock and the top of Square, open the wall there and plant by the bookshelf. Send utility up the stairwell before a player. Use the new rear approach, but drone it first.",
     "es": "Sube desde Stock y la parte alta de Square, abre esa pared y planta junto a la estantería. Manda utilidad por la escalera antes que a un jugador. Usa el nuevo acceso trasero, pero drónealo antes."
    },
    "defence": {
     "en": "Deny the skylight wall and anchor in Janitor (Kaid, Mira, Smoke, with Jäger protecting them). Fight the windows early, then fall back. Watch the new rear approach from the Alley Access side.",
     "es": "Niega la pared del lucernario y ancla en Janitor (Kaid, Mira, Smoke, con Jäger protegiéndolos). Pelea las ventanas al principio y luego repliega. Vigila el nuevo acceso trasero desde Alley Access."
    },
    "mistake": {
     "en": "Pushing the Square stairs alone, where 2F defenders see you coming. Send a flash, a Zofia concussion or a drone up first.",
     "es": "Subir solo por las escaleras de Square, donde la defensa de 2F te ve llegar. Manda antes un flash, una concusión de Zofia o un dron."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Buck",
     "Zero"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Smoke",
     "Jäger"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Bank map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/bank/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Bank tactics",
    "url": "https://rainbowreplays.com/maps/bank/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Operation Vital Signal (Bank update)",
    "url": "https://news.ubisoft.com/en-gb/article/28fhVJ6bhKcr6znRfV8eRn/play-rainbow-six-siege-operation-vital-signal-doc-remaster-ranked-playlist-update-new-mbz19-and-more",
    "kind": "official"
   },
   {
    "name": "Ubisoft — Bank map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/bank",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "border",
  "name": "Border",
  "pool": "pro",
  "floors": [
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Open, very destructible checkpoint with no basement. Three of the four sites are on 1F, so most fights are about who owns 2F above them. The east and west balconies are the usual ways up.",
   "es": "Puesto fronterizo abierto y muy destructible, sin sótano. Tres de los cuatro sitios están en 1F, así que casi todo gira en torno a quién controla 2F. Los balcones este y oeste son las subidas habituales."
  },
  "attackOperators": [
   "Thatcher",
   "Buck",
   "Sledge",
   "Capitão",
   "Nomad"
  ],
  "defenceOperators": [
   "Smoke",
   "Castle",
   "Aruni",
   "Valkyrie",
   "Mira"
  ],
  "sites": [
   {
    "id": "armory-archives",
    "name": "Armory Lockers / Archives",
    "floor": "2F",
    "summary": {
     "en": "The only 2F site, between the west balcony and the centre of the top floor, with the Armory Desk nearby. Nothing above it.",
     "es": "El único sitio de 2F, entre el balcón oeste y el centro de la planta, con Armory Desk cerca. No hay nada encima."
    },
    "attack": {
     "en": "Breach from the west balcony while a teammate pinches from the east, so anchors watch two directions. Clear Offices and Lockers Office early: both look into the bomb rooms.",
     "es": "Entra por el balcón oeste mientras otro pincha desde el este, para que los anclas miren a dos lados. Limpia pronto Offices y Lockers Office: ambas ven las salas de bomba."
    },
    "defence": {
     "en": "Deny the west balcony and crossfire from the Armory Desk area; Mute and Jäger protect the walls, a camera watches the balcony, Mira on the triple wall. Floors are soft: Server and Bathrooms below can shoot up.",
     "es": "Niega el balcón oeste y cruza fuego desde Armory Desk; Mute y Jäger protegen las paredes, una cámara vigila el balcón y Mira en la pared triple. Los suelos son blandos: desde Server y Bathrooms, abajo, se puede disparar hacia arriba."
    },
    "mistake": {
     "en": "Entering 2F from one balcony only, so the defence holds a single doorway.",
     "es": "Entrar a 2F por un solo balcón, dejando a la defensa una sola puerta que vigilar."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Buck",
     "Capitão"
    ],
    "defenceOperators": [
     "Mute",
     "Jäger",
     "Mira",
     "Valkyrie"
    ]
   },
   {
    "id": "ventilation-workshop",
    "name": "Ventilation Room / Workshop",
    "floor": "1F",
    "summary": {
     "en": "Two 1F rooms joined by the Server room, with Armory Lockers and Archives directly above.",
     "es": "Dos salas de 1F unidas por Server, con Armory Lockers y Archives justo encima."
    },
    "attack": {
     "en": "This site is won on 2F: take Lockers and Archives, open the floors, then hit. Downstairs, clear Server early; it links both bomb rooms.",
     "es": "Este sitio se gana en 2F: toma Lockers y Archives, abre los suelos y luego entra. Abajo, limpia Server pronto: conecta las dos salas."
    },
    "defence": {
     "en": "Treat 2F as the site: hold it over Workshop with Kaid, Castle panels on doors and a camera inside. Hold the ground floor from Server, where you can swing to either bomb.",
     "es": "Trata 2F como parte del sitio: aguántalo sobre Workshop con Kaid, paneles de Castle en puertas y una cámara dentro. En 1F, juega desde Server, desde donde llegas a las dos bombas."
    },
    "mistake": {
     "en": "Attacking Workshop at ground level while defenders still stand on the floor above.",
     "es": "Atacar Workshop desde 1F mientras la defensa sigue en la planta de arriba."
    },
    "attackOperators": [
     "Sledge",
     "Buck",
     "Hibana",
     "Thatcher"
    ],
    "defenceOperators": [
     "Kaid",
     "Castle",
     "Valkyrie",
     "Warden"
    ]
   },
   {
    "id": "customs-supply",
    "name": "Customs Inspection / Supply Room",
    "floor": "1F",
    "summary": {
     "en": "1F site below the Security Room, whose hatches drop into Customs, with Passport Check's soft walls beside it.",
     "es": "Sitio de 1F bajo Security Room, cuyas trampillas caen en Customs, con las paredes blandas de Passport Check al lado."
    },
    "attack": {
     "en": "Take Security Room above and play through its hatches; split the push between Main Hallway and the Prison Corridor. Breach the Passport wall only after Security is clear.",
     "es": "Toma Security Room y juega por sus trampillas; divide el empuje entre Main Hallway y Prison Corridor. Abre la pared de Passport solo cuando Security esté limpia."
    },
    "defence": {
     "en": "Anchor in Supply Room (touches Customs and the main stairs), keep a player in the Customs Office and a roamer upstairs in Security. Bandit tricks on the Passport walls, Castle on obvious doors.",
     "es": "Ancla en Supply Room (toca Customs y las escaleras principales), deja a uno en Customs Office y un roamer arriba en Security. Bandit en las paredes de Passport y Castle en las puertas obvias."
    },
    "mistake": {
     "en": "Burning the Passport wall before Security Room is clear, so defenders above shoot the planter.",
     "es": "Abrir la pared de Passport antes de limpiar Security Room: la defensa de arriba dispara al que planta."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Buck",
     "Iana"
    ],
    "defenceOperators": [
     "Bandit",
     "Castle",
     "Valkyrie",
     "Vigil"
    ]
   },
   {
    "id": "bathroom-tellers",
    "name": "Bathroom / Tellers",
    "floor": "1F",
    "summary": {
     "en": "Small site at the far end of 1F near the Fountain area and the side stairs. Tellers has a solid ceiling; the Offices above have a hatch into the bathroom.",
     "es": "Sitio pequeño al fondo de 1F, cerca de Fountain y de las escaleras laterales. Tellers tiene techo sólido; las Offices de arriba tienen una trampilla al baño."
    },
    "attack": {
     "en": "Split 2F through Armory, Archives and the Offices, then drop the bathroom hatch with a flash. Someone watches the side stairs.",
     "es": "Divide 2F por Armory, Archives y Offices y luego baja por la trampilla del baño con un flash. Alguien vigila las escaleras laterales."
    },
    "defence": {
     "en": "Hold the site with Smoke, reinforce the bathroom hatch, keep a roamer in the Offices on 2F and a defender in the Fountain area.",
     "es": "Aguanta el sitio con Smoke, refuerza la trampilla del baño, deja un roamer en Offices (2F) y un defensor en Fountain."
    },
    "mistake": {
     "en": "Dropping the hatch before 2F is under control, which exposes the team from above and behind.",
     "es": "Bajar por la trampilla antes de controlar 2F: el equipo queda expuesto desde arriba y por la espalda."
    },
    "attackOperators": [
     "Fuze",
     "Ying",
     "Grim",
     "Buck"
    ],
    "defenceOperators": [
     "Smoke",
     "Melusi",
     "Kaid",
     "Castle"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Border map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/border/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Border tactics",
    "url": "https://rainbowreplays.com/maps/border/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Border map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/border",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "chalet",
  "name": "Chalet",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Small, very destructible ski lodge. The Library and the Mezzanine overlook Fireplace and the 1F sites; whoever holds them usually wins the round.",
   "es": "Chalet de esquí pequeño y muy destructible. Library y Mezzanine dominan Fireplace y los sitios de 1F; quien los controla suele ganar la ronda."
  },
  "attackOperators": [
   "Hibana",
   "Ace",
   "Buck",
   "Ying",
   "Nomad"
  ],
  "defenceOperators": [
   "Smoke",
   "Frost",
   "Warden",
   "Fenrir",
   "Bandit"
  ],
  "sites": [
   {
    "id": "master-office",
    "name": "Master Bedroom / Office",
    "floor": "2F",
    "summary": {
     "en": "Upstairs site between the Library, the Solarium and the bedroom hallway.",
     "es": "Sitio de arriba entre Library, Solarium y el pasillo de dormitorios."
    },
    "attack": {
     "en": "Take Library first, then pressure Master and Office from more than one door. Hibana opens the reinforced walls, Buck clears from below.",
     "es": "Toma Library primero y presiona Master y Office por más de una puerta. Hibana abre las paredes reforzadas y Buck limpia desde abajo."
    },
    "defence": {
     "en": "Hold the Library walls with holes on the approaches and play vertical from the Solarium side. Kaid protects walls, Azami rebuilds cover.",
     "es": "Aguanta las paredes de Library con agujeros a los accesos y juega vertical desde Solarium. Kaid protege paredes y Azami rehace coberturas."
    },
    "mistake": {
     "en": "Walking the bedroom hallway alone while Library is held; it's one predictable lane.",
     "es": "Ir solo por el pasillo de dormitorios con Library en manos de la defensa: es un carril único y previsible."
    },
    "attackOperators": [
     "Hibana",
     "Buck",
     "Nomad"
    ],
    "defenceOperators": [
     "Kaid",
     "Azami",
     "Thorn"
    ]
   },
   {
    "id": "bar-gaming",
    "name": "Bar / Gaming Room",
    "floor": "1F",
    "summary": {
     "en": "1F site with Mezzanine and Library above and the Bar hatch nearby.",
     "es": "Sitio de 1F con Mezzanine y Library encima y la trampilla de Bar cerca."
    },
    "attack": {
     "en": "Win Library and Office upstairs, then hit Gaming from the window or from above. Blitz and Sens make the window entry.",
     "es": "Gana Library y Office arriba y entra en Gaming por la ventana o desde arriba. Blitz y Sens hacen la entrada por ventana."
    },
    "defence": {
     "en": "Hold Bar and Gaming with Mezzanine control above; Mute vs drones, Jäger vs grenades. Warden can anchor Bar alone.",
     "es": "Aguanta Bar y Gaming con control de Mezzanine; Mute contra drones y Jäger contra granadas. Warden puede anclar Bar solo."
    },
    "mistake": {
     "en": "Pushing the Gaming window while Library above is still held: nitro or floor shots catch the player in the window.",
     "es": "Entrar por la ventana de Gaming con Library aún defendida: una nitro o disparos por el suelo pillan al que entra."
    },
    "attackOperators": [
     "Blitz",
     "Sens",
     "Hibana",
     "Glaz"
    ],
    "defenceOperators": [
     "Mute",
     "Jäger",
     "Goyo",
     "Warden"
    ]
   },
   {
    "id": "dining-kitchen",
    "name": "Dining Room / Kitchen",
    "floor": "1F",
    "summary": {
     "en": "1F site beside Fireplace, under the 2F Office, with the Kitchen hatch above.",
     "es": "Sitio de 1F junto a Fireplace, bajo Office (2F), con la trampilla de Kitchen encima."
    },
    "attack": {
     "en": "Split through Trophy and Library, flush the half wall, plant beside the Fireplace wall once Hibana opens it and Kali clears the denial. Ying flashes the Kitchen hatch drop.",
     "es": "Divide por Trophy y Library, limpia la media pared y planta junto a la pared de Fireplace cuando Hibana la abra y Kali quite la denegación. Ying flashea la bajada por Kitchen."
    },
    "defence": {
     "en": "Bandit on the Fireplace wall, hold Office upstairs to shoot down on the table, Aruni and Valkyrie on approaches.",
     "es": "Bandit en la pared de Fireplace, Office arriba para disparar hacia la mesa, Aruni y Valkyrie en los accesos."
    },
    "mistake": {
     "en": "Planting in the open dining room, visible through the floor from Office. Plant against a wall you control.",
     "es": "Plantar en medio del comedor, visible desde Office a través del suelo. Planta pegado a una pared que controles."
    },
    "attackOperators": [
     "Hibana",
     "Kali",
     "Ying"
    ],
    "defenceOperators": [
     "Bandit",
     "Aruni",
     "Valkyrie"
    ]
   },
   {
    "id": "wine-snowmobile",
    "name": "Wine Cellar / Snowmobile Garage",
    "floor": "B",
    "summary": {
     "en": "Basement site. Snowmobile Garage has the big breach wall; Wine Cellar has windows defenders use to watch.",
     "es": "Sitio del sótano. Snowmobile Garage tiene la gran pared de brecha; Wine Cellar tiene ventanas para vigilar."
    },
    "attack": {
     "en": "Drone the inside of the Garage wall, time Thatcher with the Thermite charge, then Fuze the anchors and plant behind Osa's shield.",
     "es": "Dronea el interior de la pared de Garage, sincroniza Thatcher con la carga de Thermite, luego Fuze a los anclas y planta tras el escudo de Osa."
    },
    "defence": {
     "en": "Bandit trick on the Snowmobile wall, Mira on the Wine Cellar side, Smoke for the plant, Jäger protecting anchors.",
     "es": "Bandit en la pared de Snowmobile, Mira hacia Wine Cellar, Smoke para la bomba y Jäger protegiendo a los anclas."
    },
    "mistake": {
     "en": "Burning the wall without clearing its denial and losing the charge to a Bandit trick.",
     "es": "Abrir la pared sin quitar la denegación y perder la carga por un truco de Bandit."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Fuze",
     "Osa"
    ],
    "defenceOperators": [
     "Bandit",
     "Mira",
     "Smoke",
     "Jäger"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Chalet map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/chalet/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Chalet tactics",
    "url": "https://rainbowreplays.com/maps/chalet/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Chalet map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/chalet",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "clubhouse",
  "name": "Clubhouse",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Biker clubhouse where the basement (Church / Arsenal) is the most played site. Hatches and the Garage decide most rounds.",
   "es": "Club de moteros donde el sótano (Church / Arsenal) es el sitio más jugado. Las trampillas y Garage deciden casi todas las rondas."
  },
  "attackOperators": [
   "Hibana",
   "Thermite",
   "Thatcher",
   "Buck",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Bandit",
   "Mira",
   "Smoke",
   "Castle"
  ],
  "sites": [
   {
    "id": "church-arsenal",
    "name": "Church / Arsenal Room",
    "floor": "B",
    "summary": {
     "en": "Basement site, reached by stairs and by hatches from 1F, including the Kitchen hatch.",
     "es": "Sitio del sótano, con acceso por escaleras y trampillas desde 1F, incluida la de Kitchen."
    },
    "attack": {
     "en": "Pressure from several lanes at once: hard breach on the Church wall, the Kitchen hatch from above, and a third player drawing attention. Clear hatch denial before dropping.",
     "es": "Presiona por varios carriles a la vez: brecha en la pared de Church, trampilla de Kitchen desde arriba y un tercero distrayendo. Quita la denegación de la trampilla antes de bajar."
    },
    "defence": {
     "en": "Lock the Church walls (Kaid or Bandit), deny the Kitchen hatch, Mira on the Arsenal side, a 1F roamer to delay hatch drops.",
     "es": "Bloquea las paredes de Church (Kaid o Bandit), niega la trampilla de Kitchen, Mira hacia Arsenal y un roamer en 1F para retrasar bajadas."
    },
    "mistake": {
     "en": "Sending all five down one staircase; anchors then watch one door.",
     "es": "Bajar los cinco por la misma escalera: los anclas solo tienen que mirar una puerta."
    },
    "attackOperators": [
     "Hibana",
     "Ace",
     "Thatcher"
    ],
    "defenceOperators": [
     "Kaid",
     "Bandit",
     "Mira",
     "Smoke"
    ]
   },
   {
    "id": "cctv-cash",
    "name": "CCTV Room / Cash Room",
    "floor": "2F",
    "summary": {
     "en": "Two connected 2F rooms; CCTV's main wall faces outside and the Garage is beside them.",
     "es": "Dos salas conectadas en 2F; la pared principal de CCTV da al exterior y Garage está al lado."
    },
    "attack": {
     "en": "Take Garage first, then the main wall: Thermite burns it with Thatcher clearing denial, a smoke hides the plant.",
     "es": "Toma Garage primero y luego la pared principal: Thermite la abre con Thatcher quitando denegación, y un humo tapa la bomba."
    },
    "defence": {
     "en": "Electrify or jam the CCTV main wall and hold Garage so attackers can't set up beside the site.",
     "es": "Electrifica o bloquea la pared principal de CCTV y aguanta Garage para que el ataque no se prepare al lado."
    },
    "mistake": {
     "en": "Burning the main wall before Garage is clear and getting shot from behind.",
     "es": "Abrir la pared principal antes de limpiar Garage y recibir disparos por la espalda."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Capitão",
     "Glaz"
    ],
    "defenceOperators": [
     "Bandit",
     "Mira",
     "Jäger"
    ]
   },
   {
    "id": "bedroom-gym",
    "name": "Bedroom / Gym",
    "floor": "2F",
    "summary": {
     "en": "2F site by the Logistic Office, whose roof hatch lets attackers in from above, near the Jacuzzi hallway.",
     "es": "Sitio de 2F junto a Logistic Office, cuya trampilla del tejado deja entrar desde arriba, cerca del pasillo de Jacuzzi."
    },
    "attack": {
     "en": "Drop into Logistic Office from the roof, open the Jacuzzi wall, plant in Gym while a teammate keeps Logistics.",
     "es": "Baja a Logistic Office desde el tejado, abre la pared de Jacuzzi y planta en Gym mientras otro mantiene Logistics."
    },
    "defence": {
     "en": "Hold Logistic Office and its hatch as long as possible; Castle or Kaid on walls, foot-height holes in Gym.",
     "es": "Aguanta Logistic Office y su trampilla todo lo posible; Castle o Kaid en paredes y agujeros a la altura del pie en Gym."
    },
    "mistake": {
     "en": "Entering Gym through one door while Logistic Office is still held behind you.",
     "es": "Entrar en Gym por una puerta con Logistic Office aún defendida a tu espalda."
    },
    "attackOperators": [
     "Ace",
     "Hibana",
     "Grim",
     "Gridlock"
    ],
    "defenceOperators": [
     "Castle",
     "Kaid"
    ]
   },
   {
    "id": "bar-stage",
    "name": "Bar / Stage",
    "floor": "1F",
    "summary": {
     "en": "1F site around the bar, with Gym above and Stock Room beside it; very vertical.",
     "es": "Sitio de 1F alrededor de la barra, con Gym encima y Stock Room al lado; muy vertical."
    },
    "attack": {
     "en": "Take Gym above, open the floor, then burn the Stock wall and plant behind the bar.",
     "es": "Toma Gym arriba, abre el suelo, luego abre la pared de Stock y planta detrás de la barra."
    },
    "defence": {
     "en": "Contest Gym above as long as possible; a Castle panel or a defender on the Strip Club side, Kaid or Maestro on the floor.",
     "es": "Disputa Gym arriba todo lo posible; panel de Castle o un defensor hacia Strip Club, Kaid o Maestro vigilando el suelo."
    },
    "mistake": {
     "en": "Pushing the bar at ground level while defenders still shoot down from Gym.",
     "es": "Atacar la barra desde 1F mientras la defensa dispara desde Gym."
    },
    "attackOperators": [
     "Buck",
     "Hibana",
     "Thatcher"
    ],
    "defenceOperators": [
     "Castle",
     "Kaid",
     "Maestro"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Clubhouse map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/clubhouse/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Clubhouse tactics",
    "url": "https://rainbowreplays.com/maps/clubhouse/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Clubhouse map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/clubhouse",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "villa",
  "name": "Villa",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Italian villa, reworked in March 2026: the basement site is new and the Garage is now interior. Many entries per site; fakes and pinches matter.",
   "es": "Villa italiana rehecha en marzo de 2026: el sitio del sótano es nuevo y Garage ahora es interior. Muchas entradas por sitio; los fakes y los pinches importan."
  },
  "attackOperators": [
   "Hibana",
   "Thatcher",
   "Flores",
   "Ace",
   "Nomad"
  ],
  "defenceOperators": [
   "Kaid",
   "Smoke",
   "Mira",
   "Melusi",
   "Warden"
  ],
  "sites": [
   {
    "id": "aviator-games",
    "name": "Aviator Room / Games Room",
    "floor": "2F",
    "summary": {
     "en": "2F site near Study and the top of Main stairs; the Bar wall is reachable from 90 Hall.",
     "es": "Sitio de 2F junto a Study y lo alto de Main stairs; la pared de Bar se abre desde 90 Hall."
    },
    "attack": {
     "en": "Fake Study, take top of Main stairs, burn the Bar wall from 90 Hall. Gridlock protects the plant.",
     "es": "Finge Study, toma lo alto de Main stairs y abre la pared de Bar desde 90 Hall. Gridlock protege la bomba."
    },
    "defence": {
     "en": "Shield the top of Main stairs, deny Study and hold 90 Hall so the Bar wall stays closed.",
     "es": "Escudo en lo alto de Main stairs, niega Study y aguanta 90 Hall para que la pared de Bar no se abra."
    },
    "mistake": {
     "en": "Committing to Study for real when it was meant as a fake.",
     "es": "Meterse en Study de verdad cuando era un fake."
    },
    "attackOperators": [
     "Hibana",
     "Thatcher",
     "Flores",
     "Gridlock"
    ],
    "defenceOperators": [
     "Smoke",
     "Kaid",
     "Maestro",
     "Melusi"
    ]
   },
   {
    "id": "trophy-statuary",
    "name": "Trophy Room / Statuary Room",
    "floor": "2F",
    "summary": {
     "en": "Other 2F site behind the Statuary triple wall, near Master Bedroom and the Astro side.",
     "es": "El otro sitio de 2F, tras la pared triple de Statuary, cerca de Master Bedroom y Astro."
    },
    "attack": {
     "en": "Take Master and Bathroom first, rappel on the Astro side, then open the triple wall last.",
     "es": "Toma Master y Bathroom primero, rapel por Astro y abre la pared triple al final."
    },
    "defence": {
     "en": "Kaid on the triple wall, a shield in the closet, rotate through the Astro side.",
     "es": "Kaid en la pared triple, escudo en el armario y rotación por Astro."
    },
    "mistake": {
     "en": "Hitting the triple wall before Master is clear.",
     "es": "Abrir la pared triple antes de limpiar Master."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Ying",
     "Nomad"
    ],
    "defenceOperators": [
     "Kaid",
     "Warden",
     "Jäger",
     "Valkyrie"
    ]
   },
   {
    "id": "dining-kitchen",
    "name": "Dining Room / Kitchen",
    "floor": "1F",
    "summary": {
     "en": "1F site near Pantry, with the Bathroom area above.",
     "es": "Sitio de 1F junto a Pantry, con la zona de Bathroom encima."
    },
    "attack": {
     "en": "Clear above first, then breach Pantry under vertical pressure from the Bathroom area.",
     "es": "Limpia arriba primero y abre Pantry con presión vertical desde Bathroom."
    },
    "defence": {
     "en": "Kaid on Pantry, Mira toward China room, two players upstairs to deny vertical play.",
     "es": "Kaid en Pantry, Mira hacia China room y dos jugadores arriba para negar el vertical."
    },
    "mistake": {
     "en": "Breaching Pantry while defenders still hold the floor above.",
     "es": "Abrir Pantry con la defensa aún arriba."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Thatcher",
     "Blitz"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Aruni",
     "Pulse"
    ]
   },
   {
    "id": "art-office",
    "name": "Art Storage / Old Office",
    "floor": "B",
    "summary": {
     "en": "Basement site from the March 2026 rework: reached from the interior Garage, Wine Cellar and Crypt, plus hatches from 1F.",
     "es": "Sitio de sótano del rework de marzo 2026: se llega desde Garage (ahora interior), Wine Cellar y Crypt, y por trampillas desde 1F."
    },
    "attack": {
     "en": "Push Barrel side and Red stairs together and add the Art Hallway hatch for vertical pressure.",
     "es": "Empuja Barrel y Red stairs a la vez y suma la trampilla de Art Hallway para presión vertical."
    },
    "defence": {
     "en": "Hold Garage first, close hatches, layer the basement: Vigil roam, Kaid, Mira, Fenrir, Smoke.",
     "es": "Aguanta Garage primero, cierra trampillas y defiende por capas: Vigil roam, Kaid, Mira, Fenrir, Smoke."
    },
    "mistake": {
     "en": "Using only the Garage lane; the defence stacks on it.",
     "es": "Usar solo el carril de Garage: la defensa se acumula ahí."
    },
    "attackOperators": [
     "Hibana",
     "Thatcher",
     "Sledge",
     "Flores"
    ],
    "defenceOperators": [
     "Vigil",
     "Kaid",
     "Mira",
     "Fenrir",
     "Smoke"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Villa map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/villa/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Villa tactics",
    "url": "https://rainbowreplays.com/maps/villa/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Villa map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/villa",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "kafe-dostoyevsky",
  "name": "Kafe Dostoyevsky",
  "pool": "pro",
  "floors": [
   "1F",
   "2F",
   "3F",
   "Roof"
  ],
  "overview": {
   "en": "Three-floor Russian café. Two sites share Fireplace Hall on 2F and the 3F Cocktail Lounge sits above them, so vertical control decides a lot.",
   "es": "Café ruso de tres plantas. Dos sitios comparten Fireplace Hall en 2F y Cocktail Lounge (3F) está encima: el control vertical decide mucho."
  },
  "attackOperators": [
   "Buck",
   "Ying",
   "Sens",
   "Thatcher",
   "Gridlock"
  ],
  "defenceOperators": [
   "Azami",
   "Valkyrie",
   "Kaid",
   "Smoke",
   "Melusi"
  ],
  "sites": [
   {
    "id": "bar-cocktail",
    "name": "Bar / Cocktail Lounge",
    "floor": "3F",
    "summary": {
     "en": "Top-floor site beside Cigar Lounge and its balcony, with the Skylight above.",
     "es": "Sitio de la última planta junto a Cigar Lounge y su balcón, con el Skylight encima."
    },
    "attack": {
     "en": "Blind the Cocktail windows (Ying, Sens), enter while Gridlock covers the plant; time any Skylight entry with a stairs push.",
     "es": "Ciega las ventanas de Cocktail (Ying, Sens) y entra mientras Gridlock cubre la bomba; sincroniza el Skylight con un empuje por escaleras."
    },
    "defence": {
     "en": "Azami rebuilds cover, Valkyrie drops C4 from below, a defender watches the Skylight.",
     "es": "Azami rehace coberturas, Valkyrie tira C4 desde abajo y alguien vigila el Skylight."
    },
    "mistake": {
     "en": "Entering through the Skylight alone.",
     "es": "Entrar solo por el Skylight."
    },
    "attackOperators": [
     "Ying",
     "Sens",
     "Gridlock",
     "Amaru"
    ],
    "defenceOperators": [
     "Azami",
     "Valkyrie",
     "Mute",
     "Smoke"
    ]
   },
   {
    "id": "reading-fireplace",
    "name": "Reading Room / Fireplace Hall",
    "floor": "2F",
    "summary": {
     "en": "2F site sharing Fireplace Hall with Mining, with Cocktail Lounge above.",
     "es": "Sitio de 2F que comparte Fireplace Hall con Mining, con Cocktail Lounge encima."
    },
    "attack": {
     "en": "Take Cocktail Lounge, play vertical onto the Reading Room door and plant by the bookcase.",
     "es": "Toma Cocktail Lounge, juega vertical sobre la puerta de Reading y planta junto a la estantería."
    },
    "defence": {
     "en": "Own the floor above with Castle and Tachanka or Melusi; Kaid on the walls below; Vigil roams.",
     "es": "Controla la planta de arriba con Castle y Tachanka o Melusi; Kaid en paredes abajo; Vigil hace roam."
    },
    "mistake": {
     "en": "Attacking from the stairs while the floor above is still held.",
     "es": "Atacar desde las escaleras con la planta de arriba aún defendida."
    },
    "attackOperators": [
     "Buck",
     "Ying",
     "Sens",
     "Iana"
    ],
    "defenceOperators": [
     "Castle",
     "Melusi",
     "Kaid",
     "Vigil"
    ]
   },
   {
    "id": "mining-fireplace",
    "name": "Mining Room / Fireplace Hall",
    "floor": "2F",
    "summary": {
     "en": "2F site around Mining Room next to Train Museum.",
     "es": "Sitio de 2F alrededor de Mining Room, junto a Train Museum."
    },
    "attack": {
     "en": "Take Piano and Cigar on 3F, go vertical onto the Train Museum side and pinch up Red stairs.",
     "es": "Toma Piano y Cigar en 3F, baja vertical sobre Train Museum y pincha por Red stairs."
    },
    "defence": {
     "en": "Hold the floor above with Azami and Melusi; Valkyrie cameras; C4 from below.",
     "es": "Aguanta arriba con Azami y Melusi; cámaras de Valkyrie; C4 desde abajo."
    },
    "mistake": {
     "en": "Ignoring Train Museum, which sees the Mining plant.",
     "es": "Ignorar Train Museum, que ve la bomba de Mining."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Kali"
    ],
    "defenceOperators": [
     "Azami",
     "Melusi",
     "Valkyrie"
    ]
   },
   {
    "id": "kitchen",
    "name": "Kitchen Service / Kitchen Cooking",
    "floor": "1F",
    "summary": {
     "en": "1F site at the back near the Bakery, with 2F above.",
     "es": "Sitio de 1F al fondo, junto a Bakery, con 2F encima."
    },
    "attack": {
     "en": "Clear Train Museum and the floor above, open a small hole and tuck the plant behind cover.",
     "es": "Limpia Train Museum y la planta de arriba, abre un agujero pequeño y esconde la bomba tras cobertura."
    },
    "defence": {
     "en": "Stop the Bakery push, Kaid on walls, Smoke anchor, two players upstairs over the Kitchen.",
     "es": "Frena el empuje de Bakery, Kaid en paredes, Smoke anclando y dos jugadores arriba sobre Kitchen."
    },
    "mistake": {
     "en": "Hitting the Bakery side alone, where every angle is expected.",
     "es": "Atacar solo por Bakery, donde la defensa espera en todos los ángulos."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Buck",
     "Nomad"
    ],
    "defenceOperators": [
     "Kaid",
     "Smoke",
     "Aruni",
     "Goyo"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Kafe Dostoyevsky map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/kafe-dostoyevsky/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Kafe tactics",
    "url": "https://rainbowreplays.com/maps/kafe-dostoyevsky/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Kafe Dostoyevsky map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/kafe-dostoyevsky",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "lair",
  "name": "Lair",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Deimos' hideout, reworked in September 2025. Layered top floor (Operations, Mask Room, Server) and lots of vertical play over the 1F sites.",
   "es": "La guarida de Deimos, rehecha en septiembre de 2025. Planta alta por capas (Operations, Mask Room, Server) y mucho vertical sobre los sitios de 1F."
  },
  "attackOperators": [
   "Thermite",
   "Thatcher",
   "Buck",
   "Zofia",
   "Gridlock"
  ],
  "defenceOperators": [
   "Azami",
   "Kaid",
   "Smoke",
   "Warden",
   "Fenrir"
  ],
  "sites": [
   {
    "id": "master-r6",
    "name": "Master Office / R6 Room",
    "floor": "2F",
    "summary": {
     "en": "Top-floor site with Operations and Mask Room nearby; Server wall leads in.",
     "es": "Sitio de arriba con Operations y Mask Room cerca; la pared de Server da acceso."
    },
    "attack": {
     "en": "Skip Operations by taking Server, burn the Server wall and plant in the R6 Room corner.",
     "es": "Sáltate Operations tomando Server, abre su pared y planta en la esquina de R6 Room."
    },
    "defence": {
     "en": "Hold in layers: bleed time in Operations, lock Mask Room walls (Bandit or Mira).",
     "es": "Defiende por capas: gasta tiempo en Operations y bloquea las paredes de Mask Room (Bandit o Mira)."
    },
    "mistake": {
     "en": "Fighting through Operations room by room.",
     "es": "Pelear Operations sala por sala."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Osa",
     "Capitão"
    ],
    "defenceOperators": [
     "Azami",
     "Smoke",
     "Fenrir",
     "Goyo"
    ]
   },
   {
    "id": "bunks-briefing",
    "name": "Bunks / Briefing",
    "floor": "1F",
    "summary": {
     "en": "1F site under R6 Room and Operations.",
     "es": "Sitio de 1F bajo R6 Room y Operations."
    },
    "attack": {
     "en": "Take Operations and R6 Room, open the floor over Bunks, then drop.",
     "es": "Toma Operations y R6 Room, abre el suelo sobre Bunks y baja."
    },
    "defence": {
     "en": "Four upstairs, one below: win the site from the floor above.",
     "es": "Cuatro arriba y uno abajo: gana el sitio desde la planta de arriba."
    },
    "mistake": {
     "en": "Attacking at ground level while the floor above is held.",
     "es": "Atacar desde 1F con la planta de arriba defendida."
    },
    "attackOperators": [
     "Ace",
     "Zofia",
     "Ying",
     "Ram"
    ],
    "defenceOperators": [
     "Kaid",
     "Warden",
     "Clash",
     "Azami"
    ]
   },
   {
    "id": "armory-maintenance",
    "name": "Armory / Weapon Maintenance",
    "floor": "1F",
    "summary": {
     "en": "1F site near the Range and the Armory Hall flank, Operations above.",
     "es": "Sitio de 1F junto a Range y el flanco de Armory Hall, con Operations encima."
    },
    "attack": {
     "en": "Go vertical from Operations, burn the Range side, plant on a hard wall away from the rotate.",
     "es": "Juega vertical desde Operations, abre por Range y planta en pared dura lejos de la rotación."
    },
    "defence": {
     "en": "Three below, two above in Operations shooting down.",
     "es": "Tres abajo y dos en Operations disparando hacia abajo."
    },
    "mistake": {
     "en": "Planting in the open under Operations.",
     "es": "Plantar al descubierto bajo Operations."
    },
    "attackOperators": [
     "Thermite",
     "Sens",
     "Buck",
     "Zofia"
    ],
    "defenceOperators": [
     "Tachanka",
     "Echo",
     "Azami",
     "Denari"
    ]
   },
   {
    "id": "lab",
    "name": "Lab / Lab Support",
    "floor": "B",
    "summary": {
     "en": "Basement site with Armory and Security above and several doors in.",
     "es": "Sitio del sótano con Armory y Security encima y varias puertas."
    },
    "attack": {
     "en": "Take Armory and Security above, then plant by the Filtration door at the back.",
     "es": "Toma Armory y Security arriba y planta junto a la puerta de Filtration, al fondo."
    },
    "defence": {
     "en": "Roam Armory and play vertical from Security, or gate every Lab door with Aruni.",
     "es": "Roam en Armory y vertical desde Security, o cierra todas las puertas de Lab con Aruni."
    },
    "mistake": {
     "en": "Coming down one staircase only.",
     "es": "Bajar por una sola escalera."
    },
    "attackOperators": [
     "Hibana",
     "Buck",
     "Zofia",
     "Lion"
    ],
    "defenceOperators": [
     "Azami",
     "Smoke",
     "Kaid",
     "Aruni"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Lair map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/lair/",
    "kind": "guide"
   },
   {
    "name": "R6 Coaching — Lair guide",
    "url": "https://r6coaching.com/guides/lair.html",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Lair map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/lair",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "nighthaven-labs",
  "name": "Nighthaven Labs",
  "pool": "pro",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Nighthaven's research lab: soft floors, three basement hatches and an IT breach wall on 2F. Squeeze sites from several sides.",
   "es": "Laboratorio de Nighthaven: suelos blandos, tres trampillas al sótano y la pared de IT en 2F. Aprieta los sitios por varios lados."
  },
  "attackOperators": [
   "Thermite",
   "Zofia",
   "Buck",
   "Capitão",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Azami",
   "Warden",
   "Bandit",
   "Mute"
  ],
  "sites": [
   {
    "id": "command-servers",
    "name": "Command Center / Servers",
    "floor": "2F",
    "summary": {
     "en": "Top-floor site with the IT breach wall facing outside, reached via Rafters and Aquarium.",
     "es": "Sitio de arriba con la pared de IT hacia fuera; se llega por Rafters y Aquarium."
    },
    "attack": {
     "en": "Squeeze from Aquarium and the connector, then crack the IT wall once the defence is split.",
     "es": "Aprieta desde Aquarium y el conector y abre IT cuando la defensa esté dividida."
    },
    "defence": {
     "en": "Bandit on the IT breach; layer Rafters and Aquarium (Azami, Warden, Mute, Mozzie).",
     "es": "Bandit en la pared de IT; capas en Rafters y Aquarium (Azami, Warden, Mute, Mozzie)."
    },
    "mistake": {
     "en": "Hitting the IT breach alone; the whole defence waits for it.",
     "es": "Ir solo a la pared de IT: toda la defensa la espera."
    },
    "attackOperators": [
     "Maverick",
     "Thermite",
     "Zofia",
     "Capitão"
    ],
    "defenceOperators": [
     "Bandit",
     "Azami",
     "Warden",
     "Echo"
    ]
   },
   {
    "id": "control-storage",
    "name": "Control Room / Storage",
    "floor": "1F",
    "summary": {
     "en": "1F site with the Storage window, Servers above.",
     "es": "Sitio de 1F con la ventana de Storage y Servers encima."
    },
    "attack": {
     "en": "Win IT and Servers above, play vertical onto Storage, then take the window and plant behind cover.",
     "es": "Gana IT y Servers arriba, juega vertical sobre Storage y luego entra por la ventana y planta tras cobertura."
    },
    "defence": {
     "en": "Hold 2F early like a Servers defence, then drop to a crossfire on Storage and Control.",
     "es": "Aguanta 2F al principio como en Servers y luego baja a un fuego cruzado en Storage y Control."
    },
    "mistake": {
     "en": "Jumping the Storage window before the floor above is clear.",
     "es": "Saltar por la ventana de Storage sin limpiar arriba."
    },
    "attackOperators": [
     "Thermite",
     "Kali",
     "Buck",
     "Gridlock"
    ],
    "defenceOperators": [
     "Warden",
     "Melusi",
     "Smoke",
     "Kaid"
    ]
   },
   {
    "id": "kitchen-cafeteria",
    "name": "Kitchen / Cafeteria",
    "floor": "1F",
    "summary": {
     "en": "1F site by the Lobby stairs, Freezer hatch overhead, Kitchen window outside.",
     "es": "Sitio de 1F junto a Lobby stairs, con la trampilla de Freezer encima y la ventana de Kitchen al exterior."
    },
    "attack": {
     "en": "Take Lobby stairs, go vertical onto Cafeteria, burn the Lobby wall and pinch from the Kitchen window.",
     "es": "Toma Lobby stairs, juega vertical sobre Cafeteria, abre la pared de Lobby y pincha por la ventana de Kitchen."
    },
    "defence": {
     "en": "Anchor in a Cafeteria corner with knee-height holes, shield Lobby stairs; Wamai can seal the Freezer hatch.",
     "es": "Ancla en una esquina de Cafeteria con agujeros a la rodilla, escudo en Lobby stairs; Wamai puede sellar Freezer."
    },
    "mistake": {
     "en": "Coming through the Kitchen window alone.",
     "es": "Entrar solo por la ventana de Kitchen."
    },
    "attackOperators": [
     "Thermite",
     "Kali",
     "Sledge",
     "Zofia"
    ],
    "defenceOperators": [
     "Maestro",
     "Mute",
     "Wamai"
    ]
   },
   {
    "id": "tank-assembly",
    "name": "Tank / Assembly",
    "floor": "B",
    "summary": {
     "en": "Basement site; Tank has an outside wall and three hatches from above.",
     "es": "Sitio del sótano; Tank tiene una pared al exterior y tres trampillas desde arriba."
    },
    "attack": {
     "en": "Open Tank from above, drop the hatch drones show unwatched (or two at once), plant in a corner you can see.",
     "es": "Abre Tank desde arriba, baja por la trampilla que los drones muestren libre (o dos a la vez) y planta en una esquina que veas."
    },
    "defence": {
     "en": "Close the three outside walls, protect all three hatches, keep a nitro for each plant spot.",
     "es": "Cierra las tres paredes exteriores, protege las tres trampillas y guarda una nitro por cada punto de bomba."
    },
    "mistake": {
     "en": "Dropping a hatch the defence already covers.",
     "es": "Bajar por una trampilla que la defensa ya cubre."
    },
    "attackOperators": [
     "Buck",
     "Nomad",
     "Capitão",
     "Grim"
    ],
    "defenceOperators": [
     "Kaid",
     "Tubarão",
     "Warden",
     "Lesion"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Nighthaven Labs map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/nighthaven-labs/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Nighthaven Labs tactics",
    "url": "https://rainbowreplays.com/maps/nighthaven-labs/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Nighthaven Labs map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/nighthaven-labs",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "fortress",
  "name": "Fortress",
  "pool": "pro",
  "floors": [
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Moroccan kasbah, reworked in December 2025 (Y10S4): fewer hallways, new sites, and the central courtyard now counts as outside. Forget the old Kitchen and Briefing sites.",
   "es": "Kasbah marroquí rehecha en diciembre de 2025 (Y10S4): menos pasillos, sitios nuevos y el patio central ahora cuenta como exterior. Olvida los antiguos Kitchen y Briefing."
  },
  "attackOperators": [
   "Thermite",
   "Thatcher",
   "Flores",
   "Osa",
   "Capitão"
  ],
  "defenceOperators": [
   "Smoke",
   "Azami",
   "Fenrir",
   "Kaid",
   "Wamai"
  ],
  "sites": [
   {
    "id": "commander-bathroom",
    "name": "Commander's Office / Bathroom",
    "floor": "2F",
    "summary": {
     "en": "2F site at one end, reached via the Old Tower side.",
     "es": "Sitio de 2F en un extremo, por el lado de Old Tower."
    },
    "attack": {
     "en": "Clear Old Tower, push the Briefing side and plant in the Bathroom, where angles are fewest.",
     "es": "Limpia Old Tower, empuja por Briefing y planta en Bathroom, donde hay menos ángulos."
    },
    "defence": {
     "en": "Extend into the towers early, then fold back before attackers reach the walls. Aruni gates, Fenrir mines.",
     "es": "Sal a las torres al principio y repliega antes de que lleguen a las paredes. Aruni en puertas, minas de Fenrir."
    },
    "mistake": {
     "en": "Rushing Commander's before the towers are clear.",
     "es": "Ir a Commander's antes de limpiar las torres."
    },
    "attackOperators": [
     "Flores",
     "Thatcher",
     "Thermite",
     "Osa"
    ],
    "defenceOperators": [
     "Aruni",
     "Fenrir",
     "Bandit",
     "Castle"
    ]
   },
   {
    "id": "dormitory-games",
    "name": "Dormitory / Games Room",
    "floor": "2F",
    "summary": {
     "en": "Other 2F site near Vending and Briefing.",
     "es": "El otro sitio de 2F, junto a Vending y Briefing."
    },
    "attack": {
     "en": "Pinch Old Tower, burn into Dormitory and plant deep in Games Room.",
     "es": "Pincha Old Tower, abre hacia Dormitory y planta al fondo de Games Room."
    },
    "defence": {
     "en": "Hold Vending, bunker in Briefing; Kaid on walls, Azami cover, Wamai catches utility.",
     "es": "Aguanta Vending y atrinchérate en Briefing; Kaid en paredes, coberturas de Azami y Wamai para la utilidad."
    },
    "mistake": {
     "en": "Planting at the front of Dormitory, seconds from Vending.",
     "es": "Plantar al principio de Dormitory, a segundos de Vending."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Zofia",
     "Flores"
    ],
    "defenceOperators": [
     "Kaid",
     "Azami",
     "Wamai"
    ]
   },
   {
    "id": "hammam-sitting",
    "name": "Hammam / Sitting Room",
    "floor": "1F",
    "summary": {
     "en": "1F site around the Hammam, beside Showers and Gun Room.",
     "es": "Sitio de 1F alrededor del Hammam, junto a Showers y Gun Room."
    },
    "attack": {
     "en": "Burn the Showers side, open the Sitting Room wall, plant behind a smoke; Capitão denies the defuser.",
     "es": "Abre por Showers, abre la pared de Sitting Room y planta tras un humo; Capitão niega el desactivador."
    },
    "defence": {
     "en": "Keep the Sitting Room wall shut and own Gun Room; Tubarão, Warden, Frost mats; a roamer outside.",
     "es": "Mantén cerrada la pared de Sitting Room y controla Gun Room; Tubarão, Warden, felpudos de Frost y un roamer fuera."
    },
    "mistake": {
     "en": "Opening the Sitting Room wall before Gun Room is contested.",
     "es": "Abrir Sitting Room antes de disputar Gun Room."
    },
    "attackOperators": [
     "Glaz",
     "Capitão",
     "Nomad"
    ],
    "defenceOperators": [
     "Tubarão",
     "Warden",
     "Frost"
    ]
   },
   {
    "id": "waiting-cafeteria",
    "name": "Waiting Room / Cafeteria",
    "floor": "1F",
    "summary": {
     "en": "Reworked 1F site that replaced the old Kitchen, by the oven area and Infirmary, with hatches overhead.",
     "es": "Sitio de 1F rehecho que sustituye al antiguo Kitchen, junto al horno y Infirmary, con trampillas encima."
    },
    "attack": {
     "en": "Take outside first, burn the oven side and plant deep in Cafeteria; clear upstairs before using hatches.",
     "es": "Toma el exterior, abre por el horno y planta al fondo de Cafeteria; limpia arriba antes de usar trampillas."
    },
    "defence": {
     "en": "Hold behind the dining walls with Kaid, Wamai on the hatches, or contest Infirmary and fall back.",
     "es": "Aguanta tras las paredes del comedor con Kaid y Wamai en trampillas, o disputa Infirmary y repliega."
    },
    "mistake": {
     "en": "Dropping the hatches before the floor above is clear.",
     "es": "Bajar por las trampillas sin limpiar la planta de arriba."
    },
    "attackOperators": [
     "Hibana",
     "Thatcher",
     "Sledge",
     "Lion"
    ],
    "defenceOperators": [
     "Kaid",
     "Wamai",
     "Fenrir",
     "Smoke"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Fortress map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/fortress/",
    "kind": "guide"
   },
   {
    "name": "R6 Coaching — Fortress guide",
    "url": "https://r6coaching.com/guides/fortress.html",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Fortress map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/fortress",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "coastline",
  "name": "Coastline",
  "pool": "seasonal",
  "floors": [
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Ibiza club, reworked in March 2026. No basement: two 1F sites under Hookah and two 2F sites. Seasonal ranked pick (not in the pro pool).",
   "es": "Club de Ibiza rehecho en marzo de 2026. Sin sótano: dos sitios en 1F bajo Hookah y dos en 2F. Mapa de ranked de temporada (no está en el pool pro)."
  },
  "attackOperators": [
   "Sledge",
   "Thermite",
   "Thatcher",
   "Osa",
   "Lion"
  ],
  "defenceOperators": [
   "Smoke",
   "Kaid",
   "Azami",
   "Castle",
   "Valkyrie"
  ],
  "sites": [
   {
    "id": "blue-sunrise",
    "name": "Blue Bar / Sunrise Bar",
    "floor": "1F",
    "summary": {
     "en": "Two 1F bars side by side with Hookah above.",
     "es": "Dos bares de 1F juntos con Hookah encima."
    },
    "attack": {
     "en": "Win Hookah, open the floor over the bars with Sledge, then plant behind Montagne.",
     "es": "Gana Hookah, abre el suelo sobre los bares con Sledge y planta tras Montagne."
    },
    "defence": {
     "en": "Anchor Sunrise with Smoke, treat Blue Bar as a retake; cameras tell the anchor which side is coming.",
     "es": "Ancla Sunrise con Smoke y trata Blue Bar como retake; las cámaras dicen por dónde viene el ataque."
    },
    "mistake": {
     "en": "Walking into the bars while defenders upstairs can shoot down.",
     "es": "Entrar en los bares con la defensa aún arriba."
    },
    "attackOperators": [
     "Sledge",
     "Montagne",
     "Thermite",
     "Zero"
    ],
    "defenceOperators": [
     "Smoke",
     "Kaid",
     "Castle",
     "Valkyrie"
    ]
   },
   {
    "id": "kitchen-service",
    "name": "Kitchen / Service Entrance",
    "floor": "1F",
    "summary": {
     "en": "1F site on the service side, by the Kitchen door and window.",
     "es": "Sitio de 1F en la zona de servicio, junto a la puerta y ventana de Kitchen."
    },
    "attack": {
     "en": "Clear the floor above, then hit door and window at the same time.",
     "es": "Limpia arriba y entra por puerta y ventana a la vez."
    },
    "defence": {
     "en": "Own the floor above, Goyo on the plant, Aruni gates, Vigil roams outside.",
     "es": "Controla arriba, Goyo en la bomba, puertas de Aruni y Vigil fuera."
    },
    "mistake": {
     "en": "Entering through the Kitchen window alone.",
     "es": "Entrar solo por la ventana de Kitchen."
    },
    "attackOperators": [
     "Sledge",
     "Thermite"
    ],
    "defenceOperators": [
     "Goyo",
     "Aruni",
     "Lesion",
     "Vigil"
    ]
   },
   {
    "id": "penthouse-theater",
    "name": "Penthouse / Theater",
    "floor": "2F",
    "summary": {
     "en": "2F site at one end, reached via VIP Lounge and the windows.",
     "es": "Sitio de 2F en un extremo, por VIP Lounge y las ventanas."
    },
    "attack": {
     "en": "Burn into VIP, play vertical onto Theater, plant on the bed side you can see.",
     "es": "Entra en VIP, juega vertical sobre Theater y planta en el lado de la cama que veas."
    },
    "defence": {
     "en": "Crossfire on the hallway, Castle and Kaid on walls, Melusi slows, Pulse finds attackers.",
     "es": "Fuego cruzado en el pasillo, Castle y Kaid en paredes, Melusi frena y Pulse localiza."
    },
    "mistake": {
     "en": "Pushing the hallway without clearing VIP.",
     "es": "Ir por el pasillo sin limpiar VIP."
    },
    "attackOperators": [
     "Blackbeard",
     "Thermite",
     "Thatcher",
     "Buck"
    ],
    "defenceOperators": [
     "Castle",
     "Kaid",
     "Melusi",
     "Pulse"
    ]
   },
   {
    "id": "hookah-billiards",
    "name": "Hookah Lounge / Billiards Room",
    "floor": "2F",
    "summary": {
     "en": "Central 2F site next to VIP and Aquarium, with outside windows.",
     "es": "Sitio central de 2F junto a VIP y Aquarium, con ventanas al exterior."
    },
    "attack": {
     "en": "Take Aquarium behind Osa, then fake one room and hit the other.",
     "es": "Toma Aquarium tras Osa y finge una sala para atacar la otra."
    },
    "defence": {
     "en": "Mute drones in VIP, Azami rebuilds Billiards cover, a defender denies Aquarium.",
     "es": "Mute contra drones en VIP, Azami rehace coberturas en Billiards y alguien niega Aquarium."
    },
    "mistake": {
     "en": "Committing everything to one window entry.",
     "es": "Meterlo todo en una sola entrada por ventana."
    },
    "attackOperators": [
     "Osa",
     "Lion",
     "Ace"
    ],
    "defenceOperators": [
     "Mute",
     "Azami",
     "Kaid",
     "Jäger"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Coastline map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/coastline/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Coastline tactics",
    "url": "https://rainbowreplays.com/maps/coastline/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Coastline map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/coastline",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "oregon",
  "name": "Oregon",
  "pool": "seasonal",
  "floors": [
   "B",
   "1F",
   "2F",
   "3F",
   "Roof"
  ],
  "overview": {
   "en": "Survivalist compound reworked in March 2026, back in ranked since the October 2026 rotation. The Big and Small Towers overlook the map; whoever owns the floor above a site can usually open it.",
   "es": "Complejo survivalista rehecho en marzo de 2026, de vuelta en ranked desde la rotación de octubre de 2026. Las torres (Big y Small Tower) dominan el mapa; quien controla la planta de encima de un sitio suele poder abrirlo."
  },
  "attackOperators": [
   "Thermite",
   "Thatcher",
   "Buck",
   "Kali",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Castle",
   "Mira",
   "Smoke",
   "Valkyrie"
  ],
  "sites": [
   {
    "id": "dorms",
    "name": "Main Dorms / Kids' Dorms",
    "floor": "2F",
    "summary": {
     "en": "2F site with the Attic above, Master Bedroom and Trophy Room nearby, and a big window outside.",
     "es": "Sitio de 2F con Attic encima, Master Bedroom y Trophy Room cerca y una ventana grande al exterior."
    },
    "attack": {
     "en": "Split the push: burn Master Bedroom, cut through the Attic with Maverick and take Main and Trophy together. Gridlock protects the plant.",
     "es": "Divide el empuje: abre Master Bedroom, corta por Attic con Maverick y toma Main y Trophy a la vez. Gridlock protege la bomba."
    },
    "defence": {
     "en": "Camera in the Attic, foot-height holes on the Big Window, contest the Attic (the attack's best vertical route). Vigil roams.",
     "es": "Cámara en Attic, agujeros a la altura del pie hacia la ventana grande y disputa Attic (la mejor ruta vertical del ataque). Vigil hace roam."
    },
    "mistake": {
     "en": "Entering through the Big Window alone; the foot holes are made for it.",
     "es": "Entrar solo por la ventana grande: los agujeros a los pies están hechos para eso."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Maverick",
     "Buck",
     "Gridlock"
    ],
    "defenceOperators": [
     "Kaid",
     "Azami",
     "Thorn",
     "Valkyrie",
     "Vigil"
    ]
   },
   {
    "id": "kitchen-dining",
    "name": "Kitchen / Dining Hall",
    "floor": "1F",
    "summary": {
     "en": "1F site sharing the Kitchen with Meeting Hall, near Showers and the Small Tower.",
     "es": "Sitio de 1F que comparte Kitchen con Meeting Hall, junto a Showers y Small Tower."
    },
    "attack": {
     "en": "Take Garage into the Meeting area, burn the Meeting wall and plant in Kitchen; skip the Small Tower only if someone watches it.",
     "es": "Entra por Garage a la zona de Meeting, abre la pared de Meeting y planta en Kitchen; sáltate Small Tower solo si alguien la vigila."
    },
    "defence": {
     "en": "Fight from Small Tower early, hold Showers for a crossfire and shoot the hard breacher from above.",
     "es": "Pelea desde Small Tower al principio, aguanta Showers para el fuego cruzado y dispara al que abre la pared desde arriba."
    },
    "mistake": {
     "en": "Breaching while Small Tower and Showers can still see the breacher.",
     "es": "Abrir la pared mientras Small Tower y Showers aún ven al que la abre."
    },
    "attackOperators": [
     "Thermite",
     "Kali",
     "Ash",
     "Buck"
    ],
    "defenceOperators": [
     "Kaid",
     "Castle",
     "Clash",
     "Fenrir",
     "Pulse"
    ]
   },
   {
    "id": "meeting-kitchen",
    "name": "Meeting Hall / Kitchen",
    "floor": "1F",
    "summary": {
     "en": "1F site with the Meeting hatch above, the Stage area and Kitchen beside it.",
     "es": "Sitio de 1F con la trampilla de Meeting encima, Stage y Kitchen al lado."
    },
    "attack": {
     "en": "Come over Meeting Hall from the Big Tower: open the Attic, own the hatch, burn the Stage wall and plant behind the bench.",
     "es": "Llega por encima de Meeting Hall desde Big Tower: abre Attic, controla la trampilla, abre la pared de Stage y planta detrás del banco."
    },
    "defence": {
     "en": "Shut Stage and the Split side, keep two players upstairs on the Meeting hatch. Caveira roams.",
     "es": "Cierra Stage y el lado Split y deja dos jugadores arriba en la trampilla de Meeting. Caveira hace roam."
    },
    "mistake": {
     "en": "Pushing Stage at ground level while defenders hold the Meeting hatch.",
     "es": "Atacar Stage desde 1F con la trampilla de Meeting defendida."
    },
    "attackOperators": [
     "Thermite",
     "Kali",
     "Ace",
     "Thatcher",
     "Gridlock"
    ],
    "defenceOperators": [
     "Bandit",
     "Kaid",
     "Castle",
     "Kapkan",
     "Caveira"
    ]
   },
   {
    "id": "laundry-supply",
    "name": "Laundry Room / Supply Room",
    "floor": "B",
    "summary": {
     "en": "Basement site reached by the Laundry Stairs and the Bunker; one of Oregon's most played sites.",
     "es": "Sitio del sótano, por Laundry Stairs y Bunker; de los más jugados de Oregon."
    },
    "attack": {
     "en": "Squeeze from the Tower side and the Bunker at once. Buck opens the 1F soft floors above Laundry.",
     "es": "Aprieta a la vez desde Tower y Bunker. Buck abre los suelos blandos de 1F sobre Laundry."
    },
    "defence": {
     "en": "Bandit on the walls and a Mira between Laundry and Supply Room to see pushes; Wamai catches utility, Ela roams.",
     "es": "Bandit en las paredes y una Mira entre Laundry y Supply Room para ver los empujes; Wamai atrapa utilidad y Ela hace roam."
    },
    "mistake": {
     "en": "Committing everyone through the Bunker.",
     "es": "Meter a todo el equipo por Bunker."
    },
    "attackOperators": [
     "Hibana",
     "Flores",
     "Twitch",
     "Blitz",
     "Nomad"
    ],
    "defenceOperators": [
     "Bandit",
     "Mira",
     "Wamai",
     "Ela"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Oregon map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/oregon/",
    "kind": "guide"
   },
   {
    "name": "R6 Coaching — Oregon guide",
    "url": "https://r6coaching.com/guides/oregon.html",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Oregon map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/oregon",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "consulate",
  "name": "Consulate",
  "pool": "seasonal",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "French consulate in Abidjan, reworked in September 2025; Y11S3.1 added a Manager's Office and Break Room on 2F. Long and layered, with a split Tellers / Servers site on two floors.",
   "es": "Consulado francés en Abiyán, rehecho en septiembre de 2025; Y11S3.1 añadió Manager's Office y Break Room en 2F. Largo y por capas, con un sitio partido (Tellers / Servers) en dos plantas."
  },
  "attackOperators": [
   "Thatcher",
   "Buck",
   "Nomad",
   "Thermite",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Goyo",
   "Aruni",
   "Valkyrie",
   "Warden"
  ],
  "sites": [
   {
    "id": "consul-meeting",
    "name": "Consul Office / Meeting Room",
    "floor": "2F",
    "summary": {
     "en": "2F site near Administration, with the Consul Office west window outside and the new Manager's Office and Break Room nearby.",
     "es": "Sitio de 2F junto a Administration, con la ventana oeste de Consul Office al exterior y los nuevos Manager's Office y Break Room cerca."
    },
    "attack": {
     "en": "Take Administration, play vertical from below, clear vending, and send one player through the west window to split the anchors.",
     "es": "Toma Administration, juega vertical desde abajo, limpia la zona de vending y manda a uno por la ventana oeste para dividir a los anclas."
    },
    "defence": {
     "en": "Power spot in Meeting with a shield near vending, Goyo on the approach, Bandit or Kaid on walls, Warden vs flashes.",
     "es": "Posición fuerte en Meeting con escudo junto a vending, Goyo en el acceso, Bandit o Kaid en paredes y Warden contra flashes."
    },
    "mistake": {
     "en": "Fighting through one door and never using the window.",
     "es": "Entrar por una sola puerta y no usar nunca la ventana."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Flores",
     "Nomad"
    ],
    "defenceOperators": [
     "Goyo",
     "Bandit",
     "Kaid",
     "Warden",
     "Jäger"
    ]
   },
   {
    "id": "piano-exposition",
    "name": "Piano Room / Exposition Room",
    "floor": "1F",
    "summary": {
     "en": "1F site under the 2F Meeting area, beside the Lounge wall.",
     "es": "Sitio de 1F bajo Meeting (2F), junto a la pared de Lounge."
    },
    "attack": {
     "en": "Clear 2F above first, then open the Lounge wall and plant against it.",
     "es": "Limpia 2F primero y luego abre la pared de Lounge y planta pegado a ella."
    },
    "defence": {
     "en": "Kaid and Mira on the Lounge wall, two defenders upstairs for vertical play, Castle and cameras on approaches.",
     "es": "Kaid y Mira en la pared de Lounge, dos defensores arriba para jugar vertical, Castle y cámaras en los accesos."
    },
    "mistake": {
     "en": "Planting in Piano while defenders above still have vertical angles.",
     "es": "Plantar en Piano con la defensa de arriba aún con ángulos verticales."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Kali",
     "Gridlock"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Castle",
     "Valkyrie"
    ]
   },
   {
    "id": "tellers-servers",
    "name": "Tellers / Servers",
    "floor": "1F/B",
    "summary": {
     "en": "Split site: Tellers on 1F, Servers in the basement right below. Each room can be defended from the other.",
     "es": "Sitio partido: Tellers en 1F y Servers en el sótano justo debajo. Cada sala se puede defender desde la otra."
    },
    "attack": {
     "en": "Push the Garage to the basement and plant under the Visa hatch while teammates above keep Tellers busy.",
     "es": "Entra por Garage al sótano y planta bajo la trampilla de Visa mientras otros mantienen ocupado Tellers arriba."
    },
    "defence": {
     "en": "Bunker in Servers and deny Tellers from below with C4 and vertical angles (or the reverse); Pulse finds attackers above.",
     "es": "Atrinchérate en Servers y niega Tellers desde abajo con C4 y ángulos verticales (o al revés); Pulse localiza a los de arriba."
    },
    "mistake": {
     "en": "Attacking only one floor and leaving the other to shoot through.",
     "es": "Atacar solo una planta y dejar que la otra dispare a través del suelo."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Zero",
     "Buck"
    ],
    "defenceOperators": [
     "Pulse",
     "Valkyrie",
     "Mute",
     "Warden"
    ]
   },
   {
    "id": "garage-cafeteria",
    "name": "Garage / Cafeteria",
    "floor": "B",
    "summary": {
     "en": "Basement site behind the Garage breach wall, with Cafeteria beside it.",
     "es": "Sitio del sótano tras la pared de Garage, con Cafeteria al lado."
    },
    "attack": {
     "en": "Thermite burns the Garage wall while Sens cuts off Cafeteria and Dokkaebi blinds cameras; Flores clears deployables inside.",
     "es": "Thermite abre la pared de Garage mientras Sens corta Cafeteria y Dokkaebi ciega las cámaras; Flores limpia los dispositivos de dentro."
    },
    "defence": {
     "en": "Anchor at the Garage pillar, Kaid and Mira on the wall, a defender upstairs over Piano. Aruni gates, Azami rebuilds cover.",
     "es": "Ancla en el pilar de Garage, Kaid y Mira en la pared y un defensor arriba sobre Piano. Puertas de Aruni y coberturas de Azami."
    },
    "mistake": {
     "en": "Burning the wall without denying the Cafeteria side.",
     "es": "Abrir la pared sin negar el lado de Cafeteria."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Sens",
     "Dokkaebi",
     "Flores"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Aruni",
     "Azami"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Consulate map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/consulate/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Consulate tactics",
    "url": "https://rainbowreplays.com/maps/consulate/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Consulate map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/consulate",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "kanal",
  "name": "Kanal",
  "pool": "seasonal",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Hamburg canal buildings joined by bridges, reworked in June 2026 and back in ranked since October 2026. Taking the Skybridge can cut the defence in two.",
   "es": "Edificios junto a un canal de Hamburgo unidos por puentes, rehecho en junio de 2026 y de vuelta en ranked desde octubre de 2026. Tomar el Skybridge puede partir la defensa en dos."
  },
  "attackOperators": [
   "Thatcher",
   "Buck",
   "Ying",
   "Iana",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Mira",
   "Melusi",
   "Mute",
   "Smoke"
  ],
  "sites": [
   {
    "id": "server-radar",
    "name": "Server Room / Radar Room",
    "floor": "2F",
    "summary": {
     "en": "2F site behind the main wall, near the Skybridge and the 90 windows.",
     "es": "Sitio de 2F tras la pared principal, junto a Skybridge y las ventanas 90."
    },
    "attack": {
     "en": "Take a stairwell first, then Thatcher + Thermite on the main wall, hop the 90 windows; Ying flashes, Zofia clears inside.",
     "es": "Toma antes una escalera, luego Thatcher + Thermite en la pared principal y entra por las ventanas 90; Ying flashea y Zofia limpia dentro."
    },
    "defence": {
     "en": "Kaid and Mira on the main wall, hold the Skybridge, Wamai protects anchors, Smoke for the plant, Melusi on stairs.",
     "es": "Kaid y Mira en la pared principal, aguanta Skybridge, Wamai protege a los anclas, Smoke para la bomba y Melusi en escaleras."
    },
    "mistake": {
     "en": "Burning the main wall before taking a stairwell.",
     "es": "Abrir la pared principal antes de tomar una escalera."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Ying",
     "Zofia"
    ],
    "defenceOperators": [
     "Kaid",
     "Mira",
     "Wamai",
     "Smoke",
     "Melusi"
    ]
   },
   {
    "id": "security-map",
    "name": "Security Room / Map Room",
    "floor": "1F",
    "summary": {
     "en": "1F site near the Kitchen and Radio Room, 2F above.",
     "es": "Sitio de 1F junto a Kitchen y Radio Room, con 2F encima."
    },
    "attack": {
     "en": "Take the floor above, drop the hatches and plant off the Kitchen side; Iana scouts before the drop.",
     "es": "Toma la planta de arriba, baja por las trampillas y planta por el lado de Kitchen; Iana explora antes de bajar."
    },
    "defence": {
     "en": "Hold the top floor early, then fold back to site (Maestro, Mute, Melusi, Pulse); Bandit on walls.",
     "es": "Aguanta arriba al principio y luego repliega al sitio (Maestro, Mute, Melusi, Pulse); Bandit en paredes."
    },
    "mistake": {
     "en": "Dropping a hatch before the floor above is clear.",
     "es": "Bajar por una trampilla sin limpiar arriba."
    },
    "attackOperators": [
     "Ace",
     "Thatcher",
     "Buck",
     "Iana"
    ],
    "defenceOperators": [
     "Maestro",
     "Mute",
     "Melusi",
     "Pulse",
     "Bandit"
    ]
   },
   {
    "id": "coastguard-lounge",
    "name": "Coast Guard Meeting / Lounge",
    "floor": "1F",
    "summary": {
     "en": "1F site on the Coast Guard side, Printer area nearby, long angles across Lounge.",
     "es": "Sitio de 1F en el lado de Coast Guard, con Printer cerca y ángulos largos en Lounge."
    },
    "attack": {
     "en": "Take Radio Room from below or beside, open the back wall and plant where you can see the defuser.",
     "es": "Toma Radio Room desde abajo o de lado, abre la pared trasera y planta donde veas el desactivador."
    },
    "defence": {
     "en": "Foot-height holes near Printer, hold Lounge's long angles, one defender below for vertical. Aruni and Castle on doors.",
     "es": "Agujeros a los pies junto a Printer, aguanta los ángulos largos de Lounge y uno abajo para vertical. Aruni y Castle en puertas."
    },
    "mistake": {
     "en": "Crossing Lounge without smoke.",
     "es": "Cruzar Lounge sin humo."
    },
    "attackOperators": [
     "Buck",
     "Ace",
     "Kali",
     "Nomad"
    ],
    "defenceOperators": [
     "Aruni",
     "Castle"
    ]
   },
   {
    "id": "supply-kayaks",
    "name": "Supply Room / Kayaks",
    "floor": "B",
    "summary": {
     "en": "Basement site with two hatches above, Pipes nearby, Coast Guard overhead.",
     "es": "Sitio del sótano con dos trampillas encima, Pipes cerca y Coast Guard arriba."
    },
    "attack": {
     "en": "Take 1F, Hibana both hatches and split through Trench and Yellow stairs; Capitão denies the defuser.",
     "es": "Toma 1F, Hibana en las dos trampillas y divide por Trench y Yellow stairs; Capitão niega el desactivador."
    },
    "defence": {
     "en": "Seal Pipes, Mute and Jäger on both hatches, camera over Coast Guard, Frost mats under the drops.",
     "es": "Sella Pipes, Mute y Jäger en las dos trampillas, cámara sobre Coast Guard y felpudos de Frost bajo las bajadas."
    },
    "mistake": {
     "en": "Opening only one hatch.",
     "es": "Abrir solo una trampilla."
    },
    "attackOperators": [
     "Hibana",
     "Buck",
     "Zofia",
     "Capitão"
    ],
    "defenceOperators": [
     "Mute",
     "Jäger",
     "Valkyrie",
     "Frost"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Kanal map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/kanal/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Kanal tactics",
    "url": "https://rainbowreplays.com/maps/kanal/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Kanal map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/kanal",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "outback",
  "name": "Outback",
  "pool": "seasonal",
  "floors": [
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Australian roadhouse reworked again in June 2026, back in ranked since October 2026. Two sites upstairs and two below, so the fight is for 2F. Ignore old plans naming Nature, Bushranger, Compressor or Gear Store sites.",
   "es": "Área de servicio australiana rehecha otra vez en junio de 2026, en ranked desde octubre de 2026. Dos sitios arriba y dos abajo: la pelea es por 2F. Ignora planes antiguos con los sitios Nature, Bushranger, Compressor o Gear Store."
  },
  "attackOperators": [
   "Thermite",
   "Buck",
   "Maverick",
   "Nomad",
   "Gridlock"
  ],
  "defenceOperators": [
   "Mute",
   "Kaid",
   "Valkyrie",
   "Pulse",
   "Castle"
  ],
  "sites": [
   {
    "id": "party-office",
    "name": "Party Room / Office",
    "floor": "2F",
    "summary": {
     "en": "2F site near Garage Lounge and the Mechanical Bull.",
     "es": "Sitio de 2F junto a Garage Lounge y el Mechanical Bull."
    },
    "attack": {
     "en": "Burn the supply side, flash Garage Lounge with Ying, lurk Shark stairs with Nøkk; Buck opens from below.",
     "es": "Abre por el lado de supply, flashea Garage Lounge con Ying y haz lurk por Shark stairs con Nøkk; Buck abre desde abajo."
    },
    "defence": {
     "en": "Lock the Garage side with heavy reinforcement, soft peeks on the Bull area (Mute, Valkyrie, Kaid, Frost, Vigil).",
     "es": "Bloquea el lado de Garage con muchos refuerzos y deja asomadas blandas hacia el Bull (Mute, Valkyrie, Kaid, Frost, Vigil)."
    },
    "mistake": {
     "en": "Pushing Garage Lounge alone.",
     "es": "Atacar Garage Lounge solo."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Ying",
     "Nøkk",
     "Buck"
    ],
    "defenceOperators": [
     "Mute",
     "Valkyrie",
     "Kaid",
     "Frost",
     "Vigil"
    ]
   },
   {
    "id": "laundry-piano",
    "name": "Laundry / Piano Room",
    "floor": "2F",
    "summary": {
     "en": "Other 2F site, reached by the Yellow stairs from Laundry, mid-2F beside it.",
     "es": "El otro sitio de 2F, por Yellow stairs desde Laundry, con el centro de 2F al lado."
    },
    "attack": {
     "en": "Burn the Dorms side and cut the picnic-area rotation with Gridlock's Trax.",
     "es": "Abre por Dorms y corta la rotación por el picnic con las Trax de Gridlock."
    },
    "defence": {
     "en": "Trap the Yellow stairs, rotate through mid-2F (Tubarão, Thorn, Fenrir, Aruni), Vigil roams.",
     "es": "Pon trampas en Yellow stairs y rota por el centro de 2F (Tubarão, Thorn, Fenrir, Aruni); Vigil hace roam."
    },
    "mistake": {
     "en": "Walking up the Yellow stairs into the traps.",
     "es": "Subir por Yellow stairs directo a las trampas."
    },
    "attackOperators": [
     "Thermite",
     "Kali",
     "Ash",
     "Blitz",
     "Gridlock"
    ],
    "defenceOperators": [
     "Tubarão",
     "Thorn",
     "Fenrir",
     "Aruni",
     "Vigil"
    ]
   },
   {
    "id": "bedrooms",
    "name": "Green Bedroom / Red Bedroom",
    "floor": "1F",
    "summary": {
     "en": "1F motel-side site under the 2F Dorms.",
     "es": "Sitio de 1F en el motel, bajo Dorms (2F)."
    },
    "attack": {
     "en": "Win upstairs, go vertical onto the bedrooms, then burn the wall; Iana scouts, Nomad holds the flank.",
     "es": "Gana arriba, juega vertical sobre los dormitorios y luego abre la pared; Iana explora y Nomad cubre el flanco."
    },
    "defence": {
     "en": "Turtle above: Castle panels, Pulse through the floor, Bandit on walls, Smoke and Melusi.",
     "es": "Defiende desde arriba: paneles de Castle, Pulse a través del suelo, Bandit en paredes, Smoke y Melusi."
    },
    "mistake": {
     "en": "Burning the bedroom wall while defenders upstairs still have angles.",
     "es": "Abrir la pared del dormitorio con defensores aún arriba."
    },
    "attackOperators": [
     "Thermite",
     "Buck",
     "Sledge",
     "Iana",
     "Nomad"
    ],
    "defenceOperators": [
     "Castle",
     "Pulse",
     "Bandit",
     "Smoke",
     "Melusi"
    ]
   },
   {
    "id": "mechanic-kitchen",
    "name": "Mechanic Shop / Kitchen",
    "floor": "1F",
    "summary": {
     "en": "1F site from the High Calibre rework, with the Office above.",
     "es": "Sitio de 1F del rework de High Calibre, con Office encima."
    },
    "attack": {
     "en": "Take the Office above first, play vertical, then breach and plant where you see the defuser; Capitão denies the retake.",
     "es": "Toma Office primero, juega vertical y luego abre y planta donde veas el desactivador; Capitão niega el retake."
    },
    "defence": {
     "en": "Two hold the Office floor above, three anchor below; nitro cells from above stop the plant.",
     "es": "Dos aguantan Office arriba y tres anclan abajo; las nitros desde arriba frenan la bomba."
    },
    "mistake": {
     "en": "Planting below while the Office is still held.",
     "es": "Plantar abajo con Office aún defendida."
    },
    "attackOperators": [
     "Buck",
     "Thermite",
     "Capitão"
    ],
    "defenceOperators": [
     "Pulse",
     "Noor",
     "Kaid",
     "Jäger",
     "Goyo"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Outback map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/outback/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Outback tactics",
    "url": "https://rainbowreplays.com/maps/outback/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Outback map page",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/outback",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 },
 {
  "slug": "calypso-casino",
  "name": "Calypso Casino",
  "pool": "seasonal",
  "floors": [
   "B",
   "1F",
   "2F",
   "Roof"
  ],
  "overview": {
   "en": "Las Vegas casino added in June 2026 straight into ranked. A rooftop crane, drone vents and a basement Vault reward vertical attacks and information. Setups are still changing.",
   "es": "Casino de Las Vegas añadido en junio de 2026 directamente a ranked. La grúa del tejado, los conductos para drones y la Vault del sótano premian el ataque vertical y la información. Los setups aún cambian."
  },
  "attackOperators": [
   "Thermite",
   "Ram",
   "Rauora",
   "Capitão",
   "Gridlock"
  ],
  "defenceOperators": [
   "Kaid",
   "Smoke",
   "Azami",
   "Castle",
   "Mute"
  ],
  "sites": [
   {
    "id": "cigar-pool",
    "name": "Cigar Room / Pool",
    "floor": "2F",
    "summary": {
     "en": "2F site near the Barista and the Aquarium, with the Cigar desk inside.",
     "es": "Sitio de 2F junto a Barista y Aquarium, con el mostrador de Cigar dentro."
    },
    "attack": {
     "en": "Clear Barista, push Pool and plant there; Rauora closes a rotation door, Capitão denies the defuser.",
     "es": "Limpia Barista, entra en Pool y planta ahí; Rauora cierra una puerta de rotación y Capitão niega el desactivador."
    },
    "defence": {
     "en": "Stall at Barista and Aquarium, then fold back to the Cigar desk (Kaid, Azami, Wamai, Smoke, Thorn).",
     "es": "Gasta tiempo en Barista y Aquarium y repliega al mostrador de Cigar (Kaid, Azami, Wamai, Smoke, Thorn)."
    },
    "mistake": {
     "en": "Clearing Aquarium and Barista one at a time.",
     "es": "Limpiar Aquarium y Barista de uno en uno."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Rauora",
     "Ace",
     "Capitão"
    ],
    "defenceOperators": [
     "Kaid",
     "Azami",
     "Wamai",
     "Smoke",
     "Thorn"
    ]
   },
   {
    "id": "blackjack-poker",
    "name": "Blackjack / Poker",
    "floor": "1F",
    "summary": {
     "en": "1F gaming site with the Humidor above and Roulette beside it.",
     "es": "Sitio de juego en 1F con Humidor encima y Roulette al lado."
    },
    "attack": {
     "en": "Take the Humidor, burn into Blackjack and plant on the breach; Ram strips the floor.",
     "es": "Toma Humidor, abre hacia Blackjack y planta en la brecha; Ram abre el suelo."
    },
    "defence": {
     "en": "Hold the Humidor for vertical, extend into Roulette early, fall back in time (Clash, Smoke, Kaid, Mute, Melusi).",
     "es": "Aguanta Humidor para el vertical, sal pronto a Roulette y repliega a tiempo (Clash, Smoke, Kaid, Mute, Melusi)."
    },
    "mistake": {
     "en": "Pushing Roulette without dealing with the defender extended there.",
     "es": "Entrar en Roulette sin ocuparte del defensor que está ahí."
    },
    "attackOperators": [
     "Thermite",
     "Thatcher",
     "Ying",
     "Ram",
     "Nomad"
    ],
    "defenceOperators": [
     "Clash",
     "Smoke",
     "Kaid",
     "Mute",
     "Melusi"
    ]
   },
   {
    "id": "bar-betting",
    "name": "Bar / Betting",
    "floor": "1F",
    "summary": {
     "en": "Other 1F site near Wine Stock, the Janitor stairs and the Kitchen above.",
     "es": "El otro sitio de 1F, junto a Wine Stock, Janitor stairs y Kitchen encima."
    },
    "attack": {
     "en": "Open the Janitor wall from below, go vertical through the Kitchen floor and cover the plant from outside.",
     "es": "Abre la pared de Janitor desde abajo, juega vertical por el suelo de Kitchen y cubre la bomba desde fuera."
    },
    "defence": {
     "en": "Hold Wine Stock and Janitor stairs, crossfire from Roulette (Kaid, Smoke, Azami, Castle, Valkyrie).",
     "es": "Aguanta Wine Stock y Janitor stairs y cruza fuego desde Roulette (Kaid, Smoke, Azami, Castle, Valkyrie)."
    },
    "mistake": {
     "en": "Planting at the bar where upstairs and Janitor stairs both see the defuser.",
     "es": "Plantar en la barra, donde arriba y Janitor stairs ven el desactivador."
    },
    "attackOperators": [
     "Hibana",
     "Kali",
     "Ram",
     "Capitão",
     "Gridlock"
    ],
    "defenceOperators": [
     "Kaid",
     "Smoke",
     "Azami",
     "Castle",
     "Valkyrie"
    ]
   },
   {
    "id": "cctv-vault",
    "name": "CCTV / Vault Checkpoint",
    "floor": "B",
    "summary": {
     "en": "Basement site at the Vault, with Cash Counting and the Manager's Office nearby and a lockers stairwell down.",
     "es": "Sitio del sótano en la Vault, con Cash Counting y Manager's Office cerca y una escalera de taquillas que baja."
    },
    "attack": {
     "en": "Open the floor over Cash from the bar side, burn into the Manager's Office and plant off Cash.",
     "es": "Abre el suelo sobre Cash desde el lado del bar, entra en Manager's Office y planta junto a Cash."
    },
    "defence": {
     "en": "Bunker: Kaid on the Vault wall, lockers stairs locked, Smoke, Castle and Echo on site, Vigil roaming above.",
     "es": "Atrinchérate: Kaid en la pared de Vault, escalera de taquillas cerrada, Smoke, Castle y Echo en el sitio y Vigil arriba."
    },
    "mistake": {
     "en": "Taking the stairs down one at a time into pre-aimed angles.",
     "es": "Bajar las escaleras de uno en uno hacia ángulos ya apuntados."
    },
    "attackOperators": [
     "Thermite",
     "Rauora",
     "Sledge",
     "Flores",
     "Nomad"
    ],
    "defenceOperators": [
     "Kaid",
     "Smoke",
     "Castle",
     "Echo",
     "Vigil"
    ]
   }
  ],
  "sources": [
   {
    "name": "MobaAura — Calypso Casino map guide (checked for Y11S4, reviewed 1 Dec 2026)",
    "url": "https://mobaaura.com/r6s/maps/calypso-casino/",
    "kind": "guide"
   },
   {
    "name": "RainbowReplays — Calypso Casino tactics",
    "url": "https://rainbowreplays.com/maps/calypso-casino/tactics/",
    "kind": "guide"
   },
   {
    "name": "Ubisoft — Operation System Override / Calypso Casino",
    "url": "https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps/calypso-casino",
    "kind": "official"
   }
  ],
  "verifiedAt": "2026-12-18",
  "season": "Y11S4 Operation Vital Signal"
 }
];
export const guideFor=(name:string)=>mapGuides.find(guide=>guide.name===name);
