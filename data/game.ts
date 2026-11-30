/* ============================================================
   Arcade portfolio — content
   Everything the game says lives here. English is the main
   language; every string has a Spanish twin.
   Voice: first person, Elpidio talking. Edit freely.
   ============================================================ */

export type Lang = 'en' | 'es';
export type L = { en: string; es: string };
export const tr = (v: L | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

export type Badge = 'live' | 'team' | 'wip' | 'done' | 'active' | 'soon' | 'planned';
export type Proj = {
  t: string | L;
  y: string | L;
  tags: string[];
  d: L;
  links?: [string | L, string][];
  badge?: Badge;
  m?: [L, string][];
  caseId?: string; // links to a full case study in data/cases.ts
};
export type Skin =
  | 'id' | 'postcard' | 'board' | 'files' | 'shelf' | 'rack'
  | 'crt' | 'terminal' | 'polaroids' | 'recipe' | 'ticket';
export type Item = {
  id: string;
  label: L;
  sub: L;
  cap: L;
  skin: Skin;
  x: number; y: number; w: number; h: number;
  tag?: L; // short text for the label over the object, when sub is too long
  intro?: L;
  projects?: Proj[];
};
export type EgoId = 'pixel' | 'helix' | 'cipher' | 'elpidio';
export type Ego = {
  id: EgoId;
  name: string;
  num: string;
  color: string;
  role: L;
  room: L;
  hover: L;
  enter: L;
  stats: [L, number][];
  lore: L;
  skills: string[];
  special: [L, L];
  dimension: L;      // the professional side this character stands for
  tag: L;            // one or two words for the title screen and roster
  signature: string[]; // case-study ids shown on the select screen
  items: Item[];
};

const GH = 'https://github.com/ElpidioG/';

export const BADGE: Record<Badge, L> = {
  live: { en: 'Live', es: 'En vivo' },
  team: { en: 'Team project', es: 'En equipo' },
  wip: { en: 'In progress', es: 'En progreso' },
  done: { en: 'Done', es: 'Listo' },
  soon: { en: 'Starts Feb 2027', es: 'Empieza feb. 2027' },
  planned: { en: 'Planned · spec ready', es: 'Planificado · especificación lista' },
  active: { en: 'Now', es: 'Ahora' },
};

export const UI = {
  title: { en: 'Who am I today?', es: '¿Quién soy hoy?' },
  pick: { en: 'Select your character', es: 'Escoge tu personaje' },
  start: { en: 'Press start', es: 'Presiona start' },
  ready: { en: 'Ready?', es: '¿Listo?' },
  time: { en: 'Time', es: 'Tiempo' },
  move: { en: 'Special move', es: 'Movimiento especial' },
  player: { en: 'Character', es: 'Personaje' },
  intro: {
    en: "Klk! I'm Elpidio, a Dominican software engineer and new grad, recently moved to Miami and growing into AI health tech and bioinformatics. Pick a character and walk into their room.",
    es: '¡Klk! Soy Elpidio, un ingeniero de software dominicano recién graduado, recién mudado a Miami y creciendo hacia la IA en salud y la bioinformática. Escoge un personaje y entra a su cuarto.',
  },
  enter: { en: 'Enter', es: 'Entrar al cuarto de' },
  room: { en: "'s room", es: '' },
  rotate: { en: '← → choose · Enter start', es: '← → escoger · Enter empezar' },
  back: { en: 'Back to character selection', es: 'Volver a la selección de personaje' },
  sound: { en: 'Sound', es: 'Sonido' },
  motion: { en: 'Reduce motion', es: 'Reducir movimiento' },
  hire: { en: 'Resume and links', es: 'CV y enlaces' },
  resume: { en: 'Resume', es: 'CV' },
  on: { en: 'on', es: 'sí' },
  off: { en: 'off', es: 'no' },
  log: { en: 'All projects', es: 'Todos los proyectos' },
  contact: { en: 'Say hi', es: 'Escríbeme' },
  close: { en: 'Close', es: 'Cerrar' },
  hint: {
    en: 'Walk with WASD or the arrows, or click the floor. Walk up to an object and press E, or click it. 1–7 jump to an object.',
    es: 'Camina con WASD o las flechas, o haz clic en el piso. Acércate a un objeto y presiona E, o haz clic en él. 1–7 van directo a un objeto.',
  },
  hintTouch: {
    en: 'Tap the floor to walk there, tap a numbered object to open it, or pick from the list below.',
    es: 'Toca el piso para caminar ahí, toca un objeto numerado para abrirlo, o escoge de la lista de abajo.',
  },
  inRoom: { en: 'In this room', es: 'En este cuarto' },
  pressE: { en: 'Press E to look', es: 'Presiona E para ver' },
  stats: { en: 'Stats (for fun)', es: 'Stats (de relajo)' },
  lore: { en: 'About me', es: 'Sobre mí' },
  abilities: { en: 'Abilities', es: 'Habilidades' },
  open: { en: 'Open', es: 'Abrir' },
  footer: { en: 'Made by hand in Florida, with Dominican sazón.', es: 'Hecho a mano en Florida, con sazón dominicano.' },
  idHead: { en: 'Alter ego ID', es: 'Cédula de alter ego' },
  born: { en: 'Born', es: 'Nacido en' },
  lives: { en: 'Lives in', es: 'Vive en' },
  postHi: {
    en: "Thanks for walking around my rooms. I'm looking for software engineering roles in AI health tech and bioinformatics in the US, where Python and real data meet real people. If something here clicked, write me. I answer fast.",
    es: 'Gracias por darte la vuelta por mis cuartos. Busco roles de ingeniería de software en IA para la salud y bioinformática en EE. UU., donde Python y los datos reales se encuentran con gente real. Si algo de aquí te gustó, escríbeme. Respondo rápido.',
  },
  postSign: { en: '— Elpidio', es: '— Elpidio' },
  postFrom: { en: 'Greetings from Florida', es: 'Saludos desde Florida' },
};

/* ---------------- PROJECTS ---------------- */

export const CASES: Proj[] = [
  {
    t: { en: 'This portfolio', es: 'Este portafolio' }, y: '2026', caseId: 'portfolio',
    tags: ['Research', 'Figma', 'TypeScript', 'Next.js', 'AI'],
    d: {
      en: "My own site, built in code. Before designing it I reviewed 20+ senior UX/FE portfolios and learned two things: interactive beats static, and people scan instead of reading. v2 had adaptive themes, haptics, sound and ~1.2k lines of hand-written CSS. You're looking at v3.",
      es: 'Mi propio sitio, hecho en código. Antes de diseñarlo revisé más de 20 portafolios de UX/FE senior y aprendí dos cosas: lo interactivo le gana a lo estático, y la gente escanea en vez de leer. La v2 tenía temas adaptativos, hápticos, sonido y ~1.2k líneas de CSS a mano. Esto que ves es la v3.',
    },
    links: [['Repo', GH + 'MyPortfolio']],
  },
  {
    t: 'NetAPEC · UNAPEC thesis', y: '2026', caseId: 'unapec', tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Jest', 'React Native'],
    d: {
      en: 'My Software Engineering capstone, co-authored with two classmates: the analysis and design of a networking app for UNAPEC students, alumni and teachers (14 + 17 requirements, a star-schema data warehouse, seven REST services, three-layer cloud architecture). After graduating I built the first two services, authentication and profiles, in Node.js and PostgreSQL with 33 tests and CI.',
      es: 'Mi tesis de Ingeniería de Software, en coautoría con dos compañeros: el análisis y diseño de una app de networking para estudiantes, egresados y docentes de UNAPEC (14 + 17 requisitos, data warehouse en estrella, siete servicios REST, arquitectura de tres capas). Después de graduarme construí los dos primeros servicios, autenticación y perfiles, en Node.js y PostgreSQL con 33 pruebas y CI.',
    },
    links: [['Repo', GH + 'netapec-api']],
    m: [[{ en: 'Services built', es: 'Servicios construidos' }, '2 / 7'], [{ en: 'Tests', es: 'Pruebas' }, '33'], [{ en: 'Requirements', es: 'Requisitos' }, '14 + 17']],
  },
  {
    t: 'Bleu', y: '2023', caseId: 'bleu', tags: ['Figma', 'Interviews', 'UML', 'Wireflows'],
    d: {
      en: "Bleu's users kept missing their card's cut-off date. In 5 days I ran 8 interviews and reviewed 4 competitor apps: 60% couldn't tell a cut-off date from a due date, and none of the competitors let you set custom alerts. I designed a configurable Alerts module and refreshed the visual identity.",
      es: 'Los usuarios de Bleu olvidaban la fecha de corte de su tarjeta. En 5 días hice 8 entrevistas y revisé 4 apps de la competencia: el 60% no distinguía fecha de corte de fecha de pago, y ninguna app permitía alertas personalizadas. Diseñé un módulo de Alertas configurable y refresqué la identidad visual.',
    },
    m: [[{ en: 'Interviews', es: 'Entrevistas' }, '8'], [{ en: 'Competitors', es: 'Competidores' }, '4'], [{ en: 'Negative feedback goal', es: 'Meta feedback negativo' }, '-40%']],
  },
];

export const BUILDS: Proj[] = [
  { t: 'SRI', y: '2026', badge: 'live', caseId: 'sri', tags: ['React', 'JavaScript', 'CSS'],
    d: { en: 'Information retrieval system: sign up, log in, upload articles and browse the catalog.', es: 'Sistema de recuperación de información: regístrate, inicia sesión, sube artículos y explora el catálogo.' },
    links: [['Live', 'https://elpidiom-sri.vercel.app/'], ['Repo', GH + 'SRI']] },
  { t: 'Buy&Go', y: '2025', badge: 'team', caseId: 'buygo', tags: ['React', 'ASP.NET Core', 'C#', 'EF Core', 'SQL Server'],
    d: { en: 'Full-stack purchasing system with auth: suppliers, departments, items, units, purchase orders and accounting entries.', es: 'Sistema de compras full-stack con autenticación: proveedores, departamentos, artículos, unidades, órdenes de compra y asientos contables.' },
    links: [['Frontend', GH + 'BuyAndGo_Frontend'], ['Backend', GH + 'BackEnd-SistemaCompra']] },
  { t: { en: 'Payroll SOAP service', es: 'Servicio SOAP de nómina' }, y: '2025', tags: ['Node.js', 'Express', 'SOAP', 'MySQL', 'React'],
    d: { en: 'A payroll web service exposed over SOAP from Express, backed by MySQL, with a React client.', es: 'Un servicio web de nómina expuesto por SOAP desde Express, con MySQL detrás y un cliente en React.' },
    links: [['Repo', GH + 'PushFormOpenS']] },
  { t: 'CrudCXC', y: '2024', caseId: 'crudcxc', tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'],
    d: { en: 'Accounts-receivable system: 30-endpoint Express API, MySQL schema, JWT roles, PDF/Excel reports.', es: 'Sistema de cuentas por cobrar: API Express de 30 endpoints, esquema MySQL, roles con JWT, reportes PDF/Excel.' },
    links: [['Repo', GH + 'CrudCXC']] },
  { t: 'FinanzasPlus', y: '2024', badge: 'team', tags: ['ASP.NET MVC', 'C#', 'Razor'],
    d: { en: 'Personal finance web app: accounts, saved cards, transactions and history.', es: 'App web de finanzas personales: cuentas, tarjetas guardadas, transacciones e historial.' },
    links: [['Repo', 'https://github.com/FelixAG0302/FinanzasPlus']] },
  { t: 'TalentCorp', y: '2024', badge: 'team', tags: ['ASP.NET MVC', 'C#', 'Razor'],
    d: { en: 'HR and recruiting system: positions, candidates, interviews, education, experience and employees.', es: 'Sistema de RR. HH. y reclutamiento: puestos, candidatos, entrevistas, educación, experiencia y empleados.' },
    links: [['Repo', 'https://github.com/FelixAG0302/TalentCorp']] },
  { t: 'EmpresaX', y: '2023', tags: ['Xamarin.Forms', 'C#', 'XAML'],
    d: { en: 'Android app to manage clients and their addresses.', es: 'App Android para manejar clientes y sus direcciones.' },
    links: [['Repo', GH + 'PruebaEmpresaX']] },
  { t: 'GREENPICK', y: '2023', tags: ['C#', '.NET Framework', 'WinForms'],
    d: { en: 'Desktop billing system for stores: billing, registration and reports on a linked database.', es: 'Sistema de facturación de escritorio para tiendas: facturación, registros y reportes sobre una base de datos.' },
    links: [['Repo', GH + 'GREENPICK-System-Project']] },
  { t: { en: 'Course scraper', es: 'Scraper de cursos' }, y: '2023', tags: ['Python', 'Selenium', 'BeautifulSoup'],
    d: { en: 'Headless scraper that pulls course listings from Class Central and translates them.', es: 'Scraper headless que saca listados de cursos de Class Central y los traduce.' },
    links: [['Repo', GH + 'Web-Scraping-Test.github.io']] },
];

export const ARCHIVE: Proj[] = [
  { t: 'Ambientaid', y: '2023', tags: ['HTML', 'CSS'],
    d: { en: "A site about the Dominican Republic's environment: how beautiful it is, how it gets polluted, and what we can do.", es: 'Un sitio sobre el medio ambiente de República Dominicana: lo bello que es, cómo se contamina y qué podemos hacer.' },
    links: [['Repo', GH + 'Ambientaid-Web-Project']] },
  { t: { en: 'PlayStation site in Animate', es: 'Sitio PlayStation en Animate' }, y: '2023', tags: ['Adobe Animate'],
    d: { en: 'A whole website made only from animation.', es: 'Un sitio web completo hecho solo con animación.' },
    links: [['Repo', GH + 'Playstation-Web-Project-Adobe-Animate']] },
  { t: 'Portfolio v1', y: '2024', tags: ['HTML', 'SCSS'],
    d: { en: 'My first portfolio. Everybody starts somewhere.', es: 'Mi primer portafolio. Todo el mundo empieza por algún lado.' },
    links: [['Repo', GH + 'portfolio']] },
  { t: { en: 'UNAPEC coursework', es: 'Trabajos de UNAPEC' }, y: '2021–23', tags: ['Photoshop', 'Animate', 'C#', 'SQL', 'Excel VBA'],
    d: { en: 'Graphic design, multimedia, backend, databases and Excel from university.', es: 'Diseño gráfico, multimedia, backend, bases de datos y Excel de la universidad.' },
    links: [['Design', GH + 'Graphic-Design-courseworks'], ['Multimedia', GH + 'Multimedia-courseworks'], ['Backend', GH + 'Backend-Courseworks'], ['DB', GH + 'DatabaseAdm-courseworks'], ['Excel', GH + 'Excel-courseworks']] },
];

export const EXPS: Proj[] = [
  { t: { en: 'Code experiments', es: 'Experimentos de código' }, y: '2019–', tags: ['Three.js', 'WebAudio', 'Shaders', 'AI'],
    d: { en: 'Small prototypes, each answering one question: what would this feel like?', es: 'Prototipos pequeños; cada uno responde una pregunta: ¿cómo se sentiría esto?' },
    links: [['GitHub', GH]] },
  { t: { en: 'This game', es: 'Este juego' }, y: '2026', tags: ['Next.js', 'Canvas', 'WebAudio'],
    d: { en: 'My portfolio as a game. My memoji, pixelated live, four rooms, every project inside.', es: 'Mi portafolio como juego. Mi memoji pixelado en vivo, cuatro cuartos y todos los proyectos adentro.' },
    links: [['Repo', GH + 'MyPortfolio']] },
];

const bio = (n: number, repo: string, t: string, tags: string[], en: string, es: string): Proj => ({
  t, y: { en: `Project ${n} of 9`, es: `Proyecto ${n} de 9` }, badge: 'planned', tags, d: { en, es }, links: [[{ en: 'Spec', es: 'Especificación' }, GH + repo]],
});
export const BIO: Proj[][] = [
  [
    bio(1, 'dna-toolkit-cli', 'DNA Toolkit CLI', ['Python', 'pytest'], 'Terminal app: validate DNA, count bases and GC %, complement, reverse complement, transcribe.', 'App de terminal: valida ADN, cuenta bases y % GC, complemento, complemento reverso, transcripción.'),
    bio(2, 'codon-translator-orf-finder', 'Codon Translator & ORF Finder', ['Python', 'pytest'], 'DNA/RNA to protein in all 6 reading frames, plus ORFs on both strands.', 'De ADN/ARN a proteína en los 6 marcos de lectura, y ORFs en ambas hebras.'),
    bio(3, 'sequence-quiz-game', 'Sequence Quiz Game', ['Python', 'JSON'], 'A terminal quiz on codons and complements, with streaks and saved high scores.', 'Un quiz de terminal sobre codones y complementos, con rachas y récords guardados.'),
  ],
  [
    bio(4, 'fasta-analyzer', 'FASTA Analyzer', ['Streamlit', 'Biopython', 'pandas'], 'Upload a FASTA and get a sortable report: length, GC %, molecular weight. Export to CSV.', 'Sube un FASTA y obtén un reporte ordenable: longitud, % GC, peso molecular. Exporta a CSV.'),
    bio(5, 'sequence-stats-dashboard', 'Sequence Stats Dashboard', ['Streamlit', 'Plotly'], 'Sliding-window GC content, composition charts and ORFs on the plot.', 'Contenido GC por ventana deslizante, gráficas de composición y ORFs en el gráfico.'),
    bio(6, 'pcr-primer-designer', 'PCR Primer Designer', ['Streamlit', 'Biopython'], 'Ranks primer pairs by Tm, GC, GC clamp and repeats, and explains every score.', 'Ordena pares de primers por Tm, GC, GC clamp y repeticiones, y explica cada puntuación.'),
  ],
  [
    bio(7, 'gene-protein-lookup', 'Gene & Protein Lookup', ['NCBI Entrez', 'UniProt'], 'Type BRCA1 or TP53 and get a live card from NCBI and UniProt.', 'Escribe BRCA1 o TP53 y obtén una ficha en vivo de NCBI y UniProt.'),
    bio(8, 'pairwise-alignment-visualizer', 'Pairwise Alignment Visualizer', ['NumPy', 'Plotly'], 'Needleman–Wunsch and Smith–Waterman from scratch, with a traceback heatmap.', 'Needleman–Wunsch y Smith–Waterman desde cero, con un heatmap del traceback.'),
    bio(9, 'variant-effect-explorer', 'Variant Effect Explorer', ['Ensembl VEP', 'pandas'], 'Upload a VCF and explore what each variant might do.', 'Sube un VCF y explora qué podría hacer cada variante.'),
  ],
];

/* Health & bio data analysis series: 10 entry-level projects, each with its own repo and spec. */
const dat = (n: number, repo: string, t: string, tags: string[], en: string, es: string): Proj => ({
  t, y: { en: `Data project ${n} of 10`, es: `Proyecto de datos ${n} de 10` }, badge: 'planned', tags, d: { en, es }, links: [[{ en: 'Spec', es: 'Especificación' }, GH + repo]],
});
export const DATA: Proj[] = [
  dat(1, 'florida-health-indicators', 'Florida Health Indicators', ['pandas', 'Plotly', 'CDC PLACES'],
    "Level 1. How chronic disease and risk factors differ across Florida's 67 counties, from CDC PLACES data: cleaning, group-bys and a county map.",
    'Nivel 1. Cómo cambian las enfermedades crónicas y los factores de riesgo entre los 67 condados de Florida, con datos de CDC PLACES: limpieza, agrupaciones y un mapa por condado.'),
  dat(2, 'genome-assembly-stats', 'Genome Assembly Stats', ['pandas', 'seaborn', 'NCBI'],
    "Level 1. How genome size, GC content and gene count vary across bacteria, fungi, plants and animals, from NCBI's RefSeq assembly catalog.",
    'Nivel 1. Cómo varían el tamaño del genoma, el contenido GC y el número de genes entre bacterias, hongos, plantas y animales, con el catálogo de ensamblajes RefSeq de NCBI.'),
  dat(3, 'clinical-trials-landscape', 'Clinical Trials Landscape', ['pandas', 'matplotlib', 'ClinicalTrials.gov'],
    'Level 1. What diseases are being studied, by whom, and how that changed over 20 years of ClinicalTrials.gov registrations.',
    'Nivel 1. Qué enfermedades se estudian, quién las estudia y cómo cambió eso en 20 años de registros en ClinicalTrials.gov.'),
  dat(4, 'breast-cancer-diagnosis', 'Breast Cancer Diagnosis', ['pandas', 'scikit-learn', 'Classification'],
    'Level 2. Can measurements of cell nuclei from a biopsy image tell a benign tumor from a malignant one? EDA, then a first classifier judged on recall.',
    'Nivel 2. ¿Pueden las medidas de los núcleos celulares de una biopsia distinguir un tumor benigno de uno maligno? EDA y luego un primer clasificador evaluado por recall.'),
  dat(5, 'heart-disease-risk', 'Heart Disease Risk', ['pandas', 'scikit-learn', 'Logistic regression'],
    'Level 2. Which patient measurements are linked to heart disease, and can a simple, explainable model flag high-risk patients?',
    'Nivel 2. Qué medidas de los pacientes se asocian con enfermedades del corazón, y si un modelo simple y explicable puede señalar a los pacientes de alto riesgo.'),
  dat(6, 'diabetes-risk-analysis', 'Diabetes Risk Factors', ['pandas', 'seaborn', 'CDC BRFSS'],
    'Level 2. What lifestyle and health factors go with diabetes in 250,000 Americans surveyed by the CDC, with an imbalanced-class model at the end.',
    'Nivel 2. Qué factores de estilo de vida y salud acompañan a la diabetes en 250,000 estadounidenses encuestados por el CDC, con un modelo para clases desbalanceadas al final.'),
  dat(7, 'drug-reviews-analysis', 'Drug Reviews Analysis', ['pandas', 'scikit-learn', 'Text data'],
    'Level 2. What 160,000 patient reviews say about drugs for depression, diabetes, birth control and more, from ratings to a first text model.',
    'Nivel 2. Qué dicen 160,000 reseñas de pacientes sobre medicamentos para la depresión, la diabetes, los anticonceptivos y más, desde las calificaciones hasta un primer modelo de texto.'),
  dat(8, 'cancer-type-classifier', 'Cancer Type Classifier', ['scikit-learn', 'PCA', 'Streamlit', 'TCGA'],
    'Level 3. Can gene expression (RNA-seq from TCGA) tell five types of cancer apart? Dimensionality reduction, a classifier and a Streamlit app.',
    'Nivel 3. ¿Puede la expresión génica (RNA-seq de TCGA) distinguir cinco tipos de cáncer? Reducción de dimensionalidad, un clasificador y una app en Streamlit.'),
  dat(9, 'hospital-readmissions-analysis', 'Hospital Readmissions', ['pandas', 'scikit-learn', 'Streamlit'],
    'Level 3. Which diabetic patients return to the hospital within 30 days, and can we predict it from 100,000 real encounters?',
    'Nivel 3. Qué pacientes diabéticos regresan al hospital antes de 30 días, y si se puede predecir con 100,000 visitas reales.'),
  dat(10, 'clinical-trial-outcomes', 'Clinical Trial Outcomes', ['SQL', 'PostgreSQL', 'scikit-learn', 'AACT'],
    'Level 3. Why do clinical trials stop early? SQL on the AACT database, then a model that predicts which trials get terminated from how they are designed.',
    'Nivel 3. ¿Por qué se detienen antes de tiempo los ensayos clínicos? SQL sobre la base de datos AACT y luego un modelo que predice qué ensayos se terminan según su diseño.'),
];

export const JOURNEY: Proj[] = [
  { t: { en: "Master's in Bioinformatics", es: 'Maestría en Bioinformática' }, y: 'UNIR · España', badge: 'soon', tags: ['Genomics', 'Biological data', 'AI for health'],
    d: { en: 'The main quest, starting February 2027: computational biology, genomics and AI for health.', es: 'La misión principal, empieza en febrero de 2027: biología computacional, genómica e IA para la salud.' } },
  { t: 'Bioinformatics Journey', y: 'UCSD', badge: 'wip', caseId: 'biolab', tags: ['Python', 'pytest', 'GitHub Actions'],
    d: { en: 'UCSD Bioinformatics Specialization, Course 1: pattern count, pattern matching, reverse complement and frequent words, with 35 pytest tests running in GitHub Actions.', es: 'Especialización de UCSD, Curso 1: conteo y búsqueda de patrones, complemento reverso y palabras frecuentes, con 35 pruebas de pytest corriendo en GitHub Actions.' },
    links: [['Repo', GH + 'bioinformatics-journey']] },
  { t: 'freeCodeCamp Python', y: { en: '14 done · 28 in progress', es: '14 listos · 28 en progreso' }, badge: 'wip', tags: ['Python', 'Functions', 'Strings', 'Validation'],
    d: { en: 'Python certification: 14 labs and workshops completed (functions, strings, validation, dictionaries and sets). 28 more in progress, from OOP to algorithms and graphs.', es: 'Certificación de Python: 14 labs y workshops completados (funciones, strings, validación, diccionarios y sets). 28 más en progreso, de POO a algoritmos y grafos.' },
    links: [['Repo', GH + 'freecodecamp-python']] },
];

const cyber = (n: string, t: string, tags: string[], en: string, es: string): Proj => ({
  t, y: n, tags, d: { en, es }, links: [['Write-up', GH + 'cybersecurity-portfolio']],
});
export const CYBER: Proj[] = [
  cyber('case_01', 'File Permissions in Linux', ['Linux', 'chmod', 'Least privilege'], 'Audited and fixed access control on a Linux file system.', 'Audité y corregí el control de acceso de un sistema de archivos Linux.'),
  cyber('case_02', 'Parking Lot USB', ['Social engineering', 'PII'], 'Someone finds a USB in a parking lot. What leaks, and how do you contain it?', 'Alguien encuentra un USB en un parqueo. ¿Qué se filtra y cómo lo contienes?'),
  cyber('case_03', 'Vulnerability Assessment', ['NIST SP 800-30', 'Threat modeling'], 'Risk assessment of a server and its database, with a remediation plan.', 'Evaluación de riesgo de un servidor y su base de datos, con plan de remediación.'),
  cyber('case_04', 'Incident Report: DoS', ['NIST CSF', 'IDS/IPS', 'SIEM'], 'A DoS incident, worked from Identify all the way to Recover.', 'Un incidente DoS, trabajado desde Identificar hasta Recuperar.'),
];
export const TRAINING: Proj[] = [
  { t: 'Google Cybersecurity Certificate', y: { en: 'Coursework', es: 'Curso' }, tags: ['Linux', 'NIST', 'SIEM'],
    d: { en: 'Where my case files come from. The scenarios are simulated, the skills are real.', es: 'De aquí salen mis expedientes. Los escenarios son simulados, las habilidades son reales.' },
    links: [['Portfolio', GH + 'cybersecurity-portfolio']] },
  { t: 'Caesar cipher', y: 'freeCodeCamp', badge: 'done', tags: ['Python', 'Crypto basics'],
    d: { en: 'The oldest cipher in the book, completed as a freeCodeCamp lab.', es: 'El cifrado más viejo del libro, completado como lab de freeCodeCamp.' } },
  { t: 'Luhn algorithm', y: 'freeCodeCamp', badge: 'wip', tags: ['Python', 'Validation'],
    d: { en: 'The checksum that validates card numbers. My banking years made this one personal. In progress.', es: 'El checksum que valida números de tarjeta. Mis años en banca hicieron este personal. En progreso.' } },
];

export const PORTFOLIO9: Proj = {
  t: { en: 'Bioinformatics roadmap', es: 'Ruta de bioinformática' }, y: { en: '9 projects · 3 levels', es: '9 proyectos · 3 niveles' }, badge: 'planned', caseId: 'biolab',
  tags: ['Python', 'Biopython', 'pandas', 'Streamlit', 'NCBI', 'UniProt', 'Ensembl', 'pytest'],
  d: {
    en: 'Nine projects planned in three levels, each with its own repository and spec. Level 1: pure-Python DNA tools. Level 2: Streamlit apps for FASTA reports, sequence stats and PCR primers. Level 3: real data and public APIs (NCBI, UniProt, Ensembl).',
    es: 'Nueve proyectos planificados en tres niveles, cada uno con su repositorio y especificación. Nivel 1: herramientas de ADN en Python puro. Nivel 2: apps en Streamlit para reportes FASTA, estadísticas de secuencias y primers PCR. Nivel 3: datos reales y APIs públicas (NCBI, UniProt, Ensembl).',
  },
  links: [['GitHub', GH]],
};

export const DATA10: Proj = {
  t: { en: 'Health & bio data analysis', es: 'Análisis de datos de salud y biología' }, y: { en: '10 projects · 3 levels', es: '10 proyectos · 3 niveles' }, badge: 'planned',
  tags: ['Python', 'pandas', 'seaborn', 'Plotly', 'scikit-learn', 'SQL', 'Streamlit'],
  d: {
    en: 'Ten entry-level data projects on real public health and biology data (CDC, NCBI, ClinicalTrials.gov, TCGA, UCI), each with its own repository and spec. Level 1: pandas and charts. Level 2: cleaning and first ML models. Level 3: machine learning on biomedical data, with Streamlit apps and SQL.',
    es: 'Diez proyectos de datos de nivel inicial con datos públicos reales de salud y biología (CDC, NCBI, ClinicalTrials.gov, TCGA, UCI), cada uno con su repositorio y especificación. Nivel 1: pandas y gráficos. Nivel 2: limpieza y primeros modelos de ML. Nivel 3: machine learning con datos biomédicos, con apps en Streamlit y SQL.',
  },
  links: [['GitHub', GH + 'DataAnalysis']],
};

export const SAVES: Proj[] = [
  { t: { en: 'B.S. Software Engineering', es: 'Ingeniería de Software' }, y: 'UNAPEC · RD', badge: 'done', tags: ['Algorithms', 'Databases', 'Systems'],
    d: { en: 'The foundation: software engineering, algorithms, databases and systems.', es: 'La base: ingeniería de software, algoritmos, bases de datos y sistemas.' } },
  { t: { en: 'Python + bioinformatics', es: 'Python + bioinformática' }, y: 'GitHub', badge: 'wip', tags: ['Python', 'pytest', 'CI', 'pandas'],
    d: { en: 'Genome algorithms with 35 tests in CI, 14 freeCodeCamp Python exercises done, and two roadmaps next: 9 bioinformatics projects and 10 health data projects.', es: 'Algoritmos de genoma con 35 pruebas en CI, 14 ejercicios de Python en freeCodeCamp, y dos rutas después: 9 proyectos de bioinformática y 10 de datos de salud.' } },
  { t: { en: "Master's in Bioinformatics", es: 'Maestría en Bioinformática' }, y: 'UNIR', badge: 'soon', tags: ['Health AI'],
    d: { en: 'Next stop: computational biology and AI for health.', es: 'Próxima parada: biología computacional e IA para la salud.' } },
  { t: { en: 'Banco Popular Dominicano', es: 'Banco Popular Dominicano' }, y: { en: 'Dec 2023 – now', es: 'Dic 2023 – hoy' }, badge: 'done', tags: ['Digital banking', 'Web + mobile'],
    d: { en: 'UX Designer, Assistant Manager. Co-launched the DR’s first free instant payment rail, now 100K transactions a month.', es: 'UX Designer, Gerente Asistente. Co-lancé el primer sistema de pagos instantáneos gratuito de RD, hoy 100K transacciones al mes.' } },
  { t: { en: 'DR → Florida', es: 'RD → Florida' }, y: { en: 'New map', es: 'Mapa nuevo' }, badge: 'done', tags: ['Relocation'],
    d: { en: 'Packed up and moved. Still looking for a good chinola in the supermarket.', es: 'Empaqué y me mudé. Todavía busco una buena chinola en el supermercado.' } },
  { t: { en: 'A role in AI health tech or bioinformatics', es: 'Un rol en IA para la salud o bioinformática' }, y: { en: 'Main quest', es: 'Misión principal' }, badge: 'active', tags: ['Python', 'Health AI', 'Bioinformatics'],
    d: { en: 'This is where you come in.', es: 'Aquí es donde entras tú.' } },
];

/* ---------------- ALTER EGOS + ROOMS ---------------- */
const door = (cap: L): Item => ({ id: 'door', label: { en: 'Door', es: 'Puerta' }, sub: { en: 'Say hi', es: 'Escríbeme' }, cap, skin: 'postcard', x: 10, y: 58, w: 28, h: 70 });

const EGOS_RAW: Ego[] = [
  {
    id: 'pixel', name: 'Pixel', num: '01', color: '#3577d4',
    role: { en: 'Software engineering · full-stack projects', es: 'Ingeniería de software · proyectos full-stack' },
    room: { en: "Pixel's studio", es: 'El estudio de Pixel' },
    hover: { en: 'Where I build: full-stack apps with React, C# and Node.js, and the system design of my capstone thesis.', es: 'Donde construyo: apps full-stack con React, C# y Node.js, y el diseño de sistema de mi tesis.' },
    enter: { en: "11:47 pm. Lo-fi on, cafecito getting cold. This is where I work.", es: '11:47 pm. Lo-fi puesto, el cafecito enfriándose. Aquí es donde trabajo.' },
    stats: [[{ en: 'Code', es: 'Código' }, 8], [{ en: 'APIs & data', es: 'APIs y datos' }, 8], [{ en: 'Teamwork', es: 'Trabajo en equipo' }, 9], [{ en: 'Curiosity', es: 'Curiosidad' }, 10]],
    lore: { en: "I graduated in Software Engineering from UNAPEC in April 2026 with a 3.90 GPA. This room holds what I built along the way: Buy&Go, a team e-commerce app with an ASP.NET Core API on SQL Server; CrudCXC, an accounts-receivable system I built alone with React, Express and MySQL; and NetAPEC, the capstone where my team designed a mobile platform from requirements to cloud architecture. My day job at Banco Popular (UX Designer and Assistant Manager) puts me in sprints with developers and tech leads, which taught me how real products ship.", es: 'Me gradué de Ingeniería de Software en UNAPEC en abril de 2026 con GPA 3.90. Este cuarto guarda lo que construí en el camino: Buy&Go, una app de e-commerce en equipo con una API en ASP.NET Core sobre SQL Server; CrudCXC, un sistema de cuentas por cobrar que hice solo con React, Express y MySQL; y NetAPEC, la tesis donde mi equipo diseñó una plataforma móvil desde los requisitos hasta la arquitectura en la nube. Mi trabajo en Banco Popular (UX Designer y Gerente Asistente) me pone en sprints con desarrolladores y tech leads, y me enseñó cómo se lanzan productos reales.' },
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js / Express', 'C# / ASP.NET Core', 'SQL Server', 'MySQL', 'REST APIs', 'Git'],
    special: [{ en: 'End to end', es: 'De punta a punta' }, { en: 'Takes a feature from the database table to the button that uses it.', es: 'Lleva una funcionalidad desde la tabla de la base de datos hasta el botón que la usa.' }],
    dimension: { en: 'Software engineering · my primary track', es: 'Ingeniería de software · mi camino principal' },
    tag: { en: 'Software engineering', es: 'Ingeniería de software' },
    signature: ['buygo', 'crudcxc', 'unapec'],
    items: [
      door({ en: "The door. If you got here, you might as well say hi.", es: 'La puerta. Si llegaste hasta aquí, aprovecha y escríbeme.' }),
      { id: 'bed', label: { en: 'Bed', es: 'Cama' }, sub: { en: 'My ID', es: 'Mi cédula' }, skin: 'id', x: 42, y: 104, w: 80, h: 62, cap: { en: "My bed, currently occupied by a pixel cat. My ID is on the pillow.", es: 'Mi cama, ocupada ahora mismo por un gato pixelado. Mi cédula está en la almohada.' } },
      { id: 'wall', label: { en: 'Sticky wall', es: 'Pared de post-its' }, sub: { en: 'Case studies', es: 'Casos de estudio' }, skin: 'board', x: 142, y: 28, w: 74, h: 50, projects: CASES,
        cap: { en: 'Every project starts here: interview quotes, wireflows, too many post-its.', es: 'Todo proyecto empieza aquí: citas de entrevistas, wireflows, demasiados post-its.' },
        intro: { en: 'Research first, then the interface, then the code. These three are my favorite.', es: 'Primero la investigación, después la interfaz, después el código. Estos tres son mis favoritos.' } },
      { id: 'arcade', label: { en: 'Arcade', es: 'Maquinita' }, sub: { en: 'Experiments', es: 'Experimentos' }, skin: 'crt', x: 228, y: 92, w: 26, h: 74, projects: EXPS,
        cap: { en: 'A maquinita that only plays my prototypes. Insert coin.', es: 'Una maquinita que solo juega mis prototipos. Echa una moneda.' },
        intro: { en: 'SELECT A GAME', es: 'ESCOGE UN JUEGO' } },
      { id: 'desk', label: { en: 'Desk', es: 'Escritorio' }, sub: { en: 'Full-stack builds', es: 'Proyectos full-stack' }, skin: 'files', x: 266, y: 84, w: 86, h: 82, projects: BUILDS,
        cap: { en: 'Two monitors, one cold cafecito, 47 tabs. Everything I built end to end lives here.', es: 'Dos monitores, un cafecito frío, 47 pestañas. Todo lo que he construido de punta a punta vive aquí.' },
        intro: { en: '~/projects', es: '~/proyectos' } },
      { id: 'shelf', label: { en: 'Shelf', es: 'Repisa' }, sub: { en: 'Early work', es: 'Primeros trabajos' }, skin: 'shelf', x: 362, y: 40, w: 44, h: 90, projects: ARCHIVE,
        cap: { en: 'Boxes from university. I keep them so I remember where I started.', es: 'Cajas de la universidad. Las guardo para acordarme de dónde empecé.' },
        intro: { en: 'Pull a box off the shelf.', es: 'Saca una caja de la repisa.' } },
    ],
  },
  {
    id: 'helix', name: 'Helix', num: '02', color: '#2e9e5b',
    role: { en: 'Python · bioinformatics · health AI', es: 'Python · bioinformática · IA en salud' },
    room: { en: "Helix's lab", es: 'El laboratorio de Helix' },
    hover: { en: 'Where I’m headed: Python, biological data and AI for health. Same engineer, but now the data is alive.', es: 'Hacia donde voy: Python, datos biológicos e IA para la salud. El mismo ingeniero, pero ahora los datos están vivos.' },
    enter: { en: 'Careful, something is bubbling. My tested genome algorithms are on the poster; the 9-project bioinformatics roadmap is on the bench, the screen and the freezer, and 10 health data notebooks sit on the shelf.', es: 'Cuidado, algo está burbujeando. Mis algoritmos de genoma con pruebas están en el póster; la ruta de 9 proyectos de bioinformática está en la mesa, la pantalla y el congelador, y 10 libretas de datos de salud están en la repisa.' },
    stats: [[{ en: 'Biology', es: 'Biología' }, 7], [{ en: 'Data', es: 'Datos' }, 8], [{ en: 'ML', es: 'ML' }, 7], [{ en: 'Curiosity', es: 'Curiosidad' }, 10]],
    lore: { en: "Software engineer heading into AI health tech and bioinformatics. My Master's in Bioinformatics starts in February 2027. Meanwhile I learn the way I ship code: UCSD's genome algorithms in Python with 35 tests running in CI, freeCodeCamp's Python certification (14 exercises done), and two roadmaps that come next: 9 bioinformatics projects and 10 health and bio data analysis projects with pandas and machine learning.", es: 'Ingeniero de software rumbo a la IA en salud y la bioinformática. Mi Maestría en Bioinformática empieza en febrero de 2027. Mientras, aprendo como escribo código: los algoritmos de genoma de UCSD en Python con 35 pruebas en CI, la certificación de Python de freeCodeCamp (14 ejercicios listos), y dos rutas que vienen después: 9 proyectos de bioinformática y 10 proyectos de análisis de datos de salud y biología con pandas y machine learning.' },
    skills: ['Python', 'pytest', 'GitHub Actions', 'Sequence algorithms', 'Next: Biopython', 'Next: pandas', 'Next: scikit-learn', 'Next: SQL', 'Next: NCBI / UniProt / Ensembl'],
    special: [{ en: 'Sequence sight', es: 'Vista de secuencia' }, { en: 'Looks at raw ACGT and finds the story.', es: 'Mira ACGT crudo y encuentra la historia.' }],
    dimension: { en: 'Bioinformatics & health AI · where I\u2019m headed', es: 'Bioinformática e IA en salud · hacia donde voy' },
    tag: { en: 'Bioinformatics · learning', es: 'Bioinformática · aprendiendo' },
    signature: ['biolab'],
    items: [
      door({ en: 'Biohazard sign on the door, but friendly visitors are welcome.', es: 'Letrero de riesgo biológico en la puerta, pero las visitas amables son bienvenidas.' }),
      { id: 'bed', label: { en: 'Bed', es: 'Cama' }, sub: { en: 'My ID', es: 'Mi cédula' }, skin: 'id', x: 42, y: 104, w: 92, h: 62, cap: { en: 'Lab coat on the hook, ID on the bed. Yes, I sleep in the lab.', es: 'La bata en el gancho, la cédula en la cama. Sí, duermo en el laboratorio.' } },
      { id: 'dna', label: { en: 'DNA poster', es: 'Póster de ADN' }, sub: { en: 'My path', es: 'Mi camino' }, skin: 'board', x: 140, y: 24, w: 44, h: 66, projects: JOURNEY,
        cap: { en: 'It never stops spinning. Neither does the learning.', es: 'Nunca deja de girar. El aprendizaje tampoco.' },
        intro: { en: 'From software engineer to bioinformatician, one tested script at a time.', es: 'De ingeniero de software a bioinformático, un script probado a la vez.' } },
      { id: 'bench', label: { en: 'Bench', es: 'Mesa de trabajo' }, sub: { en: 'Level 1 · Pure Python', es: 'Nivel 1 · Python puro' }, skin: 'rack', x: 196, y: 88, w: 92, h: 78, projects: BIO[0], tag: { en: 'Level 1', es: 'Nivel 1' },
        cap: { en: 'Level 1: pure Python, standard library only. Pick a tube.', es: 'Nivel 1: Python puro, solo librería estándar. Escoge un tubo.' },
        intro: { en: 'Level 1 · Pure Python', es: 'Nivel 1 · Python puro' } },
      { id: 'seq', label: { en: 'Sequencer', es: 'Secuenciador' }, sub: { en: 'Level 2 · Web apps', es: 'Nivel 2 · Apps web' }, skin: 'files', x: 300, y: 80, w: 64, h: 86, projects: BIO[1], tag: { en: 'Level 2', es: 'Nivel 2' },
        cap: { en: 'A screen streaming A, C, G, T. Level 2: Streamlit apps.', es: 'Una pantalla transmitiendo A, C, G, T. Nivel 2: apps en Streamlit.' },
        intro: { en: '~/level-2', es: '~/nivel-2' } },
      { id: 'freezer', label: { en: '−80° freezer', es: 'Congelador −80°' }, sub: { en: 'Level 3 · Real data', es: 'Nivel 3 · Datos reales' }, skin: 'rack', x: 378, y: 84, w: 38, h: 82, projects: BIO[2], tag: { en: 'Level 3', es: 'Nivel 3' },
        cap: { en: 'The real samples live here. Level 3: real data and public APIs.', es: 'Aquí viven las muestras reales. Nivel 3: datos reales y APIs públicas.' },
        intro: { en: 'Level 3 · Real data and public APIs', es: 'Nivel 3 · Datos reales y APIs públicas' } },
      { id: 'notebooks', label: { en: 'Data shelf', es: 'Repisa de datos' }, sub: { en: 'Health data · 10 projects', es: 'Datos de salud · 10 proyectos' }, skin: 'files', x: 196, y: 34, w: 92, h: 24, projects: DATA, tag: { en: 'Data', es: 'Datos' },
        cap: { en: 'Ten notebooks of real health and biology data: CDC, NCBI, clinical trials, TCGA. pandas and charts first, then machine learning.', es: 'Diez libretas con datos reales de salud y biología: CDC, NCBI, ensayos clínicos, TCGA. Primero pandas y gráficos, después machine learning.' },
        intro: { en: '~/health-data', es: '~/datos-de-salud' } },
    ],
  },
  {
    id: 'cipher', name: 'Cipher', num: '03', color: '#b3363f',
    role: { en: 'Red hat, security mindset', es: 'Red hat, mente de seguridad' },
    room: { en: "Cipher's hideout", es: 'La guarida de Cipher' },
    hover: { en: 'My red-hat side. I like knowing how things break, so the things I build don’t.', es: 'Mi lado red hat. Me gusta saber cómo se rompen las cosas, para que lo que yo construyo no se rompa.' },
    enter: { en: "Lights off, screens on. Don't touch the red cable.", es: 'Luces apagadas, pantallas prendidas. No toques el cable rojo.' },
    stats: [[{ en: 'Stealth', es: 'Sigilo' }, 8], [{ en: 'Recon', es: 'Recon' }, 8], [{ en: 'Logic', es: 'Lógica' }, 9], [{ en: 'Paranoia', es: 'Paranoia' }, 10]],
    lore: { en: "I'm a software engineer building real security skills so I can bring a security-first mindset to everything I ship. My training is the Google Cybersecurity Professional Certificate: access control, risk, social engineering, incident response.", es: 'Soy un ingeniero de software construyendo habilidades reales de seguridad para llevar una mente security-first a todo lo que lanzo. Mi entrenamiento es el Google Cybersecurity Professional Certificate: control de acceso, riesgo, ingeniería social, respuesta a incidentes.' },
    skills: ['Linux CLI', 'Access control', 'NIST SP 800-30', 'NIST CSF', 'Threat modeling', 'IDS/IPS', 'SIEM', 'Incident response'],
    special: [{ en: 'Shadow audit', es: 'Auditoría en la sombra' }, { en: 'Finds the weak spot before someone else does.', es: 'Encuentra el punto débil antes que otro.' }],
    dimension: { en: 'Security mindset · how I protect what I build', es: 'Mentalidad de seguridad · cómo protejo lo que construyo' },
    tag: { en: 'Security', es: 'Seguridad' },
    signature: [],
    items: [
      door({ en: 'Three locks and a keypad. Knocking still works.', es: 'Tres candados y un teclado. Tocar la puerta todavía funciona.' }),
      { id: 'bed', label: { en: 'Bunk', es: 'Litera' }, sub: { en: 'My ID', es: 'Mi cédula' }, skin: 'id', x: 46, y: 90, w: 72, h: 76, cap: { en: 'The red hat on the hook is not just a metaphor.', es: 'El sombrero rojo en el gancho no es solo una metáfora.' } },
      { id: 'screens', label: { en: 'Monitor wall', es: 'Pared de monitores' }, sub: { en: 'Case files', es: 'Expedientes' }, skin: 'terminal', x: 136, y: 24, w: 108, h: 142, projects: CYBER,
        cap: { en: 'Four screens, code rain and a radar. Four case files open.', es: 'Cuatro pantallas, lluvia de código y un radar. Cuatro expedientes abiertos.' },
        intro: { en: 'ls ./case-files', es: 'ls ./expedientes' } },
      { id: 'rack', label: { en: 'Server rack', es: 'Rack de servidores' }, sub: { en: 'Arsenal', es: 'Arsenal' }, skin: 'terminal', x: 262, y: 62, w: 40, h: 104,
        cap: { en: 'Blinking lights, humming fans. My toolkit.', es: 'Luces parpadeando, ventiladores sonando. Mis herramientas.' },
        intro: { en: 'cat skills.txt', es: 'cat habilidades.txt' } },
      { id: 'cork', label: { en: 'Cork board', es: 'Corcho' }, sub: { en: 'Training', es: 'Entrenamiento' }, skin: 'board', x: 318, y: 28, w: 72, h: 54, projects: TRAINING,
        cap: { en: 'Red string, pins, my training plan.', es: 'Hilo rojo, chinchetas, mi plan de entrenamiento.' },
        intro: { en: 'The training behind the hat.', es: 'El entrenamiento detrás del sombrero.' } },
    ],
  },
  {
    id: 'elpidio', name: 'Elpidio', num: '04', color: '#c27a2c',
    role: { en: 'Beyond the screen', es: 'Más allá de la pantalla' },
    room: { en: 'Beyond the Screen', es: 'Más allá de la pantalla' },
    hover: { en: 'Just me. Soccer on the TV, a pot on the stove and my people around.', es: 'Yo nada más. Fútbol en la tele, una olla en el fogón y mi gente alrededor.' },
    enter: { en: "Welcome to my room. Florida sun outside, Dominican music inside. Ponte cómodo.", es: 'Bienvenido a mi cuarto. Sol de Florida afuera, música dominicana adentro. Ponte cómodo.' },
    stats: [[{ en: 'Curiosity', es: 'Curiosidad' }, 10], [{ en: 'Stamina', es: 'Aguante' }, 8], [{ en: 'Sazón', es: 'Sazón' }, 9], [{ en: 'Loyalty', es: 'Lealtad' }, 10]],
    lore: { en: "22, Dominican, living in Florida. I play soccer and watch every match I can (Barça forever), I hit the gym to clear my head, I learn something new every day, and I cook for my people. Every other character runs on this one.", es: '22 años, dominicano, viviendo en Florida. Juego fútbol y veo todos los partidos que puedo (Barça siempre), voy al gym para despejar la mente, aprendo algo nuevo cada día y cocino para mi gente. Todos los demás personajes funcionan gracias a este.' },
    skills: ['Soccer', 'Gym', 'Cooking', 'Learning', 'Quality time', 'English', 'Español', 'Português'],
    special: [{ en: 'Sunday sancocho', es: 'Sancocho de domingo' }, { en: 'Restores 100% HP to the whole party.', es: 'Restaura 100% de vida a todo el grupo.' }],
    dimension: { en: 'Beyond the screen · who I am off the clock', es: 'Más allá de la pantalla · quién soy fuera del trabajo' },
    tag: { en: 'Human being', es: 'Ser humano' },
    signature: [],
    items: [
      door({ en: "My door. Come in, there's food.", es: 'Mi puerta. Entra, que hay comida.' }),
      { id: 'bed', label: { en: 'Bed', es: 'Cama' }, sub: { en: 'My ID', es: 'Mi cédula' }, skin: 'id', x: 42, y: 104, w: 82, h: 62, cap: { en: 'The Dominican flag watches over my bed.', es: 'La bandera dominicana cuida mi cama.' } },
      { id: 'soccer', label: { en: 'Soccer corner', es: 'Esquina del fútbol' }, sub: { en: 'Sports', es: 'Deportes' }, skin: 'ticket', x: 178, y: 36, w: 76, h: 130, cap: { en: 'Mini goal, Barça scarf, dumbbells. Match day energy.', es: 'Mini portería, bufanda del Barça, pesas. Energía de día de partido.' } },
      { id: 'books', label: { en: 'Bookshelf', es: 'Librero' }, sub: { en: 'Always learning', es: 'Siempre aprendiendo' }, skin: 'shelf', x: 258, y: 40, w: 50, h: 126,
        projects: [JOURNEY[0], JOURNEY[1], JOURNEY[2], TRAINING[0]],
        cap: { en: 'Full shelves, and the plant on top keeps growing. Like me, hopefully.', es: 'Repisas llenas, y la mata de arriba sigue creciendo. Como yo, ojalá.' },
        intro: { en: 'What I’m studying now, and what starts next.', es: 'Lo que estoy estudiando ahora, y lo que empieza pronto.' } },
      { id: 'kitchen', label: { en: 'Kitchen', es: 'Cocina' }, sub: { en: 'Cooking & my people', es: 'Cocina y mi gente' }, skin: 'recipe', x: 318, y: 62, w: 98, h: 104, cap: { en: 'Something is on the stove. Plátanos on the board. Somebody is coming over.', es: 'Hay algo en el fogón. Plátanos en la tabla. Alguien viene de visita.' } },
      { id: 'wall', label: { en: 'Photo wall', es: 'Pared de fotos' }, sub: { en: 'Save files', es: 'Partidas guardadas' }, skin: 'polaroids', x: 424, y: 28, w: 50, h: 138, projects: SAVES, cap: { en: 'Photos, a diploma and a small trophy. My save files.', es: 'Fotos, un diploma y un trofeíto. Mis partidas guardadas.' } },
    ],
  },
];

/* Character order: my current work first, then where I'm headed. Numbers follow the order. */
export const EGOS: Ego[] = (['pixel', 'helix', 'cipher', 'elpidio'] as EgoId[]).map((id, i) => ({ ...EGOS_RAW.find(e => e.id === id)!, num: `0${i + 1}` }));

export const SKILL_GROUPS: { k: L; v: string[] }[] = [
  { k: { en: 'systems', es: 'sistemas' }, v: ['linux-cli', 'access-control', 'least-privilege', 'firewalls', 'ids-ips', 'siem', 'dos-mitigation'] },
  { k: { en: 'frameworks', es: 'marcos' }, v: ['nist-sp-800-30', 'nist-csf'] },
  { k: { en: 'mindset', es: 'mentalidad' }, v: ['threat-modeling', 'attacker-mindset', 'mfa', 'encryption', 'backups', 'clear-write-ups'] },
];

export const RECIPE = {
  title: { en: 'Sunday sancocho', es: 'Sancocho de domingo' },
  serves: { en: 'Serves: everybody who shows up', es: 'Para: todo el que llegue' },
  ingredients: [
    { en: 'Patience (it takes hours)', es: 'Paciencia (son horas)' },
    { en: 'Plátanos, yuca, auyama', es: 'Plátanos, yuca, auyama' },
    { en: 'Whatever meat is in the fridge', es: 'La carne que haya en la nevera' },
    { en: 'Bachata in the background', es: 'Bachata de fondo' },
    { en: 'At least four people at the table', es: 'Por lo menos cuatro personas en la mesa' },
  ],
  steps: {
    en: 'Cooking is how I make quality time happen. Phones down, food up, everybody talks. Same energy I bring to a team.',
    es: 'Cocinar es mi manera de crear tiempo de calidad. Celulares abajo, comida arriba, todo el mundo habla. La misma energía que llevo a un equipo.',
  },
};

export const TICKET = {
  match: { en: 'Elpidio vs. Monday', es: 'Elpidio vs. el lunes' },
  lines: [
    { k: { en: 'Position', es: 'Posición' }, v: { en: 'Wherever the team needs me', es: 'Donde el equipo me necesite' } },
    { k: { en: 'Club', es: 'Club' }, v: { en: 'FC Barcelona, always', es: 'FC Barcelona, siempre' } },
    { k: { en: 'Training', es: 'Entreno' }, v: { en: 'Gym, to clear my head', es: 'Gym, para despejar la mente' } },
    { k: { en: 'Watch party', es: 'Para ver el partido' }, v: { en: 'Every match I can', es: 'Todos los partidos que pueda' } },
  ],
  note: { en: "I play like I work: I don't stop until the final whistle.", es: 'Juego como trabajo: no paro hasta el pitazo final.' },
};

/* ---------------- RECRUITER MODE ---------------- */
export type Track = 'ux' | 'build' | 'bio' | 'data' | 'sec' | 'early';
export const TRACKS: { id: Track | 'all'; label: L }[] = [
  { id: 'all', label: { en: 'All', es: 'Todo' } },
  { id: 'build', label: { en: 'Software engineering', es: 'Ingeniería de software' } },
  { id: 'bio', label: { en: 'Python & bioinformatics', es: 'Python y bioinformática' } },
  { id: 'data', label: { en: 'Health data & ML', es: 'Datos de salud y ML' } },
  { id: 'ux', label: { en: 'UX case studies', es: 'Casos UX' } },
  { id: 'sec', label: { en: 'Security', es: 'Seguridad' } },
  { id: 'early', label: { en: 'Early work', es: 'Primeros trabajos' } },
];
export const ALL_PROJECTS: { p: Proj; track: Track }[] = [
  ...[...BUILDS].sort((a, b) => +!['buygo', 'crudcxc'].includes(a.caseId || '') - +!['buygo', 'crudcxc'].includes(b.caseId || '')).map(p => ({ p, track: 'build' as Track })),
  ...CASES.filter(p => p.caseId === 'unapec' || p.caseId === 'portfolio').map(p => ({ p, track: 'build' as Track })),
  ...BIO.flat().map(p => ({ p, track: 'bio' as Track })),
  ...JOURNEY.slice(1).map(p => ({ p, track: 'bio' as Track })),
  ...DATA.map(p => ({ p, track: 'data' as Track })),
  ...CYBER.map(p => ({ p, track: 'sec' as Track })),
  ...TRAINING.map(p => ({ p, track: 'sec' as Track })),
  ...CASES.filter(p => p.caseId !== 'unapec' && p.caseId !== 'portfolio').map(p => ({ p, track: 'ux' as Track })),
  ...EXPS.map(p => ({ p, track: 'ux' as Track })),
  ...ARCHIVE.map(p => ({ p, track: 'early' as Track })),
];

export const FEATURED: Proj[] = [PORTFOLIO9, DATA10, JOURNEY[1]];

export const QUICK = {
  mode: { en: 'Recruiter mode', es: 'Modo reclutador' },
  play: { en: 'Game mode', es: 'Modo juego' },
  hurry: { en: 'In a hurry? Recruiter mode', es: '¿Con prisa? Modo reclutador' },
  hurrySub: { en: 'Everything on one page, no game.', es: 'Todo en una página, sin juego.' },
  role: { en: 'Software Engineering Graduate · open to entry-level software engineering roles and internships', es: 'Graduado en Ingeniería de Software · abierto a roles junior de ingeniería de software y pasantías' },
  where: { en: 'Miami, FL · authorized to work in the US, no sponsorship required · available now', es: 'Miami, FL · autorizado para trabajar en EE. UU., sin necesidad de patrocinio · disponible ya' },
  lead: {
    en: "Software Engineering graduate (UNAPEC, April 2026, GPA 3.90) looking for an entry-level Software Engineer, Junior Developer or Full-Stack role, or an internship. My engineering experience comes from academic and personal projects: full-stack apps with React front ends and C# / ASP.NET Core or Node.js / Express APIs on SQL Server and MySQL, plus a capstone thesis where my team designed a mobile platform end to end. I also bring industry experience working alongside engineering teams on enterprise digital products.",
    es: 'Graduado de Ingeniería de Software (UNAPEC, abril 2026, GPA 3.90) buscando un rol junior de Software Engineer, Developer o Full-Stack, o una pasantía. Mi experiencia en ingeniería viene de proyectos académicos y personales: apps full-stack con frontends en React y APIs en C# / ASP.NET Core o Node.js / Express sobre SQL Server y MySQL, y una tesis donde mi equipo diseñó una plataforma móvil de punta a punta. También traigo experiencia en la industria trabajando junto a equipos de ingeniería en productos digitales empresariales.',
  },
  facts: [
    { k: '3.90', v: { en: 'GPA, B.S. Software Engineering, Universidad APEC, April 2026', es: 'GPA, Ingeniería de Software, Universidad APEC, abril 2026' } },
    { k: '63', v: { en: 'automated API tests in CI across CrudCXC (30) and the NetAPEC API (33)', es: 'pruebas automáticas de API en CI entre CrudCXC (30) y la API de NetAPEC (33)' } },
    { k: '67', v: { en: 'REST endpoints documented across Buy&Go (team) and CrudCXC (solo)', es: 'endpoints REST documentados entre Buy&Go (equipo) y CrudCXC (solo)' } },
    { k: '13', v: { en: 'relational tables designed with foreign keys across the same two apps', es: 'tablas relacionales diseñadas con llaves foráneas en esas dos apps' } },
  ],
  projFact: { en: 'projects in total, software engineering first', es: 'proyectos en total, primero ingeniería de software' },
  print: { en: 'Print / save PDF', es: 'Imprimir / guardar PDF' },
  email: { en: 'Email me', es: 'Escríbeme' },
  exp: { en: 'Experience', es: 'Experiencia' },
  edu: { en: 'Education', es: 'Educación' },
  certs: { en: 'Certifications', es: 'Certificaciones' },
  skills: { en: 'Skills', es: 'Habilidades' },
  featured: { en: 'Featured projects', es: 'Proyectos destacados' },
  projects: { en: 'All projects', es: 'Todos los proyectos' },
  search: { en: 'Search projects or tools', es: 'Busca proyectos o herramientas' },
  none: { en: 'No projects match that.', es: 'Ningún proyecto coincide.' },
  count: { en: 'projects', es: 'proyectos' },
  jobs: [
    { t: { en: 'UX Designer · Assistant Manager', es: 'UX Designer · Gerente Asistente' }, where: { en: 'Banco Popular Dominicano · Santo Domingo', es: 'Banco Popular Dominicano · Santo Domingo' }, when: { en: 'Dec 2023 – Present', es: 'Dic 2023 – Actual' },
      d: [
        { en: 'Work in Agile/Scrum teams with product owners, tech leads and developers on web and mobile banking products.', es: 'Trabajo en equipos Agile/Scrum con product owners, tech leads y desarrolladores en productos bancarios web y móviles.' },
        { en: 'Review engineering-built features against functional specs before each release, which cut post-release defects by 30%.', es: 'Reviso las funcionalidades construidas por ingeniería contra las especificaciones antes de cada release, lo que redujo los defectos post-lanzamiento un 30%.' },
      ] },
    { t: { en: 'Webmaster', es: 'Webmaster' }, where: { en: 'Teclalibre Multimedios · Remote', es: 'Teclalibre Multimedios · Remoto' }, when: { en: 'Mar 2020 – Dec 2023', es: 'Mar 2020 – Dic 2023' },
      d: [
        { en: 'Set up and ran two WordPress and Joomla sites (a digital newspaper and a web radio) on custom templates, handling hosting, domains and server issues.', es: 'Monté y mantuve dos sitios en WordPress y Joomla (un periódico digital y una radio web) con plantillas propias, encargándome de hosting, dominios y problemas del servidor.' },
      ] },
    { t: { en: 'Information Technology Intern', es: 'Pasante de Tecnología' }, where: { en: 'Grupo Corripio · Dominican Republic', es: 'Grupo Corripio · República Dominicana' }, when: { en: 'Nov 2021 – Mar 2022', es: 'Nov 2021 – Mar 2022' },
      d: [
        { en: 'Kept 30+ workstations and printers running by configuring, deploying and troubleshooting hardware, network and software issues.', es: 'Mantuve funcionando más de 30 estaciones de trabajo e impresoras configurando y resolviendo problemas de hardware, red y software.' },
      ] },
  ],
  school: [
    { t: { en: 'B.S. Software Engineering · GPA 3.90 / 4.00', es: 'Ingeniería de Software · GPA 3.90 / 4.00' }, where: { en: 'Universidad APEC · Santo Domingo', es: 'Universidad APEC · Santo Domingo' }, when: { en: 'Apr 2026', es: 'Abr 2026' } },
    { t: { en: "Master's degree, Bioinformatics", es: 'Maestría en Bioinformática' }, where: { en: 'Universidad Internacional de La Rioja (UNIR) · Spain', es: 'Universidad Internacional de La Rioja (UNIR) · España' }, when: { en: 'Starts Feb 2027', es: 'Empieza feb 2027' } },
    { t: { en: 'Technical High School Diploma, Development and Administration of Computer Applications · 98.72 / 100', es: 'Bachillerato Técnico en Desarrollo y Administración de Aplicaciones Informáticas · 98.72 / 100' }, where: { en: 'Colegio APEC Fernando Arturo de Meriño', es: 'Colegio APEC Fernando Arturo de Meriño' }, when: { en: 'Jun 2022', es: 'Jun 2022' } },
  ],
  certList: [
    'React – The Complete Guide, incl. Hooks, React Router, Redux · Udemy',
    'Google Cybersecurity Professional Certificate · Google',
    'Google UX Design Professional Certificate · Google',
    'Data Analysis with Python · freeCodeCamp',
    'Python Certification · freeCodeCamp',
    'Foundational C# with Microsoft · freeCodeCamp',
    'SQL Certification · TestDome',
    'How to Manage a Remote Team · GitLab',
  ],
  skillGroups: [
    { k: { en: 'Programming languages', es: 'Lenguajes de programación' }, v: ['JavaScript', 'TypeScript', 'C#', 'Python', 'SQL'] },
    { k: { en: 'Frontend', es: 'Frontend' }, v: ['React (Hooks, Router, Redux)', 'Next.js', 'HTML / CSS', 'Bootstrap', 'axios'] },
    { k: { en: 'Backend', es: 'Backend' }, v: ['Node.js / Express', 'ASP.NET Core', 'Entity Framework Core', 'REST APIs', 'JWT / bcrypt auth'] },
    { k: { en: 'Databases', es: 'Bases de datos' }, v: ['SQL Server', 'MySQL', 'Relational data modeling', 'Firebase'] },
    { k: { en: 'Development tools', es: 'Herramientas de desarrollo' }, v: ['Git / GitHub', 'GitHub Actions', 'pytest', 'Swagger', 'Azure', 'Vercel', 'Linux', 'Agile / Scrum'] },
  ],
  also: { en: 'Also exploring: bioinformatics (Python sequence analysis), health data analysis (pandas, scikit-learn) and cybersecurity (Google Cybersecurity certificate). Languages: English, Spanish, Portuguese.', es: 'También explorando: bioinformática (análisis de secuencias en Python), análisis de datos de salud (pandas, scikit-learn) y ciberseguridad (certificado de Ciberseguridad de Google). Idiomas: inglés, español, portugués.' },
  trackOf: { ux: { en: 'UX', es: 'UX' }, build: { en: 'Software', es: 'Software' }, bio: { en: 'Bio', es: 'Bio' }, data: { en: 'Data', es: 'Datos' }, sec: { en: 'Security', es: 'Seguridad' }, early: { en: 'Early', es: 'Inicios' } } as Record<Track, L>,
};

export const HELP = {
  keys: { en: '← → pick · Enter open · 1–7 jump · Esc close', es: '← → elegir · Enter abrir · 1–7 saltar · Esc cerrar' },
  labels: { en: 'Labels', es: 'Etiquetas' },
  rooms: { en: 'Rooms', es: 'Cuartos' },
  prev: { en: 'Previous', es: 'Anterior' },
  next: { en: 'Next', es: 'Siguiente' },
  free: { en: 'Free play', es: 'Juego libre' },
  choose: { en: 'Click a character, then press start', es: 'Toca un personaje y presiona start' },
};
