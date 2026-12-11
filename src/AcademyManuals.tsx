import { useMemo, useState } from 'react';
import type { Language } from './i18n';
import './AcademyManuals.css';

type Manual = { id:string; area:{en:string;es:string}; title:{en:string;es:string}; level:{en:string;es:string}; minutes:number; es:string; en:string };
const manuals:Manual[] = [
{id:'FND-01',area:{en:'Foundations',es:'Fundamentos'},title:{en:'The tactical round: structure, objectives and win conditions',es:'La ronda táctica: estructura, objetivos y condiciones de victoria'},level:{en:'Recruit · Core theory',es:'Recruit · Teoría fundamental'},minutes:35,es:`# 1. Qué es Rainbow Six Siege
Rainbow Six Siege es un shooter táctico por equipos en el que el resultado depende de la combinación de **información, espacio, tiempo, recursos y ejecución**. No basta con ganar duelos: cada acción modifica las opciones disponibles para los diez jugadores.

El juego enfrenta a dos equipos con responsabilidades asimétricas:
- **Atacantes:** deben localizar, acceder y ejecutar el objetivo antes de que termine el tiempo o eliminar al equipo rival.
- **Defensores:** deben preparar el espacio, retrasar o impedir el acceso, proteger el objetivo y gestionar el tiempo.

La asimetría significa que ambos bandos no resuelven el mismo problema. El ataque necesita crear una entrada viable; la defensa necesita hacer que esa entrada sea costosa, lenta o insegura.

## 2. La ronda como sistema de fases
Una ronda puede estudiarse en tres grandes momentos. Los nombres exactos y los tiempos pueden variar según el modo o los ajustes competitivos; lo importante es comprender la función de cada fase.

### Preparación
La preparación establece las condiciones iniciales. La defensa modifica el escenario con refuerzos, barricadas, dispositivos y posiciones. El ataque recopila información mediante drones y decide qué información merece conservarse.

**Objetivo docente:** empezar la fase de acción con un plan comprensible, no con una lista rígida de movimientos.

### Desarrollo o fase de acción
Los equipos convierten sus recursos en control real. Se abren rutas, se niegan accesos, se eliminan dispositivos, se intercambia información y se disputan posiciones.

Un plan debe actualizarse cuando cambia una condición relevante: se pierde una herramienta esencial, aparece una amenaza inesperada, se obtiene información nueva o el tiempo deja de permitir la ejecución prevista.

### Cierre
El cierre concentra las restricciones: tiempo restante, jugadores vivos, estado del objetivo, rutas abiertas y recursos disponibles. Una decisión correcta en esta fase puede ser muy distinta de la que habría sido correcta al inicio.

## 3. Condiciones de victoria y prioridades
No confundas **ganar un enfrentamiento** con **ganar la ronda**. Una eliminación solo tiene valor estratégico si mejora la posibilidad de cumplir el objetivo o impide que el rival lo cumpla.

Prioridades habituales:
1. Mantener o crear una condición de victoria viable.
2. Obtener la información que falta para actuar.
3. Controlar las rutas necesarias para acceder o defender.
4. Proteger los recursos que todavía pueden cambiar la ronda.
5. Ejecutar con coordinación y respetar el tiempo disponible.

La prioridad concreta depende del estado de la ronda. No existe una secuencia universal que deba repetirse sin mirar el contexto.

## 4. Recursos que condicionan una decisión
- **Tiempo:** limita cuánto se puede explorar, despejar y ejecutar.
- **Jugadores:** determinan presencia, cobertura, capacidad de intercambio y número de tareas simultáneas.
- **Utilidad:** dispositivos, herramientas y recursos que crean o niegan oportunidades.
- **Espacio:** habitaciones, conexiones, alturas y líneas de visión que un equipo puede usar con un riesgo aceptable.
- **Información:** hechos confirmados, indicios y zonas que todavía se desconocen.

Estos recursos están relacionados. Por ejemplo, gastar tiempo para obtener información puede ahorrar utilidad; perder un dron puede reducir la información disponible más adelante.

## 5. Ventaja y desventaja
Una **ventaja numérica** existe cuando un equipo conserva más jugadores vivos que el contrario. No garantiza la victoria: la posición, el tiempo, el objetivo y la información pueden compensarla.

Una **ventaja posicional** aparece cuando un equipo controla posiciones que permiten observar, rotar, proteger o amenazar rutas relevantes.

Una **ventaja de recursos** existe cuando un equipo conserva herramientas útiles mientras el rival ha gastado las suyas.

Evalúa las tres por separado. Decir únicamente «vamos ganando» no describe el estado de la ronda.

## 6. Método para leer el estado de ronda
Antes de decidir, responde:
1. ¿Cuál es el objetivo y cuánto tiempo queda?
2. ¿Qué hechos están confirmados?
3. ¿Qué zonas o rutas controla cada equipo?
4. ¿Qué recursos siguen disponibles?
5. ¿Qué amenaza puede impedir la siguiente acción?
6. ¿Cuál es la acción inmediata y qué condición la haría cambiar?

Este método reduce las decisiones impulsivas y evita seguir un plan que ya no corresponde a la situación.

## 7. Ejemplo aplicado
Quedan pocos segundos, el ataque ha abierto una ruta hacia el objetivo, pero no ha confirmado si la zona inmediata está despejada. La decisión no debe basarse en «entrar porque ya hemos llegado». Hay que comparar el coste de comprobar la amenaza con el tiempo que requiere completar el objetivo. Si no queda tiempo para una comprobación completa, el equipo debe elegir la acción que conserve una posibilidad real de ejecutar, comunicar la incertidumbre y evitar que varios jugadores repitan la misma comprobación.

## 8. Vocabulario esencial
- **Execute:** acción coordinada para convertir el control obtenido en cumplimiento del objetivo.
- **Retake:** intento de recuperar una zona u objetivo que ha sido perdido.
- **Trade / refrag:** eliminación de un rival por un compañero que responde al enfrentamiento inicial.
- **Tempo:** ritmo al que un equipo obtiene información, ocupa espacio y ejecuta acciones.
- **Win condition:** condición concreta que permite ganar la ronda.
- **Utility:** herramientas y dispositivos con impacto táctico.
- **Mid-round:** periodo en el que el plan inicial se adapta a la información y pérdidas reales.

## 9. Preguntas de repaso
1. ¿Por qué una eliminación no equivale automáticamente a una ventaja decisiva?
2. Explica las responsabilidades asimétricas de ataque y defensa.
3. Nombra cinco recursos que condicionan una ronda.
4. ¿Qué diferencia hay entre una ventaja numérica y una posicional?
5. ¿Qué hechos deberían provocar que un equipo cambie su plan inicial?

**Criterio de dominio:** el alumno debe poder describir una ronda usando hechos, restricciones y prioridades, sin limitarse a narrar eliminaciones.`,
en:`# 1. What Rainbow Six Siege is
Rainbow Six Siege is a team-based tactical shooter in which outcomes depend on **information, space, time, resources and execution**. Winning individual duels is not enough: every action changes the options available to all ten players.

The two sides have asymmetric responsibilities:
- **Attackers:** locate, access and execute the objective before time expires, or eliminate the opposing team.
- **Defenders:** prepare the environment, delay or deny access, protect the objective and manage time.

Asymmetry means the teams are solving different problems. Attack must create a viable entry; defence must make that entry costly, slow or unsafe.

## 2. The round as a system
A round can be studied in three broad moments. Exact names and timings may vary by mode or competitive settings; the key is understanding each phase's purpose.

### Preparation
Preparation establishes initial conditions. Defenders modify the environment with reinforcements, barricades, devices and positions. Attackers gather information with drones and decide what information is worth preserving.

**Learning objective:** enter the action phase with an understandable plan, not a rigid sequence of movements.

### Action
Teams convert resources into actual control. They open routes, deny access, remove devices, exchange information and contest positions.

A plan must change when a relevant condition changes: an essential tool is lost, an unexpected threat appears, new information is obtained, or time no longer allows the original execution.

### Closing phase
The closing phase concentrates constraints: remaining time, players alive, objective state, open routes and available resources. A sound decision here may differ greatly from one made early in the round.

## 3. Win conditions and priorities
Do not confuse **winning a fight** with **winning the round**. An elimination has strategic value when it improves the chance of completing the objective or prevents the opponent from doing so.

Common priorities:
1. Preserve or create a viable win condition.
2. Obtain the information required for the next action.
3. Control the routes needed to attack or defend.
4. Preserve resources that can still change the round.
5. Execute with coordination and respect the available time.

The exact priority depends on the round state. No universal sequence should be repeated without reading the context.

## 4. Resources that constrain decisions
- **Time:** limits how much a team can explore, clear and execute.
- **Players:** determine presence, coverage, trade potential and simultaneous tasks.
- **Utility:** devices and tools that create or deny opportunities.
- **Space:** rooms, connections, elevation and lines of sight a team can use at acceptable risk.
- **Information:** confirmed facts, clues and areas that remain unknown.

These resources interact. Spending time to gain information may save utility; losing a drone may reduce information later.

## 5. Advantage and disadvantage
A **man advantage** exists when a team has more players alive. It does not guarantee victory: position, time, objective and information can offset it.

A **positional advantage** exists when a team controls positions that allow it to observe, rotate, protect or threaten relevant routes.

A **resource advantage** exists when a team retains useful tools while the opponent has spent theirs.

Assess these separately. Saying only “we are winning” does not describe the round state.

## 6. A method for reading the round
Before deciding, answer:
1. What is the objective and how much time remains?
2. Which facts are confirmed?
3. Which areas or routes does each team control?
4. Which resources remain?
5. Which threat could prevent the next action?
6. What is the immediate action, and what condition would make it change?

This method reduces impulsive decisions and prevents teams from following a plan that no longer fits the situation.

## 7. Applied example
There are only seconds left. Attack has opened a route to site but has not confirmed whether the immediate area is clear. The decision should not be “push because we are here already”. Compare the cost of checking the threat with the time required to complete the objective. If there is not enough time for a full check, choose the action that preserves a real chance to execute, communicate uncertainty and avoid several players repeating the same check.

## 8. Essential vocabulary
- **Execute:** coordinated action that converts control into objective completion.
- **Retake:** attempt to regain an area or objective that has been lost.
- **Trade:** a teammate eliminates an opponent in response to the initial engagement.
- **Tempo:** the pace at which a team gathers information, takes space and acts.
- **Win condition:** the concrete condition that allows a round to be won.
- **Utility:** tools and devices with tactical impact.
- **Mid-round:** the period in which the initial plan is adapted to actual information and losses.

## 9. Review questions
1. Why does an elimination not automatically equal a decisive advantage?
2. Explain the asymmetric responsibilities of attack and defence.
3. Name five resources that constrain a round.
4. What is the difference between a man advantage and a positional advantage?
5. Which facts should cause a team to change its initial plan?

**Mastery standard:** the student can describe a round using facts, constraints and priorities, rather than merely narrating eliminations.`},
{id:'MAP-01',area:{en:'Map intelligence',es:'Inteligencia de mapas'},title:{en:'Map control, geometry and route planning',es:'Control del mapa, geometría y planificación de rutas'},level:{en:'Operator · Spatial theory',es:'Operator · Teoría espacial'},minutes:40,es:`# 1. El mapa como red de espacios
Un mapa no debe memorizarse como una lista de habitaciones aisladas. Es una **red de espacios conectados**. Cada habitación, pasillo, escalera, puerta, ventana, trampilla y superficie destructible puede cambiar la forma en que un equipo se desplaza, observa y amenaza.

Para estudiar un mapa, representa:
- **Nodos:** habitaciones, zonas de objetivo, escaleras y puntos de referencia.
- **Conexiones:** puertas, pasillos, ventanas, trampillas y brechas.
- **Restricciones:** muros reforzables, superficies destructibles, líneas de visión y zonas expuestas.
- **Rutas alternativas:** caminos que permiten entrar, rotar, retirarse o apoyar a un compañero.

Una ruta corta no siempre es una ruta segura. Una ruta larga puede ofrecer cobertura, información o un ángulo de apoyo que compense el tiempo adicional.

## 2. Control del mapa
Controlar una zona significa poder utilizarla o impedir que el rival la utilice con un nivel de riesgo asumible. No significa que todos los rincones estén ocupados.

El control se construye mediante:
1. Información sobre amenazas y accesos.
2. Presencia capaz de impedir una entrada libre.
3. Cobertura mutua entre compañeros.
4. Rutas de salida o refuerzo.
5. Capacidad de responder si el rival cambia de dirección.

**Control útil** es el espacio que permite realizar la siguiente tarea. Ocupar una habitación sin propósito puede separar al equipo y consumir tiempo.

## 3. Líneas de visión y exposición
Una **línea de visión** es una trayectoria visual desde la que un jugador puede observar o disparar hacia otra zona. Las líneas de visión pueden atravesar puertas, ventanas, huecos, superficies destruidas y diferencias de altura.

Al cruzar una zona, pregúntate:
- ¿Desde cuántas direcciones puedo ser visto?
- ¿Qué cobertura interrumpe esas líneas?
- ¿Qué información tengo sobre el otro lado?
- ¿Puedo cruzar con apoyo o necesito despejar primero?

Evita exponerte a varios ángulos independientes cuando solo puedes responder a uno. La geometría puede convertir un duelo aparentemente igualado en una situación desfavorable.

## 4. Altura y juego vertical
El **juego vertical** utiliza superficies y posiciones situadas encima o debajo del objetivo para crear presión, información o rutas. No consiste simplemente en destruir el suelo o el techo.

Antes de jugar vertical:
1. Confirma qué superficie es destructible en la versión y zona actuales.
2. Identifica qué área puede verse o amenazarse desde esa posición.
3. Asegura una ruta de acceso y una salida.
4. Coordina quién obtiene información y quién aprovecha la presión.
5. Evalúa si el tiempo invertido compensa la ventaja creada.

La verticalidad puede obligar a un defensor a abandonar una posición, reducir su cobertura o atender una amenaza adicional. También puede ser inútil si no existe seguimiento, acceso o tiempo para convertirla en acción.

## 5. Rotaciones y rutas de apoyo
Una **rotación** es el desplazamiento entre zonas para reforzar, cambiar el ángulo de defensa o responder a una amenaza. Una buena rotación mantiene opciones; una mala puede abrir una ruta al rival.

Distingue:
- **Rotación segura:** ruta protegida o comprobada, con riesgo controlado.
- **Rotación contestada:** ruta expuesta a una amenaza conocida o probable.
- **Rotación de emergencia:** movimiento necesario para evitar una condición de derrota, aunque implique riesgo alto.

No abandones una posición sin saber qué espacio dejas libre y quién cubre la transición.

## 6. Cuellos de botella y puntos de estrangulamiento
Un **chokepoint** es una conexión estrecha o predecible por la que debe pasar un jugador para acceder a otra zona. Puede ser una puerta, escalera, pasillo o brecha.

Su valor depende de:
- La cantidad de rutas alternativas.
- La visibilidad desde ambos lados.
- La posibilidad de usar utilidad.
- La capacidad de apoyar al jugador que lo controla.
- El coste de mantenerlo ocupado.

Los cuellos de botella favorecen la defensa si pueden cubrirse sin regalar otros espacios. Para el ataque, despejarlos requiere información, coordinación y una ruta de continuación.

## 7. Cómo construir un dossier de mapa
| Campo | Qué debe registrar |
|---|---|
| Plantas | Número y relación entre niveles |
| Objetivos | Ubicaciones y conexiones relevantes |
| Referencias | Nombres oficiales o acordados por el equipo |
| Rutas | Entradas, rotaciones y salidas |
| Superficies | Qué puede abrirse o reforzarse |
| Riesgos | Ángulos, cruces y zonas expuestas |
| Plan alternativo | Ruta o acción si se pierde el acceso principal |

Los nombres de habitaciones, ubicaciones de objetivos y superficies cambian con las actualizaciones. Verifícalos dentro del juego y en las guías oficiales actuales; no memorices una captura antigua como si fuera universal.

## 8. Ejercicio guiado
Elige una planta y un objetivo. Dibuja de memoria tres rutas hasta el objetivo. Para cada ruta, anota tiempo relativo, exposición, información necesaria, apoyo disponible y salida. Comprueba después el esquema en una partida personalizada o en el modo de entrenamiento de mapas.

## 9. Vocabulario
- **Callout:** nombre breve y compartido para identificar una ubicación.
- **Chokepoint:** conexión estrecha o predecible.
- **Crossfire:** dos o más líneas de amenaza coordinadas sobre una zona.
- **Line of sight (LOS):** línea de visión.
- **Vertical play:** presión desde una planta superior o inferior.
- **Rotate:** cambiar de zona mediante una ruta.
- **Map control:** capacidad de utilizar o negar espacios relevantes.

## 10. Preguntas de examen
1. ¿Por qué un mapa debe entenderse como una red y no como habitaciones aisladas?
2. Diferencia ocupar una zona y controlarla.
3. ¿Qué factores determinan si una rotación es segura?
4. Explica cómo el juego vertical puede modificar una defensa.
5. Diseña una ficha de análisis para una ruta de entrada.`,
en:`# 1. The map as a network of spaces
A map should not be memorised as a list of isolated rooms. It is a **network of connected spaces**. Each room, corridor, stairwell, objective, hatch and destructible surface can change how a team moves, observes and threatens.

Study a map through nodes, connections, constraints and alternative routes. The shortest route is not always the safest. A longer route may provide cover, information or a supporting angle that justifies the extra time.

## 2. Map control
Controlling an area means being able to use it, or deny its use to the opponent, at an acceptable level of risk. It does not mean occupying every corner.

Control is built through information, presence, mutual support, fallback routes and the ability to respond when the opponent changes direction.

**Useful control** is space that enables the next task. Occupying a room without a purpose may split the team and waste time.

## 3. Lines of sight and exposure
A **line of sight** is a visual path from which a player can observe or shoot into another area. Lines of sight may pass through doors, windows, openings, destroyed surfaces and elevation differences.

Before crossing an area, ask how many directions can see you, which cover blocks those lines, what is known about the other side and whether support is available. Avoid exposing yourself to several independent angles when you can only answer one.

## 4. Elevation and vertical play
**Vertical play** uses positions above or below the objective to create pressure, information or routes. It is not simply destroying a floor or ceiling.

Confirm the current surface, identify what can be threatened, secure access and exit routes, coordinate information with follow-up action, and decide whether the time investment is worthwhile.

Vertical pressure can force a defender to abandon a position or divide attention. It may be ineffective without follow-up, access or time to convert it into action.

## 5. Rotations and support routes
A **rotation** is movement between areas to reinforce, change a defensive angle or respond to a threat. Distinguish safe, contested and emergency rotations. Do not leave a position without understanding which space becomes open and who covers the transition.

## 6. Chokepoints
A **chokepoint** is a narrow or predictable connection through which a player must pass to reach another area. Its value depends on alternative routes, visibility, utility, teammate support and the cost of holding it.

## 7. Building a map dossier
| Field | What to record |
|---|---|
| Floors | Number and relationship of levels |
| Objectives | Locations and relevant connections |
| Landmarks | Official or team-agreed callouts |
| Routes | Entries, rotations and exits |
| Surfaces | What can be opened or reinforced |
| Risks | Angles, crossings and exposed areas |
| Fallback | Alternative route if primary access is lost |

Room names, objective locations and surfaces can change. Verify them in the current game and official guides; do not treat an old screenshot as universal.

## 8. Guided exercise
Choose one floor and objective. Draw three routes from memory. For each, record relative time, exposure, required information, available support and exit. Then verify the diagram in a custom match or map training.

## 9. Vocabulary
Callout, chokepoint, crossfire, line of sight (LOS), vertical play, rotate and map control.

## 10. Exam questions
1. Why should a map be understood as a network rather than isolated rooms?
2. Distinguish occupying an area from controlling it.
3. Which factors determine whether a rotation is safe?
4. Explain how vertical play can change a defence.
5. Design an analysis sheet for an entry route.`},
{id:'OPS-01',area:{en:'Operator doctrine',es:'Doctrina de operadores'},title:{en:'Roles, responsibilities and team composition',es:'Roles, responsabilidades y composición de equipo'},level:{en:'Operator · Team theory',es:'Operator · Teoría de equipo'},minutes:40,es:`# 1. Qué es un rol
Un **rol** es una responsabilidad táctica dentro de una ronda. No es una etiqueta permanente del jugador ni una propiedad inmutable del operador. La misma persona puede asumir tareas distintas según el mapa, el objetivo, la composición y el estado de la ronda.

La pregunta correcta no es «¿qué operador es el mejor?», sino «¿qué problema debe resolver el equipo y qué herramienta permite resolverlo?».

## 2. Responsabilidades habituales en ataque
- **Entry:** inicia la toma de espacio y fuerza al rival a responder. Necesita información y apoyo; entrar primero no significa jugar aislado.
- **Second entry / trade:** acompaña la entrada, mantiene distancia útil y puede responder al enfrentamiento inicial.
- **Hard breach:** crea accesos en superficies reforzadas cuando el plan los necesita.
- **Support:** protege al equipo durante la obtención de información y el uso de herramientas esenciales.
- **Information / intel:** obtiene, actualiza y comunica datos sobre posiciones, dispositivos y rutas.
- **Flank watch:** vigila rutas desde las que el rival puede sorprender al equipo.
- **Area denial / post-plant:** ayuda a impedir que el rival recupere el objetivo o interrumpa la condición de victoria.

Un operador puede cubrir más de una responsabilidad, pero el equipo debe saber qué tarea está realizando en cada momento.

## 3. Responsabilidades habituales en defensa
- **Anchor:** prioriza la estabilidad del objetivo, la cobertura de accesos y la supervivencia de recursos defensivos.
- **Roamer:** ocupa espacios alejados o rutas de aproximación para retrasar, obtener información y obligar al ataque a despejar.
- **Flex:** cambia de tarea según las necesidades de la ronda.
- **Dispositivo de negación:** impide o encarece una acción rival, como una apertura o una entrada.
- **Información:** proporciona vigilancia y datos que permiten rotar o concentrar la defensa.
- **Control de zona:** dificulta que el ataque utilice una habitación, pasillo o planta sin contestación.

Anchor y roamer describen tareas, no una obligación de permanecer inmóvil o alejado durante toda la ronda. La posición debe responder al plan y a la información.

## 4. Composición: cubrir necesidades, no acumular nombres
Una composición equilibrada se construye identificando requisitos:
1. ¿Qué acceso necesita el plan?
2. ¿Qué refuerzos o dispositivos pueden impedirlo?
3. ¿Qué información necesita el equipo?
4. ¿Quién protege las rutas de apoyo y flanco?
5. ¿Qué herramienta permite ejecutar o negar el objetivo?
6. ¿Existe una alternativa si una herramienta clave se pierde?

No existe una composición universal. Un operador popular puede ser redundante si su función ya está cubierta; un operador menos habitual puede ser necesario si resuelve una carencia concreta.

## 5. Sinergia y redundancia
**Sinergia** es la combinación de herramientas o responsabilidades que produce un resultado superior al uso aislado. **Redundancia** es repetir una función. La redundancia no siempre es mala: puede proporcionar seguridad frente a una respuesta rival o permitir ejecutar en varios puntos. Se vuelve ineficiente cuando deja sin cubrir otra necesidad crítica.

Evalúa una composición por cobertura funcional: apertura y acceso, información y vigilancia, protección de herramientas, control de rutas y flancos, ejecución del objetivo y plan alternativo.

## 6. Selección de operador basada en evidencia
Antes de elegir, registra la tarea concreta, la herramienta que aporta, la dependencia de otros operadores, el riesgo de perder esa herramienta, la alternativa disponible y la contribución esperada a la condición de victoria.

No selecciones un operador solo por su arma, popularidad o una lista de tier. El equilibrio cambia y las estadísticas dependen del rango, mapa, modo, región y periodo analizado.

## 7. Ejemplo aplicado
El ataque necesita abrir una superficie reforzada, mantener vigilancia de una ruta de flanco y conservar información del interior. Si se eligen cinco operadores con capacidad de entrada pero nadie puede resolver la apertura o proteger al equipo durante ella, la composición tiene un vacío funcional. El análisis correcto identifica la tarea que falta y ajusta una elección; no consiste en copiar una alineación de otra partida.

## 8. Vocabulario
- **Entry:** jugador que inicia la toma de espacio.
- **Trade:** respuesta inmediata al enfrentamiento de un compañero.
- **Hard breach:** apertura de superficies reforzadas.
- **Anchor:** tarea de estabilidad y defensa del objetivo.
- **Roamer:** tarea de presión y retraso fuera del objetivo.
- **Flex:** jugador que cambia de responsabilidad.
- **Flank watch:** vigilancia de rutas laterales o traseras.
- **Synergy:** combinación funcional de herramientas.
- **Redundancy:** repetición de una función.

## 9. Preguntas de examen
1. ¿Por qué un rol no debe confundirse con un operador concreto?
2. Diferencia entry y second entry.
3. ¿Qué responsabilidades debe contemplar una defensa?
4. Explica cuándo la redundancia puede ser positiva.
5. Diseña una composición por tareas para un plan de ataque hipotético.`,
en:`# 1. What a role means
A **role** is a tactical responsibility within a round. It is not a permanent player label or an immutable property of an Operator. The same person may perform different tasks depending on map, objective, composition and round state.

The right question is not “which Operator is best?” but “which problem must the team solve, and which tool helps solve it?”

## 2. Common attacking responsibilities
Entry starts taking space and needs information and support. Second entry follows and maintains useful spacing for a trade. Hard breach opens reinforced surfaces when required. Support protects essential tools. Information roles gather and communicate positions, devices and routes. Flank watch protects routes from surprise. Area denial and post-plant tools help preserve the win condition.

An Operator may cover several responsibilities, but the team must know which task is being performed.

## 3. Common defensive responsibilities
Anchor prioritises objective stability and access coverage. Roamer occupies approach routes to delay, gather information and force attackers to clear. Flex changes tasks as the round requires. Denial prevents or increases the cost of an opponent action. Information provides surveillance for rotations and defensive focus. Area control makes it difficult for attackers to use a space uncontested.

Anchor and roamer describe tasks, not permanent positions.

## 4. Composition: cover needs, do not collect names
Build a composition by identifying access, enemy denial, information, flank protection, objective execution and a fallback if a key tool is lost.

There is no universal composition. A popular Operator may be redundant when the function is already covered; a less common pick may be essential if it solves a specific gap.

## 5. Synergy and redundancy
**Synergy** combines tools or responsibilities to create more value. **Redundancy** repeats a function. It can provide resilience or multi-point execution, but becomes inefficient when a critical need is uncovered.

## 6. Evidence-based selection
Record the task, tool, dependencies, risk of losing it, alternative and expected contribution to the win condition. Do not pick an Operator only for a weapon, popularity or tier list. Balance changes, and statistics depend on rank, map, mode, region and sample period.

## 7. Applied example
Attack needs a reinforced breach, flank watch and interior information. If all five picks can enter but nobody can solve the breach or protect the team, the composition has a functional gap. Identify the missing task instead of copying another team's lineup.

## 8. Vocabulary
Entry, trade, hard breach, anchor, roamer, flex, flank watch, synergy and redundancy.

## 9. Exam questions
1. Why should a role not be confused with a specific Operator?
2. Distinguish entry and second entry.
3. Which responsibilities should a defence cover?
4. When can redundancy be positive?
5. Design a task-based composition for a hypothetical attack plan.`},
{id:'UTL-01',area:{en:'Utility and execution',es:'Utilidad y ejecución'},title:{en:'Utility economy, site execution and post-plant',es:'Economía de utilidad, ejecución y post-plant'},level:{en:'Specialist · Tactical systems',es:'Specialist · Sistemas tácticos'},minutes:45,es:`# 1. Qué entendemos por utilidad
La **utilidad** incluye dispositivos, herramientas y recursos que cambian las opciones tácticas: abrir, bloquear, detectar, proteger, distraer, negar o controlar espacio. Su valor no se limita al daño o a las eliminaciones.

Una utilidad es valiosa cuando resuelve un problema relevante con un coste razonable y permite avanzar hacia una condición de victoria.

## 2. Economía de utilidad
La economía de utilidad consiste en decidir **qué recurso gastar, cuándo, dónde y para conseguir qué**. Cada uso tiene un beneficio inmediato, un coste porque el recurso deja de estar disponible, una oportunidad alternativa que ya no podrá cubrirse, dependencias y riesgo de contrajuego.

No conserves siempre la utilidad por miedo a gastarla; tampoco la uses por rutina. Compara el valor de usarla ahora con el valor probable de reservarla.

## 3. Secuencia de ejecución
Una ejecución puede organizarse en bloques, aunque el orden real depende del mapa y de la defensa:
1. **Reconocimiento:** confirmar objetivo, rutas, amenazas y dispositivos.
2. **Apertura:** crear accesos necesarios.
3. **Despeje:** retirar o desplazar amenazas que impiden usar el espacio.
4. **Control:** asegurar posiciones desde las que se pueda apoyar la siguiente tarea.
5. **Ejecución:** convertir el espacio y la utilidad en una acción sobre el objetivo.
6. **Protección:** impedir la respuesta rival y mantener una ruta de retirada o cobertura.
7. **Cierre:** sostener la condición de victoria hasta que la ronda termine.

Una ejecución no es una coreografía fija. Si la información invalida un paso, el equipo debe adaptarse.

## 4. Coordinación de herramientas
Antes de usar una herramienta, comunica qué problema se pretende resolver, quién la utilizará, qué acción debe ocurrir después, qué señal indica que ha funcionado y qué hacer si falla.

Esto evita que varios jugadores gasten recursos sobre el mismo problema mientras otra amenaza queda sin respuesta.

## 5. Ataque y defensa: objetivos de utilidad
En ataque, la utilidad puede crear acceso, obtener información, proteger una apertura, despejar dispositivos, limitar movimiento o asegurar el post-plant.

En defensa, puede retrasar, negar una apertura, proteger dispositivos, obtener información, controlar rutas, forzar al ataque a gastar tiempo o dificultar una recuperación.

La misma categoría de utilidad puede tener usos distintos según el momento. No memorices una función aislada: estudia el problema táctico y el contexto.

## 6. Post-plant y retake
**Post-plant** es el periodo posterior a completar la acción de plantado del objetivo. El equipo atacante debe proteger la condición conseguida, controlar las rutas de acceso y evitar exponerse sin necesidad.

La defensa que intenta recuperar el objetivo realiza un **retake**. Debe coordinar la entrada, obtener información y evitar que los atacantes puedan responder desde varios ángulos sin ser contestados.

El post-plant no consiste en esconderse todos en un mismo lugar. Requiere posiciones complementarias, comunicación y control de las rutas relevantes.

## 7. Registro de utilidad
| Momento | Problema | Recurso usado | Resultado | Coste / alternativa |
|---|---|---|---|---|
| Antes de abrir | Acceso bloqueado | Herramienta de apertura | Ruta creada | Recurso consumido |
| Despeje | Dispositivo amenaza el avance | Herramienta de eliminación | Ruta más segura | Menos recursos después |
| Ejecución | Falta de control | Utilidad de cobertura | Acción protegida | Tiempo de coordinación |

No rellenes el resultado con una suposición. Si no hay evidencia, escribe «no confirmado».

## 8. Errores frecuentes
Gastar herramientas sin una tarea definida, solapar usos sin coordinación, abrir una superficie sin controlar quién puede aprovecharla, confundir daño con valor táctico, llegar al cierre sin tiempo para ejecutar y no preparar una alternativa cuando falla la herramienta clave.

## 9. Preguntas de examen
1. Define economía de utilidad y coste de oportunidad.
2. Enumera las fases habituales de una ejecución.
3. ¿Por qué una apertura sin control puede ser inútil?
4. Diferencia post-plant y retake.
5. Analiza una ronda e identifica un gasto de utilidad justificado y otro evitable.`,
en:`# 1. What utility means
**Utility** includes devices, tools and resources that change tactical options: opening, blocking, detecting, protecting, distracting, denying or controlling space. Its value is not limited to damage or eliminations.

Utility is valuable when it solves a relevant problem at a reasonable cost and advances a win condition.

## 2. Utility economy
Utility economy means deciding which resource to spend, when, where and for what purpose. Every use has an immediate benefit, a cost, an alternative that can no longer be covered, dependencies and counterplay risk.

Do not always save utility out of fear, and do not spend it automatically. Compare the value of using it now with the likely value of saving it.

## 3. Execution sequence
An execution may include recon, breach, clear, control, execute, protect and close. The exact order depends on the map and defence. An execution is not fixed choreography: adapt when information invalidates a step.

## 4. Coordinating tools
Before using a tool, communicate the problem, user, follow-up action, success signal and fallback if it fails. This prevents several players spending resources on one problem while another threat remains unanswered.

## 5. Utility goals
Attack may use utility to create access, gather information, protect a breach, clear devices, restrict movement or secure post-plant. Defence may delay, deny a breach, protect devices, gather information, control routes or force attackers to spend time.

## 6. Post-plant and retake
**Post-plant** is the period after the objective plant action is completed. Attack must protect the condition, control access routes and avoid unnecessary exposure.

A defensive **retake** requires coordinated entry, information and protection from multiple angles. Post-plant is not simply hiding together; it requires complementary positions and route control.

## 7. Utility ledger
| Moment | Problem | Resource | Result | Cost / alternative |
|---|---|---|---|---|
| Before breach | Access blocked | Breach tool | Route created | Resource spent |
| Clear | Device threatens advance | Clearing tool | Safer route | Fewer later resources |
| Execute | Control missing | Cover utility | Action protected | Coordination time |

Never fill a result with an assumption. If there is no evidence, write “unconfirmed”.

## 8. Common mistakes
Spending tools without a task, overlapping uses without coordination, opening a surface without control, confusing damage with tactical value, reaching the close with no time or resources, and having no fallback when a key tool fails.

## 9. Exam questions
1. Define utility economy and opportunity cost.
2. List the common stages of an execution.
3. Why can a breach without control be useless?
4. Distinguish post-plant and retake.
5. Analyse a round and identify one justified and one avoidable utility expenditure.`},
{id:'COM-01',area:{en:'Information and communication',es:'Información y comunicación'},title:{en:'Drones, intel discipline and team communication',es:'Drones, disciplina de información y comunicación de equipo'},level:{en:'Specialist · Information systems',es:'Specialist · Sistemas de información'},minutes:40,es:`# 1. Información: calidad antes que cantidad
La información es útil cuando permite elegir una acción. Una lista larga de observaciones irrelevantes puede retrasar una decisión; una llamada breve, precisa y actualizada puede cambiar la ronda.

Clasifica cada dato:
- **Confirmado:** observado directamente o verificado por una fuente fiable.
- **Inferido:** conclusión razonable a partir de hechos, pero no observada directamente.
- **Desconocido:** todavía no existe información suficiente.
- **Caducado:** pudo ser correcto, pero ya no describe necesariamente la situación actual.

La comunicación debe dejar claro qué categoría tiene el dato. Nunca presentes una inferencia como una posición confirmada.

## 2. Drones y dispositivos de vigilancia
Un dron debe responder una pregunta concreta. Antes de moverlo, define qué necesitas saber: ¿está libre la ruta?, ¿hay un defensor en la habitación?, ¿se ha colocado un dispositivo?, ¿qué acceso está siendo vigilado?

Un ciclo disciplinado: formular la pregunta, elegir la ruta de observación, obtener la información necesaria, comunicarla con ubicación y certeza y conservar el dispositivo si puede servir después.

Mover un dron sin objetivo crea actividad, no necesariamente información. Arriesgarlo puede ser correcto si la información obtenida cambia una decisión importante.

## 3. Estructura de una llamada
Una llamada útil suele contener:
**Ubicación + amenaza/observación + certeza + vigencia + acción necesaria (si procede).**

Ejemplo: «Segundo piso, pasillo norte: defensor visto cruzando hacia escaleras hace dos segundos; no confirmado que siga allí».

La frase separa ubicación, observación y tiempo. Es más útil que «uno por ahí» porque permite al compañero decidir qué ángulo comprobar.

## 4. Callouts y lenguaje compartido
Un **callout** es un nombre breve que identifica una ubicación. Debe ser reconocible por todo el equipo, consistente entre rondas, específico para orientar una acción y actualizado si el mapa o la nomenclatura cambian.

Evita inventar nombres distintos durante una ronda. Si no conoces el nombre exacto, usa una referencia espacial clara: planta, habitación aproximada, puerta o dirección.

## 5. Comunicación durante el enfrentamiento
En situaciones de presión, la información debe priorizarse: amenaza inmediata, movimiento que cambia una ruta, dispositivo que condiciona la siguiente acción e información secundaria que puede esperar.

Evita conversaciones paralelas, comentarios emocionales y llamadas repetidas sin actualización. La voz debe reducir la incertidumbre, no aumentarla.

## 6. Comunicación del IGL
El **In-Game Leader (IGL)** organiza la toma de decisiones del equipo. No necesita hablar todo el tiempo ni conocer cada detalle. Su trabajo es recoger información relevante, identificar la condición que limita la ronda, asignar responsabilidades, comunicar una acción inmediata y definir qué evento hará cambiar el plan.

Los compañeros deben aportar datos breves y corregir al IGL cuando una orden se base en información desactualizada.

## 7. Registro de inteligencia
| Campo | Pregunta |
|---|---|
| Fuente | ¿Quién o qué observó el dato? |
| Ubicación | ¿Dónde ocurrió? |
| Hora | ¿Cuándo se obtuvo? |
| Certeza | ¿Confirmado o inferido? |
| Vigencia | ¿Sigue siendo útil? |
| Acción | ¿Qué decisión permitió tomar? |

## 8. Errores frecuentes
Dar una posición sin decir cuándo se vio, confundir sonido y confirmación, seguir usando información caducada, hablar demasiado durante una acción urgente, usar nombres que el equipo no comparte o abandonar dispositivos sin valorar su utilidad futura.

## 9. Preguntas de examen
1. Diferencia información confirmada, inferida, desconocida y caducada.
2. ¿Qué pregunta debe responder un dron antes de moverse?
3. Construye una llamada con ubicación, observación, certeza y vigencia.
4. ¿Qué responsabilidades tiene un IGL?
5. ¿Por qué la información sin contexto temporal puede ser peligrosa?`,
en:`# 1. Information: quality before quantity
Information is useful when it enables an action. A long list of irrelevant observations can delay a decision; a short, precise and current callout can change a round.

Classify data as confirmed, inferred, unknown or stale. Communication must make the category clear. Never present an inference as a confirmed position.

## 2. Drones and surveillance
A drone should answer a specific question. Before moving it, define what you need to know: is the route clear, is a defender in the room, has a device been placed, which access is watched?

A disciplined cycle: formulate the question, choose an observation route, obtain the required information, communicate location and certainty, and preserve the device if it may help later.

## 3. Callout structure
A useful callout often contains **location + threat/observation + certainty + freshness + required action**.

Example: “Second floor, north corridor: defender seen crossing toward stairs two seconds ago; current position unconfirmed.”

## 4. Shared callouts
A **callout** is a short name for a location. It should be recognisable, consistent, specific enough to guide action and updated when map naming changes. If the exact name is unknown, use a clear spatial reference.

## 5. Communication under pressure
Prioritise immediate threats, movements that change route control, devices that constrain the next action, then secondary information. Avoid parallel conversations and repeated callouts without updates.

## 6. IGL communication
The **In-Game Leader (IGL)** gathers relevant information, identifies the limiting condition, assigns responsibilities, communicates an immediate action and defines what event changes the plan. Teammates should provide concise facts and correct orders based on stale information.

## 7. Intelligence record
| Field | Question |
|---|---|
| Source | Who or what observed it? |
| Location | Where did it happen? |
| Time | When was it obtained? |
| Certainty | Confirmed or inferred? |
| Freshness | Is it still useful? |
| Action | Which decision did it enable? |

## 8. Common mistakes
Giving a position without a timestamp, confusing sound with confirmation, using stale information, talking too much during urgent action, using inconsistent room names and abandoning devices without considering future value.

## 9. Exam questions
1. Distinguish confirmed, inferred, unknown and stale information.
2. What question should a drone answer before moving?
3. Build a callout with location, observation, certainty and freshness.
4. What are an IGL's responsibilities?
5. Why can information without a time context be dangerous?`},
{id:'DEC-01',area:{en:'Decision science',es:'Ciencia de la decisión'},title:{en:'Decision-making, tempo and mid-round adaptation',es:'Toma de decisiones, tempo y adaptación mid-round'},level:{en:'Elite · Applied theory',es:'Elite · Teoría aplicada'},minutes:45,es:`# 1. Decidir no es adivinar
Una buena decisión no garantiza un buen resultado. Una mala decisión puede salir bien por azar. Por eso, la calidad de una decisión debe evaluarse según la información disponible en el momento, las alternativas reales y los riesgos asumidos.

El análisis debe separar hechos, supuestos, opciones, costes, criterio y resultado. No utilices el resultado para fingir que el jugador podía conocer el futuro.

## 2. Ciclo de decisión
Usa un ciclo breve:
1. **Observe:** recopila hechos relevantes.
2. **Orient:** interpreta el contexto y las restricciones.
3. **Decide:** elige una acción prioritaria.
4. **Act:** ejecuta y comunica.
5. **Review:** comprueba si la acción cambió el estado esperado.

Este ciclo no debe convertirse en una reunión durante la partida. En juego, la evaluación debe ser rápida y proporcional a la urgencia.

## 3. Coste de oportunidad
Toda acción consume algo: tiempo, posición, atención, utilidad o seguridad. El **coste de oportunidad** es la mejor alternativa a la que renuncias al elegir una acción.

Ejemplo: mantener un dron observando una habitación puede aportar información, pero quizá impide usarlo para vigilar una rotación posterior. No existe una respuesta universal: depende de qué información sea más valiosa en ese momento.

## 4. Tempo
El **tempo** es el ritmo al que un equipo recopila información, ocupa espacio y ejecuta. No equivale simplemente a jugar rápido.

- **Acelerar** puede impedir que el rival se reorganice, pero aumenta la incertidumbre si falta información.
- **Ralentizar** permite comprobar rutas y coordinar recursos, pero puede consumir el tiempo necesario para ejecutar.
- **Cambiar el tempo** es útil cuando una nueva condición altera el coste de esperar o actuar.

El ritmo correcto es el que mantiene una condición de victoria viable.

## 5. Adaptación mid-round
El plan inicial es una hipótesis operativa, no una promesa. Debe revisarse si se pierde un recurso esencial, una ruta queda bloqueada o expuesta, se confirma una posición rival inesperada, aparece una ventaja que cambia prioridades o el tiempo restante ya no permite el plan original.

Una llamada de adaptación debe incluir: qué ha cambiado, qué significa y cuál es la siguiente acción.

## 6. Riesgo y recompensa
Evalúa una opción con cuatro preguntas: qué beneficio concreto puede producir, qué probabilidad y gravedad tiene el fallo, qué recursos o posiciones se pierden si falla y si existe una alternativa con menor coste.

No necesitas calcular porcentajes inventados. Una clasificación cualitativa —bajo, medio, alto— es válida si explicas la evidencia.

## 7. Decisiones con ventaja numérica
Con ventaja numérica, evita regalar enfrentamientos aislados. Mantén apoyo, reduce rutas de sorpresa y obliga al rival a resolver varios problemas. Pero no confundas paciencia con pasividad: el tiempo puede favorecer al equipo que tiene que ejecutar.

Con desventaja numérica, busca simplificar el problema: aislar un enfrentamiento, recuperar información, crear una ruta inesperada o forzar al rival a separarse. No hay una obligación de buscar un duelo inmediato.

## 8. Sesgos frecuentes
- **Sesgo retrospectivo:** creer que el resultado era obvio después de conocerlo.
- **Sesgo de confirmación:** buscar solo datos que apoyan el plan propio.
- **Falacia del coste hundido:** continuar una acción solo porque ya se invirtió tiempo o recursos.
- **Exceso de confianza:** tratar una hipótesis como un hecho.
- **Visión de túnel:** centrarse en una amenaza e ignorar otras rutas.

## 9. Plantilla de análisis
| Elemento | Registro |
|---|---|
| Estado | Tiempo, jugadores, objetivo y recursos |
| Hechos | Datos confirmados |
| Incertidumbre | Lo que no se sabe |
| Opciones | Dos o más acciones viables |
| Coste | Riesgos y recursos de cada opción |
| Decisión | Acción elegida y motivo |
| Revisión | Qué cambió y qué se aprendió |

## 10. Preguntas de examen
1. ¿Por qué el resultado no determina por sí solo la calidad de una decisión?
2. Define coste de oportunidad.
3. Diferencia acelerar y jugar sin información.
4. Enumera tres activadores para adaptar un plan.
5. Explica dos sesgos que afectan al análisis de VOD.`,
en:`# 1. Decision-making is not guessing
A good decision does not guarantee a good outcome. A poor decision may succeed by chance. Decision quality must be assessed using information available at the time, real alternatives and accepted risks.

Separate facts, assumptions, options, costs, criteria and outcomes. Never use the result to pretend the player could know the future.

## 2. Decision cycle
Use a short cycle: **Observe, Orient, Decide, Act, Review.** It should not become a meeting during a match. In-game evaluation must be quick and proportional to urgency.

## 3. Opportunity cost
Every action consumes time, position, attention, utility or safety. **Opportunity cost** is the best alternative given up when choosing an action.

## 4. Tempo
**Tempo** is the pace at which a team gathers information, takes space and executes. It is not simply playing fast. Accelerating can prevent the opponent reorganising but increases uncertainty when information is missing. Slowing down allows checks and coordination but may consume execution time.

## 5. Mid-round adaptation
The initial plan is an operational hypothesis, not a promise. Revisit it when an essential resource is lost, a route becomes blocked or exposed, an unexpected enemy position is confirmed, a new advantage changes priorities, or remaining time no longer supports the original plan.

An adaptation callout should state what changed, what it means and the next action.

## 6. Risk and reward
Ask what benefit an option can produce, how likely and severe failure is, what resources or positions are lost if it fails, and whether a lower-cost alternative exists. Do not invent percentages.

## 7. Decisions with a man advantage
With a man advantage, avoid isolated fights, maintain support and reduce surprise routes. Patience is not passivity: time may favour the team that must execute.

With a disadvantage, simplify the problem: isolate an engagement, recover information, create an unexpected route or force the opponent to split.

## 8. Common biases
Hindsight bias, confirmation bias, sunk-cost fallacy, overconfidence and tunnel vision.

## 9. Analysis template
Record round state, confirmed facts, uncertainty, viable options, costs, chosen decision and review.

## 10. Exam questions
1. Why does the outcome alone not determine decision quality?
2. Define opportunity cost.
3. Distinguish accelerating from playing without information.
4. Name three triggers for adapting a plan.
5. Explain two biases that affect VOD analysis.`},
{id:'VOD-01',area:{en:'Analysis and coaching',es:'Análisis y coaching'},title:{en:'VOD review, deliberate practice and feedback',es:'Revisión VOD, práctica deliberada y feedback'},level:{en:'Champion · Analysis method',es:'Champion · Método de análisis'},minutes:45,es:`# 1. Qué es una revisión VOD
Una revisión VOD estudia una grabación para comprender decisiones, coordinación y ejecución. No debe convertirse en una búsqueda de culpables ni en una recopilación de errores mecánicos sin contexto.

El objetivo es encontrar **conductas observables que puedan modificarse** y diseñar una práctica que permita comprobar la mejora.

## 2. Hecho, interpretación y recomendación
Separa siempre tres niveles:
- **Hecho:** lo que aparece en la grabación. Ejemplo: «el jugador cruza la puerta sin detenerse».
- **Interpretación:** explicación posible. Ejemplo: «quizá no comprobó el ángulo».
- **Recomendación:** cambio que se puede probar. Ejemplo: «antes de cruzar, identifica el ángulo y decide qué cobertura lo protege».

No presentes una interpretación como si fuera visible en el vídeo. Si no puedes comprobar una intención, no la atribuyas.

## 3. Método de revisión por punto de decisión
1. Selecciona una ronda y define qué quieres estudiar.
2. Reproduce hasta justo antes de una decisión relevante.
3. Pausa y registra hechos, información disponible, tiempo y recursos.
4. Enumera al menos dos opciones viables.
5. Evalúa riesgos y beneficio esperado.
6. Reproduce la acción y observa el resultado.
7. Identifica la primera decisión controlable que pudo cambiar.
8. Formula una acción correctiva entrenable.

Revisa el momento anterior al error visible. La causa puede encontrarse varios segundos antes, cuando se perdió información, se eligió una ruta o no se comunicó una amenaza.

## 4. Calidad de una evidencia
Una observación útil debe incluir marca temporal, jugador o rol implicado, contexto de ronda, conducta visible, consecuencia observable, nivel de certeza y acción de mejora.

Evita afirmaciones como «siempre juega mal» o «no tiene confianza». Sustitúyelas por una conducta concreta y una muestra verificable.

## 5. Práctica deliberada
La práctica deliberada tiene un objetivo específico, condiciones repetibles, dificultad adecuada, feedback y revisión. Jugar muchas partidas no garantiza mejorar una habilidad concreta.

Una sesión eficaz define una conducta objetivo, elige un ejercicio que la provoque, mantiene constantes las variables que no quiere evaluar, registra el resultado con un criterio observable, repite con feedback y comprueba la transferencia a una partida real.

Ejemplo: «mejorar el pre-aim» es demasiado amplio. «Colocar la mira antes de cruzar tres puertas de una ruta concreta y registrar las correcciones necesarias» es entrenable.

## 6. Feedback de calidad
El feedback debe ser específico, oportuno, accionable, proporcional y verificable.

Una estructura útil: situación → conducta observada → efecto → alternativa → ejercicio.

## 7. Rúbrica de evaluación
| Nivel | Descripción |
|---|---|
| 1 · Inicial | La conducta no aparece o no se comprende el objetivo |
| 2 · En desarrollo | Aparece con ayuda o de forma inconsistente |
| 3 · Competente | Se ejecuta correctamente en situaciones conocidas |
| 4 · Avanzado | Se adapta a cambios de información y presión |
| 5 · Consistente | Se repite y se explica con evidencia en contextos distintos |

La rúbrica mide la conducta definida, no el valor personal del jugador.

## 8. Errores de análisis
Juzgar una decisión por el resultado final, analizar sin pausar antes de la acción, no considerar la información disponible, proponer soluciones vagas, cambiar demasiadas variables durante una práctica y confundir una muestra pequeña con un patrón estable.

## 9. Preguntas de examen
1. Diferencia hecho, interpretación y recomendación.
2. ¿Por qué se pausa antes del punto de decisión?
3. Define práctica deliberada.
4. Escribe feedback accionable sobre una conducta observable.
5. ¿Qué diferencia un error aislado de un patrón?`,
en:`# 1. What a VOD review is
A VOD review studies a recording to understand decisions, coordination and execution. It should not become a search for blame or a list of mechanical mistakes without context.

The goal is to find **observable behaviours that can change** and design practice that tests improvement.

## 2. Fact, interpretation and recommendation
Separate fact (what the recording shows), interpretation (a possible explanation) and recommendation (a change that can be tested). Never present an interpretation as visible evidence. If intent cannot be verified, do not attribute it.

## 3. Decision-point review
Choose a round and learning question. Pause just before a relevant decision. Record facts, available information, time and resources. List at least two viable options. Assess risks and expected benefit. Watch the action and result. Identify the earliest controllable decision and create a trainable corrective action.

Review the moment before the visible mistake. The cause may be earlier, when information was lost, a route was chosen or a threat was not communicated.

## 4. Evidence quality
A useful observation includes timestamp, player or role, round context, visible behaviour, observable consequence, confidence and improvement action. Avoid broad claims; use a specific behaviour and verifiable sample.

## 5. Deliberate practice
Deliberate practice has a specific objective, repeatable conditions, appropriate difficulty, feedback and review. Playing many matches does not guarantee improvement in a specific skill.

Define a target behaviour, choose a drill, control irrelevant variables, record an observable criterion, repeat with feedback and test transfer into a real match.

## 6. Quality feedback
Feedback should be specific, timely, actionable, proportional and verifiable. Useful structure: situation → observed behaviour → effect → alternative → drill.

## 7. Assessment rubric
| Level | Description |
|---|---|
| 1 · Initial | Behaviour is absent or objective is unclear |
| 2 · Developing | Appears with help or inconsistently |
| 3 · Competent | Correct in familiar situations |
| 4 · Advanced | Adapts to changing information and pressure |
| 5 · Consistent | Repeated and supported by evidence across contexts |

The rubric measures the defined behaviour, not the player's personal worth.

## 8. Analysis mistakes
Judging by final outcome, failing to pause before the decision, ignoring available information, giving vague solutions, changing too many variables and treating a small sample as a stable pattern.

## 9. Exam questions
1. Distinguish fact, interpretation and recommendation.
2. Why pause before the decision point?
3. Define deliberate practice.
4. Write actionable feedback on an observable behaviour.
5. What distinguishes an isolated error from a pattern?`},
{id:'COACH-01',area:{en:'Coach academy',es:'Academia de entrenadores'},title:{en:'Teaching method, lesson design and assessment',es:'Método de enseñanza, diseño de clases y evaluación'},level:{en:'Professional · Instructor pathway',es:'Professional · Itinerario docente'},minutes:40,es:`# 1. Enseñar no es solo explicar
Un instructor debe conseguir que el alumno comprenda, practique y demuestre una competencia. Una explicación larga no garantiza aprendizaje. La formación debe conectar objetivos, teoría, demostración, práctica y evaluación.

## 2. Objetivos de aprendizaje
Un objetivo debe describir una conducta que pueda observarse. Evita «entender mejor los mapas». Utiliza «dibujar dos rutas hacia un objetivo y justificar el riesgo de cada una».

Un objetivo sólido contiene un verbo observable, un contenido concreto, una condición o contexto y un criterio de éxito.

## 3. Estructura de una clase
1. **Apertura:** presenta el objetivo y por qué importa.
2. **Activación:** pregunta qué sabe ya el alumno.
3. **Teoría:** explica conceptos y vocabulario.
4. **Demostración:** muestra cómo se aplica el método.
5. **Práctica guiada:** el alumno lo intenta con apoyo.
6. **Práctica autónoma:** repite sin ayuda inmediata.
7. **Evaluación:** recoge evidencia del aprendizaje.
8. **Cierre:** resume, corrige dudas y define el siguiente paso.

La duración depende del contenido y del nivel. Es preferible una clase con una competencia demostrable que una sesión larga con muchos conceptos sin práctica.

## 4. Evaluación formativa y sumativa
- **Formativa:** ocurre durante el aprendizaje y ayuda a corregir el proceso.
- **Sumativa:** valora el nivel alcanzado al final de una unidad o curso.

Combina preguntas teóricas con tareas prácticas. Un alumno puede memorizar términos y no saber aplicarlos; también puede ejecutar una acción sin comprender cuándo conviene.

## 5. Diseño de preguntas
Una buena pregunta evalúa el objetivo, tiene una respuesta justificable y evita ambigüedades. Los distractores deben representar errores de razonamiento plausibles, no trampas lingüísticas.

Para preguntas situacionales, aporta suficiente contexto: tiempo, información, objetivo, recursos y posiciones conocidas. Si faltan datos, puede haber varias respuestas razonables; en ese caso, evalúa la justificación.

## 6. Feedback docente
Describe la evidencia antes de recomendar un cambio. Pregunta al alumno qué información utilizó, qué alternativas consideró y qué haría diferente. No conviertas una corrección táctica en un juicio personal.

## 7. Plan de sesión
| Apartado | Contenido |
|---|---|
| Competencia | Qué debe demostrar |
| Prerrequisitos | Qué necesita saber antes |
| Teoría | Conceptos y vocabulario |
| Demostración | Ejemplo paso a paso |
| Práctica | Actividad y repeticiones |
| Evidencia | Qué se observará o registrará |
| Criterio | Qué significa hacerlo bien |
| Refuerzo | Qué practicar después |

## 8. Ética y rigor
No inventes estadísticas, atribuyas intenciones sin evidencia ni presentes una preferencia personal como regla universal. Distingue doctrina estable, recomendación contextual y dato que depende del parche. Cita la fuente y fecha cuando uses datos variables.

## 9. Preguntas de examen
1. Formula un objetivo observable para una clase sobre control de mapa.
2. Diferencia evaluación formativa y sumativa.
3. ¿Qué debe incluir una pregunta situacional?
4. Diseña una rúbrica de cuatro niveles para una habilidad.
5. ¿Por qué el feedback debe describir primero la evidencia?`,
en:`# 1. Teaching is more than explaining
An instructor helps students understand, practise and demonstrate a competency. A long explanation does not guarantee learning. Training should connect objectives, theory, demonstration, practice and assessment.

## 2. Learning objectives
An objective describes observable behaviour. Avoid “understand maps better”. Use “draw two routes to an objective and justify the risk of each”. A strong objective includes an observable verb, specific content, context and success criterion.

## 3. Lesson structure
Opening, prior-knowledge activation, theory, demonstration, guided practice, independent practice, assessment and close. One demonstrable competency is better than many concepts without practice.

## 4. Formative and summative assessment
**Formative** assessment happens during learning and helps correct the process. **Summative** assessment measures achievement at the end of a unit or course.

Combine theory questions with practical tasks. A student may memorise terms without applying them, or execute an action without understanding when it is appropriate.

## 5. Question design
A good question tests the objective, has a justifiable answer and avoids ambiguity. Distractors should represent plausible reasoning errors, not language traps. Situational questions need enough context: time, information, objective, resources and known positions.

## 6. Instructor feedback
Describe evidence before recommending a change. Ask which information the student used, which alternatives were considered and what they would change. Do not turn tactical correction into a personal judgement.

## 7. Lesson plan
| Section | Content |
|---|---|
| Competency | What must be demonstrated |
| Prerequisites | Required prior knowledge |
| Theory | Concepts and vocabulary |
| Demonstration | Step-by-step example |
| Practice | Activity and repetitions |
| Evidence | What will be observed |
| Criterion | What good performance means |
| Reinforcement | What to practise next |

## 8. Ethics and rigour
Do not invent statistics, attribute intent without evidence or present personal preference as universal doctrine. Distinguish stable principles, contextual recommendations and patch-dependent facts. Cite sources and dates for changing data.

## 9. Exam questions
1. Write an observable objective for a map-control lesson.
2. Distinguish formative and summative assessment.
3. What should a situational question include?
4. Design a four-level rubric for a skill.
5. Why should feedback describe evidence first?`}
];


const lessonManualMap:Record<string,string>={
 'EDU-FND-001':'FND-01','EDU-FND-002':'FND-01','EDU-MEC-001':'FND-01','EDU-MEC-002':'FND-01','EDU-MEC-003':'FND-01',
 'EDU-MAP-001':'MAP-01','EDU-MAP-002':'MAP-01','EDU-UTL-001':'UTL-01',
 'EDU-TEAM-001':'COM-01','EDU-TEAM-002':'OPS-01','EDU-TEAM-003':'OPS-01',
 'EDU-ADV-001':'DEC-01','EDU-ADV-002':'DEC-01','EDU-ANL-001':'VOD-01','EDU-PER-001':'VOD-01',
 'EDU-SET-001':'FND-01','EDU-STR-001':'OPS-01','EDU-STR-002':'DEC-01','EDU-IGL-001':'COM-01','EDU-PRO-001':'COACH-01'
};
export function LessonStudyMaterial({lessonId,lang}:{lessonId:string;lang:Language}){
 const es=lang==='es';const manualId=lessonManualMap[lessonId]||'FND-01';const manual=manuals.find(x=>x.id===manualId)||manuals[0];
 const download=()=>{const title=manual.title[lang];const body=manual[lang];const blob=new Blob(['\\uFEFF# '+title+'\\n\\n'+body+'\\n\\n---\\nSiege Institute · Independent educational material'],{type:'text/markdown;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=manual.id.toLowerCase()+'-'+(es?'apuntes':'study-notes')+'.md';document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return <section className="lesson-study-material block"><div className="lesson-material-heading"><div><small>05 / {es?'DOCUMENTO DE ESTUDIO':'STUDY DOCUMENT'}</small><h2>{es?'Material teórico de esta lección':'Study material for this lesson'}</h2><p>{es?'Documento relacionado con el tema de la lección. Puedes leerlo aquí, imprimirlo o descargarlo.':'A related theory document for this lesson. Read it here, print it or download it.'}</p></div><span>{manual.id}</span></div>
  <div className="lesson-material-actions"><button type="button" onClick={()=>window.print()}>{es?'IMPRIMIR / GUARDAR PDF':'PRINT / SAVE PDF'}</button><button type="button" onClick={download}>{es?'DESCARGAR APUNTES .MD':'DOWNLOAD NOTES .MD'} ↓</button></div>
  <header className="manual-title"><small>{manual.level[lang]} · {manual.minutes} {es?'MINUTOS':'MINUTES'}</small><h3>{manual.title[lang]}</h3><p>{es?'Temario relacionado · teoría, aplicación y repaso':'Related course notes · theory, application and review'}</p></header>
  <div className="manual-body">{renderBody(manual[lang])}</div>
  <div className="lesson-material-foot"><span>{es?'También disponible en Apuntes teóricos, dentro de Academy.':'Also available in Study manuals inside Academy.'}</span></div>
 </section>;
}

function inline(text:string){return text.split(/(\*\*[^*]+\*\*)/g).map((part,i)=>part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part);}
function renderBody(source:string){
 const lines=source.split('\n');const out:React.ReactNode[]=[];let i=0;
 while(i<lines.length){const line=lines[i].trim();if(!line){i++;continue;}
  if(line.startsWith('|')){const rows:string[][]=[];while(i<lines.length&&lines[i].trim().startsWith('|')){const row=lines[i].trim().split('|').slice(1,-1).map(x=>x.trim());if(!row.every(x=>/^:?-{3,}:?$/.test(x)))rows.push(row);i++;}if(rows.length){out.push(<div className="manual-table-wrap" key={'t'+i}><table className="manual-table"><thead><tr>{rows[0].map((x,j)=><th key={j}>{inline(x)}</th>)}</tr></thead><tbody>{rows.slice(1).map((r,j)=><tr key={j}>{r.map((x,k)=><td key={k}>{inline(x)}</td>)}</tr>)}</tbody></table></div>);}continue;}
  if(line.startsWith('# ')){out.push(<h2 key={i}>{inline(line.slice(2))}</h2>);i++;continue;}
  if(line.startsWith('## ')){out.push(<h3 key={i}>{inline(line.slice(3))}</h3>);i++;continue;}
  if(line.startsWith('### ')){out.push(<h4 key={i}>{inline(line.slice(4))}</h4>);i++;continue;}
  if(line.startsWith('- ')){const items:string[]=[];while(i<lines.length&&lines[i].trim().startsWith('- ')){items.push(lines[i].trim().slice(2));i++;}out.push(<ul key={'u'+i}>{items.map((x,j)=><li key={j}>{inline(x)}</li>)}</ul>);continue;}
  if(/^\d+\. /.test(line)){const items:string[]=[];while(i<lines.length&&/^\s*\d+\. /.test(lines[i])){items.push(lines[i].trim().replace(/^\d+\. /,''));i++;}out.push(<ol key={'o'+i}>{items.map((x,j)=><li key={j}>{inline(x)}</li>)}</ol>);continue;}
  out.push(<p key={i}>{inline(line)}</p>);i++;
 }
 return out;
}
export default function AcademyManuals({lang}:{lang:Language}){
 const es=lang==='es';const [selected,setSelected]=useState(manuals[0].id);const manual=manuals.find(x=>x.id===selected)||manuals[0];
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>manuals.filter(m=>(m.id+' '+m.area[lang]+' '+m.title[lang]+' '+m.level[lang]).toLowerCase().includes(query.toLowerCase())),[query,lang]);
 const download=()=>{const title=manual.title[lang];const body=manual[lang];const blob=new Blob(['\uFEFF# '+title+'\n\n'+body+'\n\n---\nSiege Institute · Independent educational material'],{type:'text/markdown;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=manual.id.toLowerCase()+'-'+(es?'apuntes':'study-notes')+'.md';document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return <div className="manuals-workspace">
  <aside className="manuals-index"><div className="manuals-index-head"><small>ACADEMY / STUDY MATERIAL</small><h3>{es?'Apuntes y temarios':'Study manuals'}</h3><p>{es?'Teoría para estudiar, consultar y preparar evaluaciones.':'Theory to study, reference and prepare for assessments.'}</p><input aria-label={es?'Buscar temarios':'Search manuals'} value={query} onChange={e=>setQuery(e.target.value)} placeholder={es?'Buscar materia…':'Search subject…'}/></div>
   <div className="manuals-list">{filtered.map(m=><button key={m.id} className={m.id===selected?'active':''} onClick={()=>setSelected(m.id)}><small>{m.id} · {m.level[lang]}</small><b>{m.title[lang]}</b><span>{m.minutes} {es?'min de lectura':'min read'}</span></button>)}</div>
  </aside>
  <article className="manual-reader">
   <div className="manual-reader-toolbar"><span>{manual.id} / {manual.area[lang].toUpperCase()}</span><div><button onClick={()=>window.print()}>{es?'IMPRIMIR / PDF':'PRINT / PDF'}</button><button className="manual-download" onClick={download}>{es?'DESCARGAR .MD':'DOWNLOAD .MD'} ↓</button></div></div>
   <header className="manual-title"><small>{manual.level[lang]} · {manual.minutes} {es?'MINUTOS':'MINUTES'}</small><h2>{manual.title[lang]}</h2><p>{es?'Documento de estudio · teoría, aplicación y repaso':'Study document · theory, application and review'}</p></header>
   <div className="manual-body">{renderBody(manual[lang])}</div>
   <footer className="manual-end"><b>{es?'Fin del temario':'End of study manual'}</b><span>{es?'Repasa las preguntas y demuestra los conceptos en una situación práctica.':'Review the questions and demonstrate the concepts in a practical situation.'}</span></footer><section className="manual-sources"><h3>{es?'Fuentes oficiales y consulta':'Official references'}</h3><p>{es?'La teoría táctica de estos apuntes es formativa. Los datos de mapas, operadores, dispositivos y equilibrio deben verificarse con la versión vigente.':'The tactical theory in these notes is educational. Map, Operator, device and balance details must be checked against the current game build.'}</p><ul><li><a href="https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps" target="_blank" rel="noreferrer">{es?'Guías oficiales de mapas de Ubisoft':'Ubisoft official map guides'}</a></li><li><a href="https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators" target="_blank" rel="noreferrer">{es?'Directorio oficial de operadores y especialidades':'Official Operator directory and specialties'}</a></li><li><a href="https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/discover" target="_blank" rel="noreferrer">{es?'Información oficial sobre Siege y sus modos':'Official Siege and game-mode overview'}</a></li></ul></section>
  </article>
 </div>;
}
