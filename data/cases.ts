/* ============================================================
   Case studies. Every fact here comes from Elpidio's own project
   write-ups (v2 site data), the project screenshots in /public,
   or the code and commit history of the linked repositories.
   Targets are labelled as targets. Sections with no documented
   information are left out instead of filled in.
   ============================================================ */
import type { EgoId, L } from './game';

const GH = 'https://github.com/ElpidioG/';

export type DNode = { id: string; label: string | L; sub?: string | L; x: number; y: number; kind?: 'person' | 'client' | 'server' | 'data' | 'ext' | 'ci' };
export type DEdge = [string, string, (string | L)?];
export type Diagram = { title: L; h: number; nodes: DNode[]; edges: DEdge[] };
export type Shot = { src: string; w: number; h: number; alt: L };
export type Metric = { v: string; k: L; note?: L };
export type Col = [string, string, ('pk' | 'fk' | 'uq')?, string?]; // name, type, key, references
export type Table = { name: string; cols: Col[] };
export type Endpoint = [string, string, L];                         // method, path, what it does
export type Case = {
  id: string; ego: EgoId; title: string | L; kicker: L; summary: L;
  role: L; team?: L; year: string; status?: L;
  stack: string[]; links: [string | L, string][];
  problem: L; objectives: L[];
  research?: { intro: L; points: L[] };
  contributions: L[];
  solution: L[];
  architecture: { intro: L; diagram: Diagram; details: L[] };
  schema?: { intro: L; tables: Table[] };
  api?: { intro: L; groups: { name: string; eps: Endpoint[] }[]; sample?: { title: L; code: string } };
  decisions: { d: L; why: L }[];
  next?: L[];
  results: { metrics?: Metric[]; points: L[] };
  shots?: Shot[];
  note?: L;
};

export const CASE_UI = {
  back: { en: 'Back', es: 'Volver' },
  caseStudy: { en: 'Case study', es: 'Caso de estudio' },
  read: { en: 'Read the case study', es: 'Leer el caso de estudio' },
  role: { en: 'My role', es: 'Mi rol' },
  team: { en: 'Team', es: 'Equipo' },
  year: { en: 'Year', es: 'Año' },
  status: { en: 'Status', es: 'Estado' },
  stack: { en: 'Technologies', es: 'Tecnologías' },
  problem: { en: 'Problem and objectives', es: 'Problema y objetivos' },
  research: { en: 'Research and discovery', es: 'Investigación y descubrimiento' },
  contributions: { en: 'My role and contributions', es: 'Mi rol y aportes' },
  solution: { en: 'Solution', es: 'Solución' },
  architecture: { en: 'Architecture and implementation', es: 'Arquitectura e implementación' },
  decisions: { en: 'Challenges and technical decisions', es: 'Retos y decisiones técnicas' },
  results: { en: 'Results and outcomes', es: 'Resultados' },
  schema: { en: 'Database schema', es: 'Esquema de base de datos' },
  api: { en: 'API reference', es: 'Referencia de la API' },
  improve: { en: 'What I would improve next', es: 'Qué mejoraría después' },
  pending: { en: 'In progress: results, screenshots and measurements will be added here as the project is completed.', es: 'En progreso: los resultados, capturas y mediciones se agregarán aquí a medida que el proyecto avance.' },
  mine: { en: 'My part in a team project', es: 'Mi parte en un proyecto de equipo' },
  refs: { en: 'references', es: 'referencia a' },
  screens: { en: 'Screens', es: 'Pantallas' },
  prev: { en: 'Previous case', es: 'Caso anterior' },
  next: { en: 'Next case', es: 'Siguiente caso' },
  links: { en: 'Links', es: 'Enlaces' },
  why: { en: 'Why', es: 'Por qué' },
  all: { en: 'All case studies', es: 'Todos los casos' },
  loading: { en: 'Loading image…', es: 'Cargando imagen…' },
};

/* Order shown to recruiters: engineering first. */
export const FEATURED_ORDER = ['buygo', 'crudcxc', 'unapec', 'biolab', 'portfolio', 'sri', 'bleu'];
export const casesForRecruiters = () => FEATURED_ORDER.map(id => CASES_FULL.find(c => c.id === id)!).filter(Boolean).concat(CASES_FULL.filter(c => !FEATURED_ORDER.includes(c.id)));

export const CASES_FULL: Case[] = [
  /* ---------------- UNAPEC · NetAPEC (thesis) ----------------
     Every technical fact below comes from the team thesis
     "Networking NetAPEC" (UNAPEC, 2026): Chapter IV analysis and
     high-level design. It is a design, not a built system. */
  {
    id: 'unapec', ego: 'pixel', title: 'NetAPEC · UNAPEC', year: '2026',
    kicker: { en: 'Capstone thesis · system design + Node.js / PostgreSQL API', es: 'Tesis de grado · diseño de sistemas + API en Node.js / PostgreSQL' },
    summary: {
      en: 'My Software Engineering capstone: the analysis and design of NetAPEC, a networking app for UNAPEC’s engineering faculty that connects students, alumni and teachers for jobs, mentoring, events and messaging. Requirements, data model, data warehouse, REST API services and a three-layer cloud architecture.',
      es: 'Mi tesis de Ingeniería de Software: el análisis y diseño de NetAPEC, una app de networking para la facultad de ingeniería de UNAPEC que conecta estudiantes, egresados y docentes para empleos, mentorías, eventos y mensajería. Requisitos, modelo de datos, data warehouse, servicios de API REST y una arquitectura en la nube de tres capas.',
    },
    role: { en: 'Co-author · system analysis and design', es: 'Coautor · análisis y diseño del sistema' },
    team: { en: 'Thesis team of three: Christina Santana, Félix Guzmán and me. We worked on every deliverable together.', es: 'Equipo de tesis de tres: Christina Santana, Félix Guzmán y yo. Trabajamos juntos en cada entregable.' },
    status: { en: 'Designed in full; authentication and profiles services built and tested. The other five services are not built yet.', es: 'Diseñado completo; servicios de autenticación y perfiles construidos y probados. Los otros cinco servicios aún no están construidos.' },
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'bcrypt', 'zod', 'Jest', 'Supertest', 'GitHub Actions', 'OpenAPI / Swagger', 'React Native', 'Firebase Cloud Messaging', 'Azure', 'UML', 'Figma'],
    links: [['Repo', GH + 'netapec-api']],
    problem: {
      en: 'UNAPEC engineering students had no institutional channel to reach alumni, mentors and job openings, and the university had no structured data on how its graduates find work. The thesis scopes the analysis and design of a mobile networking platform that closes both gaps.',
      es: 'Los estudiantes de ingeniería de UNAPEC no tenían un canal institucional para llegar a egresados, mentores y vacantes, y la universidad no tenía datos estructurados de cómo sus egresados consiguen empleo. La tesis abarca el análisis y diseño de una plataforma móvil de networking que cierra ambas brechas.',
    },
    objectives: [
      { en: 'Specify the system: vision and scope, functional and non-functional requirements, use cases.', es: 'Especificar el sistema: visión y alcance, requisitos funcionales y no funcionales, casos de uso.' },
      { en: 'Design the data layer: entity-relationship model, data dictionary and an institutional data warehouse.', es: 'Diseñar la capa de datos: modelo entidad-relación, diccionario de datos y un data warehouse institucional.' },
      { en: 'Design the service and cloud architecture the app would run on.', es: 'Diseñar la arquitectura de servicios y en la nube sobre la que correría la app.' },
    ],
    research: {
      intro: { en: 'Requirements came from surveys of the four groups that would use the app.', es: 'Los requisitos salieron de encuestas a los cuatro grupos que usarían la app.' },
      points: [
        { en: '164 students, most of them in Software Engineering.', es: '164 estudiantes, la mayoría de Ingeniería de Software.' },
        { en: '24 alumni, 8 teachers and 3 administrative staff.', es: '24 egresados, 8 docentes y 3 miembros del personal administrativo.' },
        { en: 'Benchmark of existing platforms: ZeeMee and LinkedIn.', es: 'Benchmark de plataformas existentes: ZeeMee y LinkedIn.' },
      ],
    },
    contributions: [
      { en: 'Co-wrote the specification: 14 functional requirements, 17 non-functional requirements (for example, responses under 3 seconds) and 15 use cases across four actors.', es: 'Coescribí la especificación: 14 requisitos funcionales, 17 no funcionales (por ejemplo, respuestas en menos de 3 segundos) y 15 casos de uso con cuatro actores.' },
      { en: 'Co-designed the data layer: ER and class diagrams, the data dictionary and a star-schema data warehouse with 6 fact tables and 9 dimensions, fed by an ETL process.', es: 'Codiseñé la capa de datos: diagramas ER y de clases, el diccionario de datos y un data warehouse en estrella con 6 tablas de hechos y 9 dimensiones, alimentado por un proceso ETL.' },
      { en: 'Co-designed the REST API (seven services) and the three-layer cloud architecture, plus sequence diagrams and high-fidelity mobile mockups in Figma.', es: 'Codiseñé la API REST (siete servicios) y la arquitectura en la nube de tres capas, además de diagramas de secuencia y mockups móviles de alta fidelidad en Figma.' },
      { en: 'After graduating, built the first two services myself: authentication and profiles in Node.js, Express and PostgreSQL, following the thesis data dictionary, with 33 integration tests and CI.', es: 'Después de graduarme construí yo mismo los dos primeros servicios: autenticación y perfiles en Node.js, Express y PostgreSQL, siguiendo el diccionario de datos de la tesis, con 33 pruebas de integración y CI.' },
    ],
    solution: [
      { en: 'Four roles: students, alumni, teachers and administrators. Administrators enable accounts through the institutional email; teachers and alumni publish jobs and mentoring; students apply.', es: 'Cuatro roles: estudiantes, egresados, docentes y administradores. Los administradores habilitan cuentas con el correo institucional; docentes y egresados publican vacantes y mentorías; los estudiantes aplican.' },
      { en: 'Core features from the requirements: professional profiles, connection requests, contact search, messaging and groups, events with registration, job postings with applications, and mentoring.', es: 'Funciones clave de los requisitos: perfiles profesionales, solicitudes de conexión, búsqueda de contactos, mensajería y grupos, eventos con registro, vacantes con postulación y mentorías.' },
    ],
    architecture: {
      intro: { en: 'A three-layer design: a React Native client, a Node.js + Express REST API, and PostgreSQL, hosted on Azure, with Firebase Cloud Messaging for push notifications. Operational data feeds a separate data warehouse through ETL.', es: 'Un diseño de tres capas: un cliente en React Native, una API REST en Node.js + Express y PostgreSQL, alojados en Azure, con Firebase Cloud Messaging para notificaciones push. Los datos operacionales alimentan un data warehouse aparte mediante ETL.' },
      diagram: {
        title: { en: 'NetAPEC: three-layer cloud architecture (designed)', es: 'NetAPEC: arquitectura en la nube de tres capas (diseño)' }, h: 470,
        nodes: [
          { id: 'u', label: { en: 'Students · alumni · teachers · admins', es: 'Estudiantes · egresados · docentes · admins' }, x: 130, y: 90, kind: 'person' },
          { id: 'm', label: { en: 'Mobile app', es: 'App móvil' }, sub: 'React Native · Android + iOS', x: 430, y: 90, kind: 'client' },
          { id: 'a', label: 'REST API', sub: { en: 'Node.js + Express · Azure App Service', es: 'Node.js + Express · Azure App Service' }, x: 800, y: 90, kind: 'server' },
          { id: 'f', label: 'Firebase Cloud Messaging', sub: { en: 'push notifications', es: 'notificaciones push' }, x: 430, y: 250, kind: 'ext' },
          { id: 'd', label: 'PostgreSQL', sub: { en: 'operational data · Azure Database', es: 'datos operacionales · Azure Database' }, x: 800, y: 250, kind: 'data' },
          { id: 'w', label: 'Data warehouse', sub: { en: '6 facts · 9 dimensions', es: '6 hechos · 9 dimensiones' }, x: 800, y: 400, kind: 'data' },
        ],
        edges: [['u', 'm'], ['m', 'a', 'HTTPS · JSON'], ['a', 'd'], ['a', 'f'], ['f', 'm'], ['d', 'w', 'ETL']],
      },
      details: [
        { en: 'Seven API services: authentication (register, login, token management with institutional credentials), profiles, networking (send and accept connection requests, contacts), mentoring, events, job postings (publish, apply, track) and messaging (messages, groups, history).', es: 'Siete servicios de API: autenticación (registro, inicio de sesión y manejo de tokens con credenciales institucionales), perfiles, networking (enviar y aceptar solicitudes, contactos), mentorías, eventos, vacantes (publicar, aplicar, seguimiento) y mensajería (mensajes, grupos, historial).' },
        { en: 'API documented with Swagger and tested with Postman; delivery planned on Azure DevOps Pipelines.', es: 'API documentada con Swagger y probada con Postman; entrega planificada en Azure DevOps Pipelines.' },
        { en: 'ETL extracts users, connections, messages, applications, events and mentoring from the operational database, cleans and deduplicates them, and loads them into the warehouse so the university can track graduate employment.', es: 'El ETL extrae usuarios, conexiones, mensajes, postulaciones, eventos y mentorías de la base operacional, los limpia y deduplica, y los carga en el warehouse para que la universidad pueda medir la empleabilidad de sus egresados.' },
      ],
    },
    schema: {
      intro: { en: 'The data warehouse fact tables, as specified in the thesis (field names as designed; data types were not part of this phase). Dimensions: DimUsuario, DimCarrera, DimRol, DimTiempo, DimEvento, DimVacante, DimMentoria, DimGrupo, DimEstado.', es: 'Las tablas de hechos del data warehouse, como se especificaron en la tesis (nombres de campos del diseño; los tipos de datos no eran parte de esta fase). Dimensiones: DimUsuario, DimCarrera, DimRol, DimTiempo, DimEvento, DimVacante, DimMentoria, DimGrupo, DimEstado.' },
      tables: [
        { name: 'FactConexiones', cols: [['idConexionFact', '', 'pk'], ['idTiempo', '', 'fk', 'DimTiempo'], ['idUsuarioSolicitador', '', 'fk', 'DimUsuario'], ['idUsuarioReceptor', '', 'fk', 'DimUsuario'], ['idEstado', '', 'fk', 'DimEstado'], ['cantidadSolicitudes', ''], ['cantidadAceptados', ''], ['cantidadRechazados', '']] },
        { name: 'FactVacantes', cols: [['idPostulacionFact', '', 'pk'], ['idTiempo', '', 'fk', 'DimTiempo'], ['idVacanteDW', '', 'fk', 'DimVacante'], ['idUsuarioPostulante', '', 'fk', 'DimUsuario'], ['idUsuarioPublicador', '', 'fk', 'DimUsuario'], ['idEstado', '', 'fk', 'DimEstado'], ['cantidadPostulante', '']] },
        { name: 'FactEventos', cols: [['idInteraccionEvento', '', 'pk'], ['idEvento', '', 'fk', 'DimEvento'], ['idUsuario', '', 'fk', 'DimUsuario'], ['idTiempo', '', 'fk', 'DimTiempo'], ['tipoInteraccion', ''], ['cantidadInteracciones', '']] },
        { name: 'FactMentorias', cols: [['idMentoria', '', 'pk'], ['idMentor', '', 'fk', 'DimUsuario'], ['idMentorado', '', 'fk', 'DimUsuario'], ['idTiempo', '', 'fk', 'DimTiempo'], ['estadoMentoria', '']] },
        { name: 'FactMensajes', cols: [['idMensajeFact', '', 'pk'], ['idUsuarioEmisor', '', 'fk', 'DimUsuario'], ['idUsuarioReceptor', '', 'fk', 'DimUsuario'], ['idTiempo', '', 'fk', 'DimTiempo'], ['cantidadMensajes', '']] },
        { name: 'FactGrupos', cols: [['idGrupoMiembroFact', '', 'pk'], ['idTiempo', '', 'fk', 'DimTiempo'], ['idGrupoDW', '', 'fk', 'DimGrupo'], ['idUsuario', '', 'fk', 'DimUsuario'], ['cantidadMiembros', '']] },
      ],
    },
    decisions: [
      { d: { en: 'React Native for one cross-platform client', es: 'React Native para un solo cliente multiplataforma' }, why: { en: 'One codebase for Android and iOS keeps a small team’s scope realistic.', es: 'Un solo código para Android e iOS mantiene realista el alcance de un equipo pequeño.' } },
      { d: { en: 'Three layers behind a REST API', es: 'Tres capas detrás de una API REST' }, why: { en: 'Separating presentation, business logic and data keeps each part maintainable and lets services be added without touching the others.', es: 'Separar presentación, lógica de negocio y datos mantiene cada parte mantenible y permite agregar servicios sin tocar los demás.' } },
      { d: { en: 'Institutional email as the identity check', es: 'Correo institucional como verificación de identidad' }, why: { en: 'Only real UNAPEC members get in, and it is the integration point with the university’s systems.', es: 'Solo entran miembros reales de UNAPEC, y es el punto de integración con los sistemas de la universidad.' } },
      { d: { en: 'A separate data warehouse', es: 'Un data warehouse aparte' }, why: { en: 'Analytics on connections, applications and mentoring run on a star schema instead of loading the operational database.', es: 'La analítica de conexiones, postulaciones y mentorías corre sobre un esquema en estrella en vez de cargar la base operacional.' } },
    ],
    results: {
      metrics: [
        { v: '14 / 17', k: { en: 'Functional / non-functional requirements', es: 'Requisitos funcionales / no funcionales' } },
        { v: '15', k: { en: 'Use cases, 4 actors', es: 'Casos de uso, 4 actores' } },
        { v: '2 / 7', k: { en: 'API services built / designed', es: 'Servicios de API construidos / diseñados' } },
        { v: '33', k: { en: 'Integration tests in CI', es: 'Pruebas de integración en CI' } },
        { v: '199', k: { en: 'Survey responses', es: 'Respuestas de encuestas' }, note: { en: '164 students, 24 alumni, 8 teachers, 3 staff', es: '164 estudiantes, 24 egresados, 8 docentes, 3 administrativos' } },
      ],
      points: [
        { en: 'Delivered: vision and scope, SRS, data dictionary, ER and class diagrams, data warehouse schema, use-case and sequence diagrams, cloud and API architecture, and high-fidelity mobile mockups.', es: 'Entregado: visión y alcance, SRS, diccionario de datos, diagramas ER y de clases, esquema del data warehouse, diagramas de casos de uso y de secuencia, arquitectura en la nube y de la API, y mockups móviles de alta fidelidad.' },
        { en: 'The thesis covered analysis and design only. The built slice (netapec-api) implements RF-01, RF-02, RF-03, RF-06 and use cases CUS-03 and CUS-04: admin-enabled accounts with institutional email, one-time activation, bcrypt passwords, JWT login, role checks, profile editing and member search.', es: 'La tesis cubrió solo análisis y diseño. La parte construida (netapec-api) implementa RF-01, RF-02, RF-03, RF-06 y los casos CUS-03 y CUS-04: cuentas habilitadas por un admin con correo institucional, activación de un solo uso, contraseñas con bcrypt, login con JWT, control de roles, edición de perfil y búsqueda de miembros.' },
        { en: '33 integration tests (Jest + Supertest) run against a real PostgreSQL database on every push with GitHub Actions. Personal data (national ID, phone, address, birth date) is visible only to the owner and admins.', es: '33 pruebas de integración (Jest + Supertest) corren contra PostgreSQL real en cada push con GitHub Actions. Los datos personales (cédula, teléfono, dirección, fecha de nacimiento) solo los ven el dueño y los admins.' },
      ],
    },
    next: [
      { en: 'Build the networking service next (connection requests, accept, contacts) on the same auth and schema.', es: 'Construir después el servicio de networking (solicitudes de conexión, aceptar, contactos) sobre la misma autenticación y esquema.' },
      { en: 'Send activation links by email and deploy the API to Azure App Service, as the design specifies.', es: 'Enviar los enlaces de activación por correo y desplegar la API en Azure App Service, como indica el diseño.' },
      { en: 'Add data types and indexes to the warehouse design, then prototype the ETL.', es: 'Agregar tipos de datos e índices al diseño del warehouse y luego prototipar el ETL.' },
    ],
    shots: [
      { src: '/work/unapec-screens.webp', w: 1400, h: 1064, alt: { en: 'NetAPEC login and home mockups', es: 'Mockups de inicio de sesión y home de NetAPEC' } },
      { src: '/work/unapec-messaging.webp', w: 1400, h: 949, alt: { en: 'Messaging and administrator mockups', es: 'Mockups de mensajería y administrador' } },
      { src: '/work/unapec-jobs-events.webp', w: 1400, h: 993, alt: { en: 'Jobs and events mockups', es: 'Mockups de empleos y eventos' } },
      { src: '/work/unapec-survey.webp', w: 1057, h: 587, alt: { en: 'Student survey results, 164 responses', es: 'Resultados de la encuesta, 164 respuestas' } },
    ],
  },

  /* ---------------- BLEU ---------------- */
  {
    id: 'bleu', ego: 'pixel', title: 'Bleu', year: '2023',
    kicker: { en: 'Banking app · alerts module · fintech', es: 'App bancaria · módulo de alertas · fintech' },
    summary: {
      en: 'A UX case study for the Bleu banking app: research into why users missed card dates, and a configurable Alerts module plus a visual refresh.',
      es: 'Un caso de UX para la app bancaria Bleu: investigación de por qué los usuarios olvidaban fechas de tarjeta, y un módulo de Alertas configurable más un refresh visual.',
    },
    role: { en: 'UX research + design', es: 'Investigación + diseño UX' },
    stack: ['Figma', 'User interviews', 'UML', 'Wireflows'],
    links: [],
    problem: {
      en: 'Many Bleu users forgot card cut-off dates and credit limits. That led to late payments and overspending, and eroded their sense of control over their money.',
      es: 'Muchos usuarios de Bleu olvidaban la fecha de corte y el límite de su tarjeta. Eso causaba pagos tardíos y sobregastos, y les quitaba control sobre su dinero.',
    },
    objectives: [
      { en: 'Research, plan and design an alerts module for the mobile app.', es: 'Investigar, planificar y diseñar un módulo de alertas para la app móvil.' },
      { en: 'Help users track their finances and raise overall satisfaction.', es: 'Ayudar a los usuarios a seguir sus finanzas y subir la satisfacción general.' },
    ],
    research: {
      intro: { en: 'Goal: understand the needs behind the negative feedback Bleu had received. A 5-day research sprint.', es: 'Meta: entender las necesidades detrás del feedback negativo que había recibido Bleu. Un sprint de investigación de 5 días.' },
      points: [
        { en: '8 interviews with customers who had submitted negative feedback.', es: '8 entrevistas con clientes que habían dejado feedback negativo.' },
        { en: 'Competitive analysis of 4 banking apps: CariBank, Skit, SafeX and FundsAid.', es: 'Análisis de 4 apps bancarias: CariBank, Skit, SafeX y FundsAid.' },
        { en: 'Finding: 60% of interviewees couldn’t tell a card’s cut-off date from its payment due date.', es: 'Hallazgo: el 60% no distinguía la fecha de corte de la fecha de pago.' },
        { en: 'Finding: none of the 4 competitor apps let users set up custom account alerts.', es: 'Hallazgo: ninguna de las 4 apps permitía alertas personalizadas.' },
        { en: 'Finding: users don’t feel capable of saving and rarely check their finances proactively.', es: 'Hallazgo: los usuarios no se sienten capaces de ahorrar y rara vez revisan sus finanzas por iniciativa propia.' },
      ],
    },
    contributions: [
      { en: 'Planned and ran the interviews and the competitive analysis.', es: 'Planifiqué y hice las entrevistas y el análisis de competencia.' },
      { en: 'Mapped the alert flow with a use-case and a UML diagram before touching UI.', es: 'Mapeé el flujo de alertas con un caso de uso y un diagrama UML antes de tocar la UI.' },
      { en: 'Built a wireflow to fit the new screens into the app’s existing structure.', es: 'Armé un wireflow para encajar las pantallas nuevas en la estructura existente.' },
      { en: 'Designed the Alerts module and refreshed the visual identity: logo, login and layout.', es: 'Diseñé el módulo de Alertas y refresqué la identidad visual: logo, login y layout.' },
    ],
    solution: [
      { en: 'An Alerts module with three kinds of reminder: card cut-off, payment due date and balance consumption.', es: 'Un módulo de Alertas con tres tipos de recordatorio: fecha de corte, fecha de pago y consumo de balance.' },
      { en: 'Each alert is configurable: how many days before (1, 3 or 5), priority (low, average, high) and a reminder the next day.', es: 'Cada alerta es configurable: cuántos días antes (1, 3 o 5), prioridad (baja, media, alta) y un recordatorio al día siguiente.' },
      { en: 'An alerts history, ordered by date, on each card.', es: 'Un historial de alertas por fecha en cada tarjeta.' },
    ],
    architecture: {
      intro: { en: 'The alert flow, as mapped in the use-case and UML work and shown in the final screens.', es: 'El flujo de alertas, como se mapeó en el caso de uso y el UML, y como aparece en las pantallas finales.' },
      diagram: {
        title: { en: 'Bleu alert flow', es: 'Flujo de alertas de Bleu' }, h: 300,
        nodes: [
          { id: 'u', label: { en: 'Card holder', es: 'Tarjetahabiente' }, x: 130, y: 150, kind: 'person' },
          { id: 's', label: { en: 'Set up alert', es: 'Configurar alerta' }, sub: { en: 'cut-off · due date · balance use', es: 'corte · pago · consumo' }, x: 380, y: 70, kind: 'client' },
          { id: 'r', label: { en: 'Alert rule', es: 'Regla de alerta' }, sub: { en: 'days before · priority', es: 'días antes · prioridad' }, x: 380, y: 230, kind: 'server' },
          { id: 'n', label: { en: 'Reminder', es: 'Recordatorio' }, sub: { en: '+ next-day follow-up', es: '+ recordatorio al día siguiente' }, x: 615, y: 150, kind: 'ext' },
          { id: 'h', label: { en: 'Alerts history', es: 'Historial de alertas' }, sub: { en: 'per card, by date', es: 'por tarjeta, por fecha' }, x: 865, y: 150, kind: 'data' },
        ],
        edges: [['u', 's'], ['s', 'r'], ['r', 'n'], ['n', 'h']],
      },
      details: [
        { en: 'Alerts sit in the app’s existing navigation (Home, Products, Goals, Budget, Support), reached from each card.', es: 'Las alertas viven en la navegación existente (Inicio, Productos, Metas, Presupuesto, Soporte), desde cada tarjeta.' },
      ],
    },
    decisions: [
      { d: { en: 'Flow before pixels', es: 'Primero el flujo, después los píxeles' }, why: { en: 'Mapping the use-case and UML first made the three alert types and their settings explicit before any screen was drawn.', es: 'Mapear el caso de uso y el UML primero dejó claros los tres tipos de alerta y sus ajustes antes de dibujar pantallas.' } },
      { d: { en: 'Name the two dates clearly', es: 'Nombrar claramente las dos fechas' }, why: { en: '60% of interviewees confused cut-off and due dates, so each gets its own alert and label.', es: 'El 60% confundía la fecha de corte y la de pago, así que cada una tiene su propia alerta y etiqueta.' } },
      { d: { en: 'Configurable instead of fixed reminders', es: 'Configurables en vez de fijos' }, why: { en: 'No competitor offered custom alerts; letting people choose the timing and priority was the gap.', es: 'Ningún competidor ofrecía alertas personalizadas; dejar elegir el momento y la prioridad era la oportunidad.' } },
    ],
    results: {
      metrics: [
        { v: '8', k: { en: 'Users interviewed', es: 'Usuarios entrevistados' } },
        { v: '4', k: { en: 'Competitors analyzed', es: 'Competidores analizados' } },
        { v: '-40%', k: { en: 'Negative feedback', es: 'Feedback negativo' }, note: { en: 'Target, not a measured result', es: 'Meta, no un resultado medido' } },
      ],
      points: [{ en: 'Delivered: research findings, use-case and UML diagram, wireflow, and high-fidelity screens for the alerts module and the refreshed identity.', es: 'Entregado: hallazgos de investigación, caso de uso y UML, wireflow y pantallas de alta fidelidad del módulo de alertas y la identidad refrescada.' }],
    },
    shots: [
      { src: '/work/bleu-intro.webp', w: 1400, h: 1107, alt: { en: 'Refreshed welcome and login screens', es: 'Pantallas de bienvenida y login refrescadas' } },
      { src: '/work/bleu-dashboard.webp', w: 1400, h: 1107, alt: { en: 'Dashboard and products', es: 'Dashboard y productos' } },
      { src: '/work/bleu-alerts.webp', w: 1400, h: 1107, alt: { en: 'Alert setup and alerts history', es: 'Configuración e historial de alertas' } },
    ],
  },

  /* ---------------- BUY&GO ---------------- */
  {
    id: 'buygo', ego: 'pixel', title: 'Buy&Go', year: '2025',
    kicker: { en: 'Full-stack purchasing system · .NET + React', es: 'Sistema de compras full-stack · .NET + React' },
    summary: {
      en: 'A purchasing system that runs from supplier to purchase order to accounting entry, and sends those entries to a separate accounting service.',
      es: 'Un sistema de compras que va del proveedor a la orden de compra y al asiento contable, y envía esos asientos a un servicio de contabilidad aparte.',
    },
    role: { en: 'Full-stack developer · top committer', es: 'Desarrollador full-stack · más commits' },
    team: { en: 'Team of 3 (with Felix Guzmán and Nicole Lerebours)', es: 'Equipo de 3 (con Felix Guzmán y Nicole Lerebours)' },
    stack: ['React', 'React Router', 'axios', 'Bootstrap', 'ASP.NET Core 8', 'Entity Framework Core', 'SQL Server', 'Swagger', 'GitHub Actions', 'Azure'],
    links: [['Frontend', GH + 'BuyAndGo_Frontend'], ['Backend', GH + 'BackEnd-SistemaCompra']],
    problem: {
      en: 'A purchasing department needs to manage suppliers, departments, items and units of measure, issue purchase orders, and record the accounting entries those purchases create, in a system that talks to the company’s accounting service.',
      es: 'Un departamento de compras necesita manejar proveedores, departamentos, artículos y unidades de medida, emitir órdenes de compra y registrar los asientos contables que generan, en un sistema que se comunica con el servicio de contabilidad.',
    },
    objectives: [
      { en: 'CRUD for every purchasing entity, behind a REST API.', es: 'CRUD para cada entidad de compras, detrás de una API REST.' },
      { en: 'Purchase orders with line items.', es: 'Órdenes de compra con detalle.' },
      { en: 'Validated accounting entries sent to the external accounting service.', es: 'Asientos contables validados y enviados al servicio de contabilidad externo.' },
    ],
    contributions: [
      { en: 'Set up CI/CD: the GitHub Actions workflow that builds the API and deploys it to Azure.', es: 'Monté el CI/CD: el workflow de GitHub Actions que compila la API y la despliega en Azure.' },
      { en: 'Configured the API: CORS for the frontend, Swagger, and moving the database to the cloud.', es: 'Configuré la API: CORS para el frontend, Swagger y el paso de la base de datos a la nube.' },
      { en: 'Built purchase orders end to end: controller, models and the React page.', es: 'Construí las órdenes de compra de punta a punta: controlador, modelos y la página en React.' },
      { en: 'Built the accounting-entries integration: validation, grouping and posting to the accounting service.', es: 'Construí la integración de asientos contables: validación, agrupación y envío al servicio de contabilidad.' },
    ],
    solution: [
      { en: 'React single-page app with one page per entity, a search filter, toasts and login/register.', es: 'SPA en React con una página por entidad, filtro de búsqueda, notificaciones y login/registro.' },
      { en: 'ASP.NET Core 8 Web API with a controller per entity and Swagger documentation.', es: 'Web API en ASP.NET Core 8 con un controlador por entidad y documentación Swagger.' },
      { en: 'Accounting entries validated on the server, grouped by purchase order and posted to the accounting service.', es: 'Asientos contables validados en el servidor, agrupados por orden de compra y enviados al servicio de contabilidad.' },
    ],
    architecture: {
      intro: { en: 'A classic three-tier app plus one external integration, deployed by a pipeline.', es: 'Una app clásica de tres capas más una integración externa, desplegada por un pipeline.' },
      diagram: {
        title: { en: 'Buy&Go architecture', es: 'Arquitectura de Buy&Go' }, h: 380,
        nodes: [
          { id: 'f', label: 'React SPA', sub: 'React Router · axios · Bootstrap', x: 150, y: 100, kind: 'client' },
          { id: 'api', label: 'ASP.NET Core 8 API', sub: { en: 'controller per entity · Swagger', es: 'controlador por entidad · Swagger' }, x: 500, y: 100, kind: 'server' },
          { id: 'db', label: 'SQL Server', sub: 'Entity Framework Core', x: 850, y: 100, kind: 'data' },
          { id: 'acc', label: { en: 'Accounting service', es: 'Servicio de contabilidad' }, sub: { en: 'auth · journal entries', es: 'auth · asientos' }, x: 500, y: 290, kind: 'ext' },
          { id: 'ci', label: 'GitHub Actions', sub: 'Azure Web App + API Management', x: 850, y: 290, kind: 'ci' },
        ],
        edges: [['f', 'api', 'REST'], ['api', 'db'], ['f', 'acc', { en: 'login', es: 'login' }], ['api', 'acc', { en: 'POST entries', es: 'POST asientos' }], ['ci', 'api', { en: 'deploy', es: 'deploy' }]],
      },
      details: [
        { en: 'The frontend reads the API address from an environment variable, so the same build points at local or cloud.', es: 'El frontend lee la dirección de la API de una variable de entorno, así el mismo build apunta a local o a la nube.' },
        { en: 'CORS only allows the known frontend origins.', es: 'CORS solo permite los orígenes conocidos del frontend.' },
        { en: 'Login and registration go through the accounting service’s authentication endpoints, so users share one account across both systems.', es: 'El login y el registro pasan por los endpoints de autenticación del servicio de contabilidad, así los usuarios usan una sola cuenta en ambos sistemas.' },
      ],
    },
    decisions: [
      { d: { en: 'Validate entries on the server', es: 'Validar asientos en el servidor' }, why: { en: 'Description, account, movement type and a positive amount are checked before anything leaves our system, so bad data never reaches accounting.', es: 'Descripción, cuenta, tipo de movimiento y monto positivo se validan antes de salir del sistema, así los datos malos nunca llegan a contabilidad.' } },
      { d: { en: 'Group entries by purchase order', es: 'Agrupar asientos por orden de compra' }, why: { en: 'The accounting service expects one entry per order with its debit and credit lines, so the API pairs them before posting.', es: 'El servicio de contabilidad espera un asiento por orden con sus líneas de débito y crédito, así que la API las empareja antes de enviar.' } },
      { d: { en: 'Pipeline from day one', es: 'Pipeline desde el primer día' }, why: { en: 'Every push to master builds and deploys the API to Azure, so the team always tested against the same environment.', es: 'Cada push a master compila y despliega la API en Azure, así el equipo siempre probaba contra el mismo ambiente.' } },
    ],
    schema: {
      intro: { en: 'Entity Framework Core code-first models over SQL Server: seven tables, from catalogs to purchase orders and the accounting entries they produce.', es: 'Modelos code-first de Entity Framework Core sobre SQL Server: siete tablas, de los catálogos a las órdenes de compra y los asientos contables que generan.' },
      tables: [
        { name: 'Tbl_Proveedores', cols: [['Id', 'int', 'pk'], ['Cedula_Rnc', 'string'], ['NombreComercial', 'string'], ['Estado', 'bool']] },
        { name: 'Tbl_Departamentos', cols: [['Id', 'int', 'pk'], ['Descripcion', 'string'], ['Estado', 'bool']] },
        { name: 'Tbl_UnidadesMedidas', cols: [['Id', 'int', 'pk'], ['Descripcion', 'string'], ['Estado', 'bool']] },
        { name: 'Tbl_Articulos', cols: [['Id', 'int', 'pk'], ['Descripcion', 'string'], ['Marca', 'string'], ['Existencia', 'int'], ['CostoUnitario', 'decimal'], ['Estado', 'bool?'], ['IdUnidadMedidas', 'int?', 'fk', 'Tbl_UnidadesMedidas']] },
        { name: 'Tbl_OrdenCompra', cols: [['Id', 'int', 'pk'], ['idProveedor', 'int', 'fk', 'Tbl_Proveedores'], ['Fecha', 'DateTime'], ['Estado', 'bool']] },
        { name: 'Tbl_Detalle_OrdenCompra', cols: [['Id', 'int', 'pk'], ['IdOrdenCompra', 'int', 'fk', 'Tbl_OrdenCompra'], ['IdArticulo', 'int', 'fk', 'Tbl_Articulos'], ['Cantidad', 'int'], ['IdUnidadMedida', 'int', 'fk', 'Tbl_UnidadesMedidas'], ['CostoTotal', 'decimal']] },
        { name: 'Tbl_AsientosContables', cols: [['IdOrdenCompra', 'int', 'fk', 'Tbl_OrdenCompra'], ['sistemaAuxiliarId', 'int'], ['Descripcion', 'string'], ['IdTipoInventario', 'int'], ['CuentaContable', 'string'], ['TipoMovimiento', "'DB' | 'CR'"], ['FechaAsiento', 'DateTime'], ['Monto', 'decimal'], ['Estado', 'bool']] },
      ],
    },
    api: {
      intro: { en: '37 REST endpoints in an ASP.NET Core 8 Web API, one controller per entity, documented with Swagger. Every route is under /api/{Controller}.', es: '37 endpoints REST en una Web API de ASP.NET Core 8, un controlador por entidad, documentados con Swagger. Todas las rutas van bajo /api/{Controlador}.' },
      groups: [
        { name: 'Catalogs', eps: [
          ['GET', '/api/Proveedores', { en: 'List suppliers', es: 'Lista proveedores' }],
          ['GET', '/api/Proveedores/{id}', { en: 'Get one by id', es: 'Uno por id' }],
          ['POST', '/api/Proveedores', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/Proveedores/{id}', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/Proveedores/{id}', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/Departamentos', { en: 'List departments', es: 'Lista departamentos' }],
          ['GET', '/api/Departamentos/{id}', { en: 'Get one by id', es: 'Uno por id' }],
          ['POST', '/api/Departamentos', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/Departamentos/{id}', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/Departamentos/{id}', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/UnidadesMedidas', { en: 'List units of measure', es: 'Lista unidades de medida' }],
          ['GET', '/api/UnidadesMedidas/{id}', { en: 'Get one by id', es: 'Uno por id' }],
          ['POST', '/api/UnidadesMedidas', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/UnidadesMedidas/{id}', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/UnidadesMedidas/{id}', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/Articulos', { en: 'List items', es: 'Lista artículos' }],
          ['GET', '/api/Articulos/{id}', { en: 'Get one by id', es: 'Uno por id' }],
          ['POST', '/api/Articulos', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/Articulos/{id}', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/Articulos/{id}', { en: 'Delete', es: 'Eliminar' }],
        ] },
        { name: 'Purchase orders', eps: [
          ['GET', '/api/OrdenCompras', { en: 'List purchase orders', es: 'Lista órdenes de compra' }],
          ['GET', '/api/OrdenCompras/{id}', { en: 'Get one by id', es: 'Uno por id' }],
          ['POST', '/api/OrdenCompras', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/OrdenCompras/{id}', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/OrdenCompras/{id}', { en: 'Delete', es: 'Eliminar' }],
          ['POST', '/api/OrdenCompras/{id}/asiento', { en: 'Create the debit and credit entries for an order (skips if they already exist)', es: 'Crea los asientos de débito y crédito de una orden (omite si ya existen)' }],
          ['GET', '/api/DetalleOrdenCompras/Orden/{idOrdenCompra}', { en: 'Line items of an order', es: 'Detalle de una orden' }],
          ['POST', '/api/DetalleOrdenCompras', { en: 'Add a line item', es: 'Agregar una línea' }],
          ['PUT', '/api/DetalleOrdenCompras/{id}', { en: 'Update a line item', es: 'Actualizar una línea' }],
          ['DELETE', '/api/DetalleOrdenCompras/{id}', { en: 'Remove a line item', es: 'Quitar una línea' }],
        ] },
        { name: 'Accounting', eps: [
          ['GET', '/api/AsientosContables', { en: 'List entries', es: 'Lista de asientos' }],
          ['GET', '/api/AsientosContables/{id}', { en: 'Get one entry', es: 'Un asiento' }],
          ['GET', '/api/AsientosContables/orden/{idOrdenCompra}', { en: 'Entries for an order', es: 'Asientos de una orden' }],
          ['DELETE', '/api/AsientosContables/{id}', { en: 'Delete an entry', es: 'Eliminar un asiento' }],
          ['POST', '/api/AsientosContables/EnviarAsientos', { en: 'Group entries by order and post them to the accounting service', es: 'Agrupa asientos por orden y los envía al servicio de contabilidad' }],
          ['GET', '/api/AsientosContables/EntradaContable', { en: 'Read posted entries back from the accounting service (forwards the user’s token)', es: 'Lee los asientos enviados desde el servicio de contabilidad (reenvía el token del usuario)' }],
          ['GET', '/api/AsientosContables/CuentaContable', { en: 'Chart of accounts from the accounting service', es: 'Catálogo de cuentas del servicio de contabilidad' }],
        ] },
      ],
      sample: {
        title: { en: 'What Buy&Go posts to the accounting service: one entry per purchase order, with its debit and credit lines (example values)', es: 'Lo que Buy&Go envía al servicio de contabilidad: un asiento por orden de compra, con sus líneas de débito y crédito (valores de ejemplo)' },
        code: `POST https://iso810-contabilidad.azurewebsites.net/api/EntradaContable
Authorization: Bearer <user token>

{
  "descripcion": "Compra registrada - Orden 42 (Débito) y Compra registrada - Orden 42 (Crédito)",
  "sistemaAuxiliarId": 7,
  "fechaAsiento": "2025-04-10T00:00:00",
  "detalles": [
    { "cuentaId": 80, "montoAsiento": 1500.0, "tipoMovimiento": "DB" },
    { "cuentaId": 82, "montoAsiento": 1500.0, "tipoMovimiento": "CR" }
  ]
}`,
      },
    },
    results: {
      points: [
        { en: 'A working flow from purchase order to accounting entry, integrated with another team’s service.', es: 'Un flujo funcional de orden de compra a asiento contable, integrado con el servicio de otro equipo.' },
        { en: 'Automated build and deploy to Azure with GitHub Actions.', es: 'Build y deploy automáticos a Azure con GitHub Actions.' },
      ],
    },
    next: [
      { en: 'Use a per-request message for the bearer token instead of setting it on a shared HttpClient’s default headers, which isn’t safe when two requests overlap.', es: 'Usar un mensaje por petición para el token en vez de ponerlo en los headers por defecto de un HttpClient compartido, que no es seguro cuando dos peticiones coinciden.' },
      { en: 'Detect an order’s existing entries by its order id (with a unique constraint), not by matching the description text.', es: 'Detectar los asientos existentes de una orden por su id (con una restricción única), no comparando el texto de la descripción.' },
      { en: 'Retry failed posts to the accounting service (an outbox table), and replace console output with structured logging.', es: 'Reintentar los envíos fallidos al servicio de contabilidad (una tabla outbox) y cambiar la salida por consola por logging estructurado.' },
    ],
    shots: [
      { src: '/work/buygo-orders.webp', w: 1400, h: 700, alt: { en: 'Purchase orders list with filters and actions', es: 'Lista de órdenes de compra con filtros y acciones' } },
      { src: '/work/buygo-order-detail.webp', w: 1400, h: 700, alt: { en: 'Order detail: items, quantities, unit and total cost', es: 'Detalle de la orden: artículos, cantidades, costo unitario y total' } },
      { src: '/work/buygo-entries.webp', w: 1400, h: 700, alt: { en: 'Accounting entries created from orders, pending or sent', es: 'Asientos contables creados desde órdenes, pendientes o enviados' } },
      { src: '/work/buygo-items.webp', w: 1400, h: 700, alt: { en: 'Item catalog with stock, unit cost and unit of measure', es: 'Catálogo de artículos con existencia, costo unitario y unidad de medida' } },
    ],
    note: { en: 'Screenshots: the real React frontend, run locally against sample data, because the hosted Azure backend is no longer running.', es: 'Capturas: el frontend real en React, corrido localmente con datos de ejemplo, porque el backend en Azure ya no está activo.' },
  },
  /* ---------------- CrudCXC ---------------- */
  {
    id: 'crudcxc', ego: 'pixel', title: 'CrudCXC', year: '2024',
    kicker: { en: 'Full-stack accounts receivable · React + Node.js + MySQL', es: 'Cuentas por cobrar full-stack · React + Node.js + MySQL' },
    summary: { en: 'An accounts-receivable system: customers with credit limits, document types tied to ledger accounts, invoices and payments that move customer balances, accounting entries, two user roles, and PDF/Excel exports.', es: 'Un sistema de cuentas por cobrar: clientes con límite de crédito, tipos de documento ligados a cuentas contables, facturas y pagos que mueven el balance del cliente, asientos contables, dos roles de usuario y exportes a PDF/Excel.' },
    role: { en: 'Solo developer: database, API and client', es: 'Desarrollador único: base de datos, API y cliente' },
    stack: ['React 18', 'React Router 6', 'axios', 'jsPDF', 'SheetJS', 'Node.js', 'Express', 'MySQL (mysql2)', 'bcrypt', 'JWT', 'Jest', 'Supertest', 'GitHub Actions'],
    links: [['Repo', GH + 'CrudCXC']],
    problem: { en: 'A business that sells on credit needs to know, at any moment, what each customer owes: every invoice must raise the balance, every payment lower it, each document must map to a ledger account, and staff need reports they can hand to accounting.', es: 'Un negocio que vende a crédito necesita saber en todo momento cuánto debe cada cliente: cada factura sube el balance, cada pago lo baja, cada documento corresponde a una cuenta contable, y el personal necesita reportes para contabilidad.' },
    objectives: [
      { en: 'Model customers, document types, transactions, balances and accounting entries.', es: 'Modelar clientes, tipos de documento, transacciones, balances y asientos contables.' },
      { en: 'Keep each customer’s balance in step with every invoice and payment.', es: 'Mantener el balance de cada cliente al día con cada factura y pago.' },
      { en: 'Sign-in with roles: admins manage everything, users see their own work.', es: 'Inicio de sesión con roles: los admins manejan todo, los usuarios ven lo suyo.' },
      { en: 'Export transaction reports to PDF and Excel.', es: 'Exportar reportes de transacciones a PDF y Excel.' },
    ],
    contributions: [
      { en: 'Designed the MySQL schema: six tables with foreign keys and cascading deletes for balances and entries.', es: 'Diseñé el esquema MySQL: seis tablas con llaves foráneas y borrado en cascada para balances y asientos.' },
      { en: 'Built the Express REST API: 30 endpoints, all queries parameterized.', es: 'Construí la API REST en Express: 30 endpoints, todas las consultas parametrizadas.' },
      { en: 'Built sign-up and login: passwords hashed with bcrypt, a JWT carrying the user’s role.', es: 'Construí el registro y el login: contraseñas con hash bcrypt y un JWT con el rol del usuario.' },
      { en: 'Built the React client: a form and a list per entity, role-aware navigation, PDF and Excel export of transactions.', es: 'Construí el cliente React: un formulario y una lista por entidad, navegación según el rol y exporte de transacciones a PDF y Excel.' },
    ],
    solution: [
      { en: 'Posting a transaction looks up its document type: a sales invoice adds to the customer’s balance, a payment receipt subtracts, anything else is rejected.', es: 'Al registrar una transacción se busca su tipo de documento: una factura de venta suma al balance del cliente, un recibo de pago resta y lo demás se rechaza.' },
      { en: 'An AuthContext in React holds the decoded token; menus and lists adapt to admin or user.', es: 'Un AuthContext en React guarda el token decodificado; menús y listas se adaptan a admin o usuario.' },
      { en: 'Reports are generated in the browser (jsPDF + autotable, SheetJS), so exports cost the server nothing.', es: 'Los reportes se generan en el navegador (jsPDF + autotable, SheetJS), así que exportar no le cuesta nada al servidor.' },
    ],
    architecture: {
      intro: { en: 'A React single-page app talking to an Express API over REST, with MySQL behind it.', es: 'Una SPA en React que habla con una API Express por REST, con MySQL detrás.' },
      diagram: {
        title: { en: 'CrudCXC architecture', es: 'Arquitectura de CrudCXC' }, h: 380,
        nodes: [
          { id: 'u', label: { en: 'Admin / user', es: 'Admin / usuario' }, x: 130, y: 100, kind: 'person' },
          { id: 'c', label: 'React SPA', sub: { en: 'forms · lists · PDF/Excel', es: 'formularios · listas · PDF/Excel' }, x: 450, y: 100, kind: 'client' },
          { id: 'a', label: 'Express API', sub: { en: '30 endpoints · bcrypt · JWT', es: '30 endpoints · bcrypt · JWT' }, x: 450, y: 290, kind: 'server' },
          { id: 'd', label: 'MySQL', sub: { en: '6 tables · FKs', es: '6 tablas · FKs' }, x: 830, y: 290, kind: 'data' },
          { id: 'f', label: { en: 'Report files', es: 'Archivos de reporte' }, sub: 'PDF · XLSX', x: 830, y: 100, kind: 'ext' },
        ],
        edges: [['u', 'c'], ['c', 'a', 'REST + JWT'], ['a', 'd', 'mysql2'], ['c', 'f', { en: 'export', es: 'exportar' }]],
      },
      details: [
        { en: 'The login endpoint compares the bcrypt hash and signs a JWT with id, username and role.', es: 'El endpoint de login compara el hash bcrypt y firma un JWT con id, usuario y rol.' },
        { en: 'Balances and accounting entries are deleted with their customer (ON DELETE CASCADE).', es: 'Los balances y asientos se borran junto con su cliente (ON DELETE CASCADE).' },
        { en: 'Lookup endpoints (/api/clientesid and friends) feed the dropdowns in the forms.', es: 'Los endpoints de búsqueda (/api/clientesid y similares) alimentan los menús de los formularios.' },
      ],
    },
    schema: {
      intro: { en: 'Six MySQL tables. The customer’s national ID (cédula) is the natural key the rest of the schema hangs from.', es: 'Seis tablas MySQL. La cédula del cliente es la llave natural de la que cuelga el resto del esquema.' },
      tables: [
        { name: 'clientes', cols: [['cedula', 'VARCHAR(15)', 'pk'], ['nombre', 'VARCHAR(100)'], ['limite_credito', 'DECIMAL(10,2)'], ['estado', "ENUM('Activo','Inactivo')"]] },
        { name: 'tipos_documentos', cols: [['id', 'INT', 'pk'], ['descripcion', 'VARCHAR(255)'], ['cuenta_contable', 'VARCHAR(255)'], ['estado', "ENUM('Activo','Inactivo')"]] },
        { name: 'transacciones', cols: [['id', 'INT', 'pk'], ['tipo_movimiento', "ENUM('DB','CR')"], ['tipo_documento_id', 'INT', 'fk', 'tipos_documentos'], ['numero_documento', 'VARCHAR(255)'], ['fecha', 'DATE'], ['cliente_id', 'VARCHAR(15)', 'fk', 'clientes'], ['monto', 'DECIMAL(10,2)']] },
        { name: 'balances', cols: [['id', 'INT', 'pk'], ['cliente_id', 'VARCHAR(15)', 'fk', 'clientes'], ['fecha_corte', 'DATE'], ['antiguedad_promedio_saldos', 'INT'], ['monto', 'DECIMAL(10,2)']] },
        { name: 'asientos_contables', cols: [['id', 'INT', 'pk'], ['cliente_id', 'VARCHAR(15)', 'fk', 'clientes'], ['descripcion', 'VARCHAR(255)'], ['fecha', 'DATE'], ['monto', 'DECIMAL(10,2)'], ['tipo_movimiento', "ENUM('DB','CR')"]] },
        { name: 'users', cols: [['id', 'INT', 'pk'], ['username', 'VARCHAR(255)', 'uq'], ['password', 'VARCHAR(255) · bcrypt'], ['role', "ENUM('admin','user')"]] },
      ],
    },
    api: {
      intro: { en: '30 endpoints in Express. All SQL uses ? placeholders, never string concatenation.', es: '30 endpoints en Express. Todo el SQL usa marcadores ?, nunca concatenación de texto.' },
      groups: [
        { name: 'Auth', eps: [
          ['POST', '/api/register', { en: 'Create a user (bcrypt-hashed password)', es: 'Crear usuario (contraseña con hash bcrypt)' }],
          ['POST', '/api/login', { en: 'Check the password and return a JWT with the role', es: 'Validar la contraseña y devolver un JWT con el rol' }],
        ] },
        { name: 'Customers and documents', eps: [
          ['GET', '/api/clientes', { en: 'List customers', es: 'Lista clientes' }],
          ['GET', '/api/clientes/:id', { en: 'Get one', es: 'Uno' }],
          ['POST', '/api/clientes', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/clientes/:id', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/clientes/:id', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/tipos_documentos', { en: 'List document types', es: 'Lista tipos de documento' }],
          ['GET', '/api/tipos_documentos/:id', { en: 'Get one', es: 'Uno' }],
          ['POST', '/api/tipos_documentos', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/tipos_documentos/:id', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/tipos_documentos/:id', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/clientesid', { en: 'Customer ids for dropdowns', es: 'Ids de clientes para menús' }],
          ['GET', '/api/tipos_documentosid', { en: 'Document type ids for dropdowns', es: 'Ids de tipos de documento para menús' }],
        ] },
        { name: 'Money', eps: [
          ['GET', '/api/transacciones', { en: 'List transactions', es: 'Lista de transacciones' }],
          ['GET', '/api/transacciones/:id', { en: 'Get one', es: 'Una' }],
          ['POST', '/api/transacciones', { en: 'Post a transaction and adjust the customer balance (+ invoice, − payment)', es: 'Registrar una transacción y ajustar el balance (+ factura, − pago)' }],
          ['PUT', '/api/transacciones/:id', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/transacciones/:id', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/transaccionesid', { en: 'Transaction ids', es: 'Ids de transacciones' }],
          ['GET', '/api/balances', { en: 'List balances', es: 'Lista balances' }],
          ['GET', '/api/balances/:id', { en: 'Get one', es: 'Uno' }],
          ['POST', '/api/balances', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/balances/:id', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/balances/:id', { en: 'Delete', es: 'Eliminar' }],
          ['GET', '/api/asientos_contables', { en: 'List accounting entries', es: 'Lista asientos contables' }],
          ['GET', '/api/asientos_contables/:id', { en: 'Get one', es: 'Uno' }],
          ['POST', '/api/asientos_contables', { en: 'Create', es: 'Crear' }],
          ['PUT', '/api/asientos_contables/:id', { en: 'Update', es: 'Actualizar' }],
          ['DELETE', '/api/asientos_contables/:id', { en: 'Delete', es: 'Eliminar' }],
        ] },
      ],
      sample: {
        title: { en: 'Posting a sales invoice (example values) and what the API answers', es: 'Registrar una factura de venta (valores de ejemplo) y lo que responde la API' },
        code: `POST /api/transacciones
{ "tipo_movimiento": "DB", "tipo_documento_id": 1, "numero_documento": "F-1001",
  "fecha": "2024-11-20", "cliente_id": "00123456789", "monto": 2500 }

201 Created
{ "id": 17, ..., "monto": 2500, "balanceAdjustment": 2500 }`,
      },
    },
    decisions: [
      { d: { en: 'Parameterized SQL everywhere', es: 'SQL parametrizado en todo' }, why: { en: 'Every query passes values as ? parameters, which closes the door on SQL injection.', es: 'Cada consulta pasa los valores como parámetros ?, lo que cierra la puerta a la inyección SQL.' } },
      { d: { en: 'Balance moves with each transaction', es: 'El balance se mueve con cada transacción' }, why: { en: 'The balance is updated when the transaction is posted, so reports never need to recompute history.', es: 'El balance se actualiza al registrar la transacción, así los reportes no tienen que recalcular el historial.' } },
      { d: { en: 'Role inside the token', es: 'Rol dentro del token' }, why: { en: 'The JWT carries the role, so the client can shape menus and lists without another request.', es: 'El JWT lleva el rol, así el cliente arma menús y listas sin otra petición.' } },
      { d: { en: 'Exports in the browser', es: 'Exportes en el navegador' }, why: { en: 'PDF and Excel files are built client-side, keeping the API simple and stateless.', es: 'Los PDF y Excel se generan en el cliente, y la API se mantiene simple y sin estado.' } },
    ],
    results: {
      metrics: [
        { v: '6', k: { en: 'MySQL tables', es: 'tablas MySQL' } },
        { v: '30', k: { en: 'REST endpoints', es: 'endpoints REST' } },
        { v: '2', k: { en: 'roles: admin and user', es: 'roles: admin y usuario' } },
      ],
      points: [
        { en: 'A complete accounts-receivable flow, from customer to invoice, payment, balance and report.', es: 'Un flujo completo de cuentas por cobrar: cliente, factura, pago, balance y reporte.' },
        { en: '30 API tests (Jest + Supertest) with GitHub Actions CI, added later. Writing them surfaced three bugs I fixed: a failed login logged the password, a rejected transaction left an orphan row, and the client redirected to itself in a loop.', es: '30 pruebas de API (Jest + Supertest) con CI en GitHub Actions, agregadas después. Escribirlas sacó tres bugs que corregí: un login fallido registraba la contraseña, una transacción rechazada dejaba una fila huérfana y el cliente se redirigía a sí mismo en bucle.' },
      ],
    },
    next: [
      { en: 'Wrap “insert transaction + update balance” in one database transaction so they can’t get out of step.', es: 'Envolver “insertar transacción + actualizar balance” en una sola transacción de base de datos para que no se desfasen.' },
      { en: 'Verify the JWT and role on the server for every route; today the role mainly shapes the UI.', es: 'Verificar el JWT y el rol en el servidor en cada ruta; hoy el rol sobre todo da forma a la interfaz.' },
      { en: 'Store each document type’s effect (+/−) in a column instead of reading it from the description, and enforce the credit limit when posting an invoice.', es: 'Guardar el efecto (+/−) de cada tipo de documento en una columna en vez de leerlo de la descripción, y aplicar el límite de crédito al registrar una factura.' },
    ],
    shots: [
      { src: '/work/crudcxc-transactions.webp', w: 1400, h: 760, alt: { en: 'Transactions: invoices (DB) and payment receipts (CR)', es: 'Transacciones: facturas (DB) y recibos de pago (CR)' } },
      { src: '/work/crudcxc-balances.webp', w: 1400, h: 760, alt: { en: 'Customer balances after the transactions were posted', es: 'Balances de clientes después de registrar las transacciones' } },
      { src: '/work/crudcxc-clients.webp', w: 1400, h: 760, alt: { en: 'Clients with credit limits, filters and PDF/Excel export', es: 'Clientes con límite de crédito, filtros y exportación a PDF/Excel' } },
    ],
    note: { en: 'Screenshots: the app running locally on MariaDB with the repo’s sample data, plus five transactions posted through the API.', es: 'Capturas: la app corriendo localmente en MariaDB con los datos de ejemplo del repo, más cinco transacciones registradas por la API.' },
  },

  /* ---------------- BIOINFORMATICS LAB ---------------- */
  {
    id: 'biolab', ego: 'helix', title: { en: 'Bioinformatics lab', es: 'Laboratorio de bioinformática' }, year: '2026',
    kicker: { en: 'Python · algorithms · testing · CI', es: 'Python · algoritmos · pruebas · CI' },
    summary: {
      en: 'My path into bioinformatics, in code: genome algorithms from UCSD’s Bioinformatics Specialization with tests and CI, plus two planned roadmaps: 9 bioinformatics projects and 10 health data analysis projects.',
      es: 'Mi camino a la bioinformática, en código: algoritmos de genoma de la especialización de UCSD con pruebas y CI, más dos rutas planificadas: 9 proyectos de bioinformática y 10 de análisis de datos de salud.',
    },
    role: { en: 'Solo · learning project', es: 'Solo · proyecto de aprendizaje' },
    team: { en: 'Just me', es: 'Solo yo' },
    status: { en: 'In progress', es: 'En progreso' },
    stack: ['Python 3.12', 'pytest', 'GitHub Actions'],
    links: [['Repo', GH + 'bioinformatics-journey'], ['freeCodeCamp Python', GH + 'freecodecamp-python'], ['Health data series', GH + 'DataAnalysis']],
    problem: {
      en: 'I’m a software engineer moving into AI health tech and bioinformatics. I want to learn the biology and the algorithms the same way I’d ship production code: small pieces, each one tested.',
      es: 'Soy ingeniero de software rumbo a la IA en salud y la bioinformática. Quiero aprender la biología y los algoritmos como escribiría código de producción: piezas pequeñas, cada una con pruebas.',
    },
    objectives: [
      { en: 'Work through UCSD’s Bioinformatics Specialization, Course 1: Finding Hidden Messages in DNA.', es: 'Completar la especialización de UCSD, Curso 1: Finding Hidden Messages in DNA.' },
      { en: 'One script per challenge, with tests for every script, running in CI.', es: 'Un script por reto, con pruebas para cada script, corriendo en CI.' },
      { en: 'Strengthen Python fundamentals through freeCodeCamp’s Python certification.', es: 'Reforzar fundamentos de Python con la certificación de Python de freeCodeCamp.' },
    ],
    contributions: [
      { en: 'Implemented the Course 1, Module 1 algorithms: pattern count, pattern matching, reverse complement and frequent words.', es: 'Implementé los algoritmos del Curso 1, Módulo 1: conteo de patrones, búsqueda de patrones, complemento reverso y palabras frecuentes.' },
      { en: 'Wrote a GC-content readiness exercise with edge cases: lowercase, N bases, empty and invalid input.', es: 'Escribí un ejercicio de contenido GC con casos borde: minúsculas, bases N, vacío y entrada inválida.' },
      { en: 'Set up pytest (35 tests) and a GitHub Actions workflow that runs them on every push.', es: 'Configuré pytest (35 pruebas) y un workflow de GitHub Actions que las corre en cada push.' },
      { en: 'Completed 14 freeCodeCamp Python labs and workshops; 28 more are in progress.', es: 'Completé 14 labs y workshops de Python en freeCodeCamp; 28 más están en progreso.' },
    ],
    solution: [
      { en: 'A learning log organized like a codebase: modules per course week, shared tests, CI.', es: 'Una bitácora organizada como un codebase: módulos por semana del curso, pruebas compartidas, CI.' },
      { en: 'A 9-project roadmap in three levels, each with its own repository and spec: pure Python tools, Streamlit apps, and tools on real data and public APIs (NCBI, UniProt, Ensembl).', es: 'Una ruta de 9 proyectos en tres niveles, cada uno con su repositorio y especificación: herramientas en Python puro, apps en Streamlit, y herramientas con datos reales y APIs públicas (NCBI, UniProt, Ensembl).' },
      { en: 'A 10-project health and bio data analysis series, also with a repository and spec each: pandas and charts on CDC, NCBI and ClinicalTrials.gov data, then cleaning and first scikit-learn models, then machine learning on TCGA gene expression, hospital records and clinical trials (Streamlit and SQL).', es: 'Una serie de 10 proyectos de análisis de datos de salud y biología, también con repositorio y especificación cada uno: pandas y gráficos con datos del CDC, NCBI y ClinicalTrials.gov, luego limpieza y primeros modelos con scikit-learn, y luego machine learning con expresión génica de TCGA, registros hospitalarios y ensayos clínicos (Streamlit y SQL).' },
    ],
    architecture: {
      intro: { en: 'Every push runs the full test suite before anything counts as done.', es: 'Cada push corre toda la suite de pruebas antes de que algo cuente como terminado.' },
      diagram: {
        title: { en: 'Test pipeline', es: 'Pipeline de pruebas' }, h: 320,
        nodes: [
          { id: 'p', label: 'git push', x: 120, y: 160, kind: 'person' },
          { id: 'ci', label: 'GitHub Actions', sub: 'Python 3.12', x: 380, y: 160, kind: 'ci' },
          { id: 't', label: 'pytest', sub: { en: '35 tests', es: '35 pruebas' }, x: 630, y: 160, kind: 'server' },
          { id: 'm1', label: 'ucsd_c1/module1', sub: { en: '4 genome algorithms', es: '4 algoritmos de genoma' }, x: 880, y: 80, kind: 'data' },
          { id: 'g', label: 'fase0/gc_content', sub: { en: 'GC content + edge cases', es: 'GC + casos borde' }, x: 865, y: 240, kind: 'data' },
        ],
        edges: [['p', 'ci'], ['ci', 't'], ['t', 'm1'], ['t', 'g']],
      },
      details: [
        { en: 'pyproject.toml points pytest at the tests folder and puts the repo root on the Python path, so tests import modules the same way locally and in CI.', es: 'pyproject.toml apunta pytest a la carpeta de pruebas y pone la raíz en el path, así las pruebas importan igual en local y en CI.' },
      ],
    },
    decisions: [
      { d: { en: 'Tests before progress', es: 'Pruebas antes que avance' }, why: { en: 'In biology a wrong answer looks like a right one. Tests make each algorithm prove itself.', es: 'En biología una respuesta incorrecta se parece a una correcta. Las pruebas obligan a cada algoritmo a demostrarse.' } },
      { d: { en: 'Levels instead of one big project', es: 'Niveles en vez de un proyecto gigante' }, why: { en: 'Each level adds one new thing: first pure Python, then libraries and web apps, then real data and APIs.', es: 'Cada nivel agrega una sola cosa nueva: primero Python puro, después librerías y apps web, después datos reales y APIs.' } },
    ],
    results: {
      metrics: [
        { v: '4', k: { en: 'Genome algorithms implemented', es: 'Algoritmos de genoma implementados' } },
        { v: '35', k: { en: 'Automated tests in CI', es: 'Pruebas automatizadas en CI' } },
        { v: '14', k: { en: 'freeCodeCamp Python exercises completed', es: 'Ejercicios de Python completados en freeCodeCamp' } },
      ],
      points: [{ en: 'The 9-project bioinformatics roadmap and the 10-project health data series are scaffolded with specs; the projects themselves are next.', es: 'La ruta de 9 proyectos de bioinformática y la serie de 10 proyectos de datos de salud están creadas con especificaciones; los proyectos vienen después.' }],
    },
    note: { en: 'Honest status: this is a work in progress, and the page says so.', es: 'Estado honesto: esto está en progreso, y la página lo dice.' },
  },

  /* ---------------- THIS PORTFOLIO ---------------- */
  {
    id: 'portfolio', ego: 'pixel', title: { en: 'This portfolio', es: 'Este portafolio' }, year: '2026',
    kicker: { en: 'Next.js · canvas · accessibility', es: 'Next.js · canvas · accesibilidad' },
    summary: {
      en: 'My portfolio as a 16-bit role-playing game, with a one-page recruiter mode built on the same content.',
      es: 'Mi portafolio como juego de rol de 16 bits, con un modo reclutador de una página construido sobre el mismo contenido.',
    },
    role: { en: 'Concept, design, content and build', es: 'Concepto, diseño, contenido y desarrollo' },
    team: { en: 'Solo, with AI pair-programming', es: 'Solo, con programación en pareja con IA' },
    stack: ['Next.js 14', 'React', 'TypeScript', 'Canvas 2D', 'Web Audio', 'CSS', 'Vercel'],
    links: [['Live', 'https://elpidiomarquez.com'], ['Repo', GH + 'MyPortfolio']],
    problem: {
      en: 'Most portfolios present work through static narratives, which makes it hard to judge interactive quality. Mine also has to show four different sides of me without hiding the facts recruiters need.',
      es: 'La mayoría de portafolios muestran el trabajo con narrativas estáticas, y así cuesta juzgar la calidad interactiva. El mío además tiene que mostrar cuatro lados de mí sin esconder lo que un reclutador necesita.',
    },
    objectives: [
      { en: 'Let people experience the work, not only read about it.', es: 'Que la gente experimente el trabajo, no solo lo lea.' },
      { en: 'A recruiter should understand my profile in 30 seconds.', es: 'Que un reclutador entienda mi perfil en 30 segundos.' },
      { en: 'Bilingual, accessible and fast.', es: 'Bilingüe, accesible y rápido.' },
    ],
    research: {
      intro: { en: 'Goal: understand how interactive portfolios get evaluated by design and engineering hiring managers in the first 30 seconds.', es: 'Meta: entender cómo evalúan los portafolios interactivos los gerentes de diseño e ingeniería en los primeros 30 segundos.' },
      points: [
        { en: 'Reviewed 20+ portfolios of senior UX and frontend engineers.', es: 'Revisé más de 20 portafolios de UX y frontend senior.' },
        { en: 'Finding: interactive beats static; static sites get skipped faster.', es: 'Hallazgo: lo interactivo le gana a lo estático; los sitios estáticos se saltan más rápido.' },
        { en: 'Finding: people scan instead of reading, so density without clarity has no value.', es: 'Hallazgo: la gente escanea en vez de leer, así que densidad sin claridad no sirve.' },
        { en: 'Finding: a good-looking interface fails without usability.', es: 'Hallazgo: una interfaz bonita fracasa sin usabilidad.' },
      ],
    },
    contributions: [
      { en: 'Concept, art direction, writing in English and Spanish, and every design decision.', es: 'Concepto, dirección de arte, textos en inglés y español, y cada decisión de diseño.' },
      { en: 'Built in Next.js with AI-assisted development, iterating on usability with real feedback.', es: 'Construido en Next.js con desarrollo asistido por IA, iterando la usabilidad con feedback real.' },
    ],
    solution: [
      { en: 'Four playable characters, one per professional side, each with an explorable room.', es: 'Cuatro personajes jugables, uno por cada lado profesional, cada uno con un cuarto explorable.' },
      { en: 'Objects in each room open as themselves: a code editor, test tubes, a terminal, an ID card.', es: 'Los objetos de cada cuarto se abren como lo que son: un editor de código, tubos de ensayo, una terminal, una cédula.' },
      { en: 'Recruiter mode: the same content on one printable page, reachable from every screen.', es: 'Modo reclutador: el mismo contenido en una página imprimible, accesible desde cualquier pantalla.' },
    ],
    architecture: {
      intro: { en: 'One React shell routes between screens. Scenes are drawn on canvas; everything you can click is real HTML on top.', es: 'Un shell de React enruta entre pantallas. Las escenas se dibujan en canvas; todo lo que se puede tocar es HTML real encima.' },
      diagram: {
        title: { en: 'Portfolio architecture', es: 'Arquitectura del portafolio' }, h: 380,
        nodes: [
          { id: 'c', label: 'data/*.ts', sub: { en: 'one bilingual content source', es: 'una fuente de contenido bilingüe' }, x: 150, y: 90, kind: 'data' },
          { id: 'e', label: 'lib/game/draw.ts', sub: { en: 'procedural pixel art', es: 'pixel art procedural' }, x: 150, y: 290, kind: 'server' },
          { id: 's', label: { en: 'React shell', es: 'Shell de React' }, sub: { en: 'Next.js · hash routes', es: 'Next.js · rutas hash' }, x: 500, y: 190, kind: 'client' },
          { id: 'cv', label: { en: 'Canvas scenes', es: 'Escenas en canvas' }, sub: { en: 'rooms · player stage', es: 'cuartos · escenario' }, x: 850, y: 90, kind: 'client' },
          { id: 'h', label: { en: 'HTML layer', es: 'Capa HTML' }, sub: { en: 'buttons · dialogs · recruiter mode', es: 'botones · diálogos · modo reclutador' }, x: 850, y: 290, kind: 'client' },
        ],
        edges: [['c', 's'], ['e', 'cv'], ['s', 'cv'], ['s', 'h']],
      },
      details: [
        { en: 'Every push to main is built and deployed by Vercel; each branch gets a preview first.', es: 'Cada push a main lo compila y despliega Vercel; cada rama tiene antes su vista previa.' },
        { en: 'Room backgrounds are drawn once into an offscreen canvas; each frame only redraws the animated parts.', es: 'Los fondos de los cuartos se dibujan una vez en un canvas oculto; cada cuadro solo redibuja lo animado.' },
      ],
    },
    decisions: [
      { d: { en: 'Canvas for the art, HTML for the controls', es: 'Canvas para el arte, HTML para los controles' }, why: { en: 'Canvas gives crisp pixel art; real buttons over each object keep keyboard, focus and screen readers working.', es: 'El canvas da pixel art nítido; botones reales sobre cada objeto mantienen el teclado, el foco y los lectores de pantalla.' } },
      { d: { en: 'Pixel art drawn in code', es: 'Pixel art dibujado en código' }, why: { en: 'No sprite images to download and easy to recolor. Trade-off: changing the art means changing code.', es: 'No hay imágenes de sprites que descargar y es fácil recolorear. A cambio: cambiar el arte implica cambiar código.' } },
      { d: { en: 'One content file for game and recruiter mode', es: 'Un archivo de contenido para el juego y el modo reclutador' }, why: { en: 'Both views can never disagree about a project or a date.', es: 'Las dos vistas nunca pueden contradecirse sobre un proyecto o una fecha.' } },
      { d: { en: 'Hash routes on a static site', es: 'Rutas hash en un sitio estático' }, why: { en: 'Any screen has a shareable link, like /#recruiter, with no server needed.', es: 'Cualquier pantalla tiene un enlace compartible, como /#recruiter, sin necesitar servidor.' } },
      { d: { en: 'Fix what users report', es: 'Arreglar lo que reportan los usuarios' }, why: { en: 'Testers couldn’t see the mouse: a global cursor:none from the old site was hiding it. It now has a scoped, visible pixel cursor.', es: 'Los testers no veían el mouse: un cursor:none global del sitio anterior lo ocultaba. Ahora tiene un cursor pixelado visible y acotado.' } },
    ],
    results: {
      points: [
        { en: 'Live at elpidiomarquez.com, in English and Spanish.', es: 'En vivo en elpidiomarquez.com, en inglés y español.' },
        { en: 'Keyboard support everywhere, reduced-motion support and a printable recruiter page.', es: 'Teclado en todo el sitio, soporte para movimiento reducido y una página para reclutadores imprimible.' },
      ],
    },
  },

  /* ---------------- SRI ---------------- */
  {
    id: 'sri', ego: 'pixel', title: { en: 'Information Retrieval System', es: 'Sistema de Recuperación de Información' }, year: '2026',
    kicker: { en: 'React SPA · live demo', es: 'SPA en React · demo en vivo' },
    summary: {
      en: 'A document platform front end: sign up, log in, upload articles and browse the catalog by topic.',
      es: 'El frontend de una plataforma de documentos: regístrate, inicia sesión, sube artículos y explora el catálogo por tema.',
    },
    role: { en: 'Frontend developer', es: 'Desarrollador frontend' },
    team: { en: 'Solo', es: 'Solo' },
    stack: ['React 18', 'React Router 6', 'CSS Modules', 'Vercel'],
    links: [['Live demo', 'https://elpidiom-sri.vercel.app/'], ['Repo', GH + 'SRI']],
    problem: {
      en: 'People need one place to upload documents and find them again by topic and subtopic.',
      es: 'La gente necesita un solo lugar para subir documentos y volver a encontrarlos por tema y subtema.',
    },
    objectives: [
      { en: 'Registration and login.', es: 'Registro e inicio de sesión.' },
      { en: 'Upload documents and browse an archive by topic.', es: 'Subir documentos y explorar un archivo por tema.' },
    ],
    contributions: [
      { en: 'Built the React app: routing, the upload flow, the archive list, login, registration and contact.', es: 'Construí la app en React: rutas, el flujo de subida, el archivo, login, registro y contacto.' },
      { en: 'Deployed it on Vercel.', es: 'La desplegué en Vercel.' },
    ],
    solution: [
      { en: 'A single-page app with separate components for the archive, documents, upload, users and a shared modal.', es: 'Una SPA con componentes separados para el archivo, documentos, subida, usuarios y un modal compartido.' },
    ],
    architecture: {
      intro: { en: 'A front end that runs on a local mock data layer for now, so the UI could be built before a backend existed.', es: 'Un frontend que por ahora corre sobre una capa de datos simulada, así la UI se pudo construir antes de tener backend.' },
      diagram: {
        title: { en: 'SRI architecture', es: 'Arquitectura del SRI' }, h: 260,
        nodes: [
          { id: 'u', label: { en: 'Visitor', es: 'Visitante' }, x: 140, y: 130, kind: 'person' },
          { id: 'a', label: 'React SPA', sub: { en: 'archive · upload · users', es: 'archivo · subida · usuarios' }, x: 480, y: 130, kind: 'client' },
          { id: 'd', label: 'mockData.js', sub: { en: 'documents by topic', es: 'documentos por tema' }, x: 830, y: 130, kind: 'data' },
        ],
        edges: [['u', 'a'], ['a', 'd']],
      },
      details: [{ en: 'Styles are scoped with CSS Modules per component.', es: 'Los estilos se aíslan con CSS Modules por componente.' }],
    },
    decisions: [
      { d: { en: 'Mock data first', es: 'Datos simulados primero' }, why: { en: 'The screens and flows could be built and demoed without waiting on an API. Trade-off: uploads don’t persist yet.', es: 'Las pantallas y flujos se pudieron construir y demostrar sin esperar una API. A cambio: las subidas todavía no se guardan.' } },
    ],
    results: {
      points: [{ en: 'Live demo on Vercel.', es: 'Demo en vivo en Vercel.' }],
    },
    shots: [{ src: '/work/sri-home.webp', w: 1400, h: 754, alt: { en: 'SRI welcome screen', es: 'Pantalla de bienvenida del SRI' } }],
  },
];

export const caseById = (id: string) => CASES_FULL.find(c => c.id === id);
