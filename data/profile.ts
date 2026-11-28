/* Who I am, in one place: contact details, the 30-second summary,
   the "Beyond the Screen" section and the end screen. */
import type { L } from './game';

export const CONTACT = {
  email: 'elpidiomarquez0417@gmail.com',
  linkedin: 'https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/',
  github: 'https://github.com/ElpidioG',
  resume: '/Elpidio-Marquez-Resume.pdf',
  location: { en: 'Miami, FL · recently moved to the US', es: 'Miami, FL · recién mudado a EE. UU.' } as L,
};

export const SUMMARY: { title: L; points: L[] } = {
  title: { en: 'The 30-second version', es: 'La versión de 30 segundos' },
  points: [
    { en: 'New grad (B.S. 2026) with nearly 3 years at Banco Popular Dominicano, shipping web and mobile features for a platform with 1M+ customers, including the user-facing flow of the DR’s first free instant payment rail (100K transactions a month).', es: 'Recién graduado (2026) con casi 3 años en Banco Popular Dominicano, lanzando funcionalidades web y móviles para una plataforma con más de 1M de clientes, incluido el flujo de usuario del primer sistema de pagos instantáneos gratuito de RD (100K transacciones al mes).' },
    { en: 'B.S. in Software Engineering (GPA 3.90). Recently moved to Miami; looking for entry-level roles or internships. Growing into AI health tech and bioinformatics: Master’s in Bioinformatics from February 2027, already writing tested Python for genome analysis.', es: 'Ingeniería de Software (GPA 3.90). Me mudé hace poco a Miami y busco roles junior o pasantías. Creciendo hacia la IA en salud y la bioinformática: Maestría en Bioinformática desde febrero de 2027, y ya escribo Python con pruebas para análisis de genomas.' },
    { en: 'Builds end to end: React, Next.js and TypeScript front ends, C# and Node.js services on SQL Server and REST APIs, plus production ops (90%+ uptime, 100+ incidents resolved). Google Cybersecurity certified.', es: 'Construyo de punta a punta: frontends en React, Next.js y TypeScript, servicios en C# y Node.js sobre SQL Server y APIs REST, y operación en producción (90%+ uptime, más de 100 incidentes resueltos). Certificado en Ciberseguridad de Google.' },
  ],
};

export const BEYOND: { title: L; intro: L; items: { k: L; v: L }[] } = {
  title: { en: 'Beyond the Screen', es: 'Más allá de la pantalla' },
  intro: { en: 'The person behind the four characters.', es: 'La persona detrás de los cuatro personajes.' },
  items: [
    { k: { en: 'Off the clock', es: 'Fuera del trabajo' }, v: { en: 'Soccer: I play, and I watch every match I can (FC Barcelona, always). The gym is how I clear my head. Cooking is how I bring my people together.', es: 'Fútbol: lo juego y veo todos los partidos que puedo (FC Barcelona, siempre). El gym es cómo despejo la mente. Cocinar es cómo junto a mi gente.' } },
    { k: { en: 'Curious about', es: 'Me da curiosidad' }, v: { en: 'How software and AI can help people stay healthy, and what biology looks like when you read it as data. I learn something new every day.', es: 'Cómo el software y la IA pueden ayudar a la gente a estar sana, y cómo se ve la biología cuando la lees como datos. Aprendo algo nuevo cada día.' } },
    { k: { en: 'How I solve problems', es: 'Cómo resuelvo problemas' }, v: { en: 'Talk to the people who have the problem first. Break it into small pieces I can test. Ship something real, then improve it.', es: 'Primero hablo con la gente que tiene el problema. Lo divido en piezas pequeñas que pueda probar. Lanzo algo real, y después lo mejoro.' } },
    { k: { en: 'Where I’m from', es: 'De dónde soy' }, v: { en: 'Dominican, living in Miami. I write and work in English and Spanish, and I also speak Portuguese.', es: 'Dominicano, viviendo en Miami. Escribo y trabajo en inglés y español, y también hablo portugués.' } },
  ],
};

export const END = {
  kicker: { en: 'GAME SAVED', es: 'PARTIDA GUARDADA' },
  title: { en: 'You’ve reached the end of my current build.', es: 'Llegaste al final de mi versión actual.' },
  question: { en: 'What’s next?', es: '¿Qué sigue?' },
  work: { en: 'Let’s work together', es: 'Trabajemos juntos' },
  workSub: { en: 'Send me a message about a role or a project', es: 'Mándame un mensaje sobre un rol o un proyecto' },
  subject: { en: 'Let’s work together', es: 'Trabajemos juntos' },
  resume: { en: 'View my resume', es: 'Ver mi CV' },
  resumeSub: { en: 'PDF · updated 2026', es: 'PDF · actualizado 2026' },
  contact: { en: 'Contact me', es: 'Contáctame' },
  contactSub: { en: 'Email, LinkedIn and GitHub', es: 'Email, LinkedIn y GitHub' },
  copy: { en: 'Copy', es: 'Copiar' },
  copied: { en: 'Copied', es: 'Copiado' },
  where: { en: 'Based in', es: 'Vivo en' },
  save: { en: 'Next level loading: AI health tech and bioinformatics.', es: 'Cargando el próximo nivel: IA en salud y bioinformática.' },
};

export const FORM = {
  title: { en: 'Let’s brainstorm some ideas', es: 'Hablemos de ideas' },
  name: { en: 'Name', es: 'Nombre' },
  message: { en: 'Message', es: 'Mensaje' },
  placeholder: { en: 'Tell me about the role or the idea…', es: 'Cuéntame del rol o de la idea…' },
  send: { en: 'Send message →', es: 'Enviar mensaje →' },
  sending: { en: 'Sending…', es: 'Enviando…' },
  sent: { en: 'Message sent. I’ll get back to you soon!', es: '¡Mensaje enviado! Te respondo pronto.' },
  error: { en: 'Couldn’t send it. Try again, or email me directly:', es: 'No se pudo enviar. Intenta de nuevo, o escríbeme directo:' },
  subject: { en: 'Let’s work together ·', es: 'Trabajemos juntos ·' },
};

export const START = {
  kicker: { en: 'A portfolio in four characters', es: 'Un portafolio en cuatro personajes' },
  sub: { en: 'Software engineer · new grad · nearly 3 years at a bank', es: 'Ingeniero de software · recién graduado · casi 3 años en un banco' },
  sub2: { en: 'New to Miami · open to entry-level roles and internships · growing into AI and computational biology', es: 'Recién llegado a Miami · abierto a roles junior y pasantías · creciendo hacia IA y biología computacional' },
  howto: { en: 'Pick a character to explore one side of my work, or open recruiter mode for the 30-second version.', es: 'Escoge un personaje para explorar una parte de mi trabajo, o abre el modo reclutador para la versión de 30 segundos.' },
  newGame: { en: 'New game', es: 'Nueva partida' },
  cont: { en: 'Continue', es: 'Continuar' },
  label: { en: 'Enter your player name', es: 'Escribe tu nombre de jugador' },
  placeholder: { en: 'YOUR NAME', es: 'TU NOMBRE' },
  hint: { en: 'Letters and numbers, up to 12', es: 'Letras y números, hasta 12' },
  go: { en: 'Start game', es: 'Empezar' },
  guest: { en: 'Play as guest', es: 'Jugar como invitado' },
  recTitle: { en: 'Recruiter mode', es: 'Modo reclutador' },
  recBody: { en: 'No game, no clicks to hunt for. Everything on one page in about 30 seconds:', es: 'Sin juego y sin buscar nada. Todo en una página, en unos 30 segundos:' },
  recList: [
    { en: 'Summary and key numbers', es: 'Resumen y números clave' },
    { en: 'Experience, education and skills', es: 'Experiencia, educación y habilidades' },
    { en: 'Case studies and projects', es: 'Casos de estudio y proyectos' },
    { en: 'Resume and contact', es: 'CV y contacto' },
  ],
  recGo: { en: 'Open recruiter mode', es: 'Abrir modo reclutador' },
  resume: { en: 'Download resume', es: 'Descargar CV' },
  foot: { en: 'Your name stays in this browser. Nothing is sent anywhere.', es: 'Tu nombre se queda en este navegador. No se envía a ningún lado.' },
  guestName: { en: 'GUEST', es: 'INVITADO' },
  cast: { en: 'The four characters', es: 'Los cuatro personajes' },
  pickHint: { en: 'Start with this character', es: 'Empezar con este personaje' },
  featured: { en: 'Featured case studies', es: 'Casos destacados' },
  hi: { en: 'Welcome', es: 'Bienvenido' },
};
