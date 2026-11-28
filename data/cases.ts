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
export type Case = {
  id: string; ego: EgoId; title: string | L; kicker: L; summary: L;
  role: L; team?: L; year: string; status?: L;
  stack: string[]; links: [string | L, string][];
  problem: L; objectives: L[];
  research?: { intro: L; points: L[] };
  contributions: L[];
  solution: L[];
  architecture: { intro: L; diagram: Diagram; details: L[] };
  decisions: { d: L; why: L }[];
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
  screens: { en: 'Screens', es: 'Pantallas' },
  prev: { en: 'Previous case', es: 'Caso anterior' },
  next: { en: 'Next case', es: 'Siguiente caso' },
  links: { en: 'Links', es: 'Enlaces' },
  why: { en: 'Why', es: 'Por qué' },
  all: { en: 'All case studies', es: 'Todos los casos' },
  loading: { en: 'Loading image…', es: 'Cargando imagen…' },
};

export const CASES_FULL: Case[] = [
  /* ---------------- UNAPEC ---------------- */
  {
    id: 'unapec', ego: 'pixel', title: 'UNAPEC', year: '2025',
    kicker: { en: 'Social platform · web + mobile · EdTech', es: 'Plataforma social · web + móvil · EdTech' },
    summary: {
      en: 'One platform for a university: a mobile app where students follow announcements, events and jobs, and a web dashboard where staff publish and moderate, both on one shared schema.',
      es: 'Una sola plataforma para una universidad: una app móvil donde los estudiantes siguen avisos, eventos y empleos, y un dashboard web donde el personal publica y modera, ambos sobre un mismo esquema.',
    },
    role: { en: 'Product design', es: 'Diseño de producto' },
    stack: ['Figma', 'Next.js', 'Supabase'],
    links: [],
    problem: {
      en: 'Student communication lived in WhatsApp groups, emails and outdated portals. Administrators had no visibility into what reached students, and students had too many inboxes to watch.',
      es: 'La comunicación con los estudiantes vivía en grupos de WhatsApp, correos y portales desactualizados. Los administrativos no sabían qué llegaba a los estudiantes, y los estudiantes tenían demasiados buzones que revisar.',
    },
    objectives: [
      { en: 'Unify student and admin communication in one platform.', es: 'Unificar la comunicación entre estudiantes y administración en una plataforma.' },
      { en: 'Reduce inbox fragmentation for students.', es: 'Reducir la fragmentación de buzones para los estudiantes.' },
      { en: 'Give administrators real-time visibility.', es: 'Dar visibilidad en tiempo real a los administrativos.' },
    ],
    research: {
      intro: { en: 'Goal: map the communication gaps between students and administrative staff across all four faculties.', es: 'Meta: mapear las brechas de comunicación entre estudiantes y personal administrativo en las cuatro facultades.' },
      points: [
        { en: 'Contextual inquiry with students from different years and programs.', es: 'Indagación contextual con estudiantes de distintos años y carreras.' },
        { en: 'Student survey with 164 responses. Answers asked for alumni networking, mentoring and job recommendations.', es: 'Encuesta a estudiantes con 164 respuestas. Pedían red de egresados, mentoría y recomendaciones de empleo.' },
        { en: 'Benchmark of existing platforms: ZeeMee and LinkedIn.', es: 'Benchmark de plataformas existentes: ZeeMee y LinkedIn.' },
        { en: 'Finding: students actively monitor 4+ channels to stay informed. Fatigue is universal.', es: 'Hallazgo: los estudiantes siguen 4+ canales para estar informados. El cansancio es general.' },
        { en: 'Finding: admins spend about 2 hours a day copy-pasting announcements across platforms.', es: 'Hallazgo: los administrativos pasan unas 2 horas al día copiando avisos entre plataformas.' },
        { en: 'Finding: event discovery is the single highest pain point for students.', es: 'Hallazgo: descubrir eventos es el mayor dolor de los estudiantes.' },
      ],
    },
    contributions: [
      { en: 'Ran the research: contextual inquiry, the survey and the competitor benchmark.', es: 'Hice la investigación: indagación contextual, la encuesta y el benchmark.' },
      { en: 'Designed both surfaces in Figma: the student mobile app and the admin web dashboard.', es: 'Diseñé las dos superficies en Figma: la app móvil de estudiantes y el dashboard web de administración.' },
      { en: 'Defined the content model: one graph of posts, events and announcements with three permission layers.', es: 'Definí el modelo de contenido: un solo grafo de publicaciones, eventos y avisos con tres capas de permisos.' },
    ],
    solution: [
      { en: 'Student app: a single feed that collapses formal and informal channels into one timeline, plus events, jobs and messaging.', es: 'App de estudiantes: un solo feed que junta canales formales e informales en una línea de tiempo, más eventos, empleos y mensajería.' },
      { en: 'Admin dashboard: moderators publish, segment and schedule without leaving the list view.', es: 'Dashboard de administración: los moderadores publican, segmentan y programan sin salir de la vista de lista.' },
    ],
    architecture: {
      intro: { en: 'Two surfaces, one schema. Both apps read and write the same data, and three permission layers decide who can publish and who can only read.', es: 'Dos superficies, un esquema. Ambas apps leen y escriben los mismos datos, y tres capas de permisos deciden quién publica y quién solo lee.' },
      diagram: {
        title: { en: 'UNAPEC platform: two surfaces, one schema', es: 'Plataforma UNAPEC: dos superficies, un esquema' }, h: 360,
        nodes: [
          { id: 's', label: { en: 'Students', es: 'Estudiantes' }, x: 140, y: 90, kind: 'person' },
          { id: 'a', label: { en: 'Admins & moderators', es: 'Admins y moderadores' }, x: 140, y: 270, kind: 'person' },
          { id: 'm', label: { en: 'Mobile app', es: 'App móvil' }, sub: { en: 'feed · events · jobs · messages', es: 'feed · eventos · empleos · mensajes' }, x: 480, y: 90, kind: 'client' },
          { id: 'w', label: { en: 'Web dashboard', es: 'Dashboard web' }, sub: { en: 'Next.js · publish · segment · schedule', es: 'Next.js · publicar · segmentar · programar' }, x: 480, y: 270, kind: 'client' },
          { id: 'd', label: 'Supabase', sub: { en: 'one schema · 3 permission layers', es: 'un esquema · 3 capas de permisos' }, x: 830, y: 180, kind: 'data' },
        ],
        edges: [['s', 'm'], ['a', 'w'], ['m', 'd'], ['w', 'd']],
      },
      details: [
        { en: 'Shared content model: posts, events and announcements live in one graph instead of one silo per channel.', es: 'Modelo de contenido compartido: publicaciones, eventos y avisos viven en un solo grafo en vez de un silo por canal.' },
        { en: 'Stack chosen for the build: Next.js for the dashboard and Supabase as the shared backend.', es: 'Stack elegido para construirlo: Next.js para el dashboard y Supabase como backend compartido.' },
      ],
    },
    decisions: [
      { d: { en: 'One timeline instead of separate channels', es: 'Una línea de tiempo en vez de canales separados' }, why: { en: 'Students were already watching 4+ channels; another channel would add to the problem.', es: 'Los estudiantes ya seguían 4+ canales; otro canal más empeoraría el problema.' } },
      { d: { en: 'One schema for both surfaces', es: 'Un esquema para ambas superficies' }, why: { en: 'What an admin publishes is exactly what students see, so there is nothing to copy between systems.', es: 'Lo que publica un admin es exactamente lo que ven los estudiantes, así que no hay nada que copiar entre sistemas.' } },
      { d: { en: 'Edit from the list view', es: 'Editar desde la vista de lista' }, why: { en: 'Admins were losing hours to repetitive publishing; fewer screens means fewer steps.', es: 'Los admins perdían horas publicando lo mismo; menos pantallas significa menos pasos.' } },
    ],
    results: {
      metrics: [
        { v: '2', k: { en: 'Surfaces shipped', es: 'Superficies lanzadas' } },
        { v: '+6x', k: { en: 'Admin actions per day', es: 'Acciones admin por día' } },
        { v: '8k', k: { en: 'Student daily-active target', es: 'Meta de estudiantes activos diarios' }, note: { en: 'Target, not a measured result', es: 'Meta, no un resultado medido' } },
      ],
      points: [{ en: 'Figures as recorded in my project notes.', es: 'Cifras según mis notas del proyecto.' }],
    },
    shots: [
      { src: '/work/unapec-screens.webp', w: 1400, h: 1064, alt: { en: 'UNAPEC login and dashboard on web and mobile', es: 'Inicio de sesión y dashboard de UNAPEC en web y móvil' } },
      { src: '/work/unapec-messaging.webp', w: 1400, h: 949, alt: { en: 'Messaging and administrator view', es: 'Mensajería y vista de administrador' } },
      { src: '/work/unapec-jobs-events.webp', w: 1400, h: 993, alt: { en: 'Jobs and events screens', es: 'Pantallas de empleos y eventos' } },
      { src: '/work/unapec-survey.webp', w: 1057, h: 587, alt: { en: 'Student survey results, 164 responses', es: 'Resultados de la encuesta, 164 respuestas' } },
      { src: '/work/unapec-bench-zeemee.webp', w: 1067, h: 802, alt: { en: 'Benchmark: ZeeMee', es: 'Benchmark: ZeeMee' } },
      { src: '/work/unapec-bench-linkedin.webp', w: 1400, h: 869, alt: { en: 'Benchmark: LinkedIn', es: 'Benchmark: LinkedIn' } },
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
    results: {
      points: [
        { en: 'A working flow from purchase order to accounting entry, integrated with another team’s service.', es: 'Un flujo funcional de orden de compra a asiento contable, integrado con el servicio de otro equipo.' },
        { en: 'Automated build and deploy to Azure with GitHub Actions.', es: 'Build y deploy automáticos a Azure con GitHub Actions.' },
      ],
    },
  },

  /* ---------------- BIOINFORMATICS LAB ---------------- */
  {
    id: 'biolab', ego: 'helix', title: { en: 'Bioinformatics lab', es: 'Laboratorio de bioinformática' }, year: '2026',
    kicker: { en: 'Python · algorithms · testing · CI', es: 'Python · algoritmos · pruebas · CI' },
    summary: {
      en: 'My path into bioinformatics, in code: genome algorithms from UCSD’s Bioinformatics Specialization with tests and CI, plus a planned 9-project roadmap.',
      es: 'Mi camino a la bioinformática, en código: algoritmos de genoma de la especialización de UCSD con pruebas y CI, más una ruta planificada de 9 proyectos.',
    },
    role: { en: 'Solo · learning project', es: 'Solo · proyecto de aprendizaje' },
    team: { en: 'Just me', es: 'Solo yo' },
    status: { en: 'In progress', es: 'En progreso' },
    stack: ['Python 3.12', 'pytest', 'GitHub Actions'],
    links: [['Repo', GH + 'bioinformatics-journey'], ['freeCodeCamp Python', GH + 'freecodecamp-python']],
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
      { en: 'Set up pytest (32 tests) and a GitHub Actions workflow that runs them on every push.', es: 'Configuré pytest (32 pruebas) y un workflow de GitHub Actions que las corre en cada push.' },
      { en: 'Completed 11 freeCodeCamp Python labs and workshops; 31 more are in progress.', es: 'Completé 11 labs y workshops de Python en freeCodeCamp; 31 más están en progreso.' },
    ],
    solution: [
      { en: 'A learning log organized like a codebase: modules per course week, shared tests, CI.', es: 'Una bitácora organizada como un codebase: módulos por semana del curso, pruebas compartidas, CI.' },
      { en: 'A 9-project roadmap in three levels, each with its own repository and spec: pure Python tools, Streamlit apps, and tools on real data and public APIs (NCBI, UniProt, Ensembl).', es: 'Una ruta de 9 proyectos en tres niveles, cada uno con su repositorio y especificación: herramientas en Python puro, apps en Streamlit, y herramientas con datos reales y APIs públicas (NCBI, UniProt, Ensembl).' },
    ],
    architecture: {
      intro: { en: 'Every push runs the full test suite before anything counts as done.', es: 'Cada push corre toda la suite de pruebas antes de que algo cuente como terminado.' },
      diagram: {
        title: { en: 'Test pipeline', es: 'Pipeline de pruebas' }, h: 320,
        nodes: [
          { id: 'p', label: 'git push', x: 120, y: 160, kind: 'person' },
          { id: 'ci', label: 'GitHub Actions', sub: 'Python 3.12', x: 380, y: 160, kind: 'ci' },
          { id: 't', label: 'pytest', sub: { en: '32 tests', es: '32 pruebas' }, x: 630, y: 160, kind: 'server' },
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
        { v: '32', k: { en: 'Automated tests in CI', es: 'Pruebas automatizadas en CI' } },
        { v: '11', k: { en: 'freeCodeCamp Python exercises completed', es: 'Ejercicios de Python completados en freeCodeCamp' } },
      ],
      points: [{ en: 'The 9-project roadmap is scaffolded with specs; the projects themselves are next.', es: 'La ruta de 9 proyectos está creada con especificaciones; los proyectos vienen después.' }],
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
