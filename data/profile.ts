/* Who I am, in one place: contact details, the 30-second summary,
   the "Beyond the Screen" section and the end screen. */
import type { L } from './game';

export const CONTACT = {
  email: 'elpidiomarquez0417@gmail.com',
  linkedin: 'https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/',
  github: 'https://github.com/ElpidioG',
  resume: '/Elpidio-Marquez-Resume.pdf',
  location: { en: 'Florida, USA · open to roles in the US', es: 'Florida, EE. UU. · abierto a roles en EE. UU.' } as L,
};

export const SUMMARY: { title: L; points: L[] } = {
  title: { en: 'The 30-second version', es: 'La versión de 30 segundos' },
  points: [
    { en: 'Software engineer, B.S. from UNAPEC, with 3+ years building user-facing software for digital banking products used by 1M+ customers.', es: 'Ingeniero de software, graduado de UNAPEC, con 3+ años construyendo software para productos de banca digital que usan más de 1M de clientes.' },
    { en: 'Moving into AI health tech and bioinformatics. Master’s in Bioinformatics at UNIR starting soon; already writing tested Python for genome analysis.', es: 'Rumbo a la IA en salud y la bioinformática. Maestría en Bioinformática en UNIR por empezar; ya escribo Python con pruebas para análisis de genomas.' },
    { en: 'Builds end to end: research and UX, React and Next.js front ends, ASP.NET Core and Node APIs, SQL databases, CI/CD to Azure and Vercel.', es: 'Construyo de punta a punta: investigación y UX, frontends en React y Next.js, APIs en ASP.NET Core y Node, bases de datos SQL, CI/CD a Azure y Vercel.' },
  ],
};

export const BEYOND: { title: L; intro: L; items: { k: L; v: L }[] } = {
  title: { en: 'Beyond the Screen', es: 'Más allá de la pantalla' },
  intro: { en: 'The person behind the four characters.', es: 'La persona detrás de los cuatro personajes.' },
  items: [
    { k: { en: 'Off the clock', es: 'Fuera del trabajo' }, v: { en: 'Soccer: I play, and I watch every match I can (FC Barcelona, always). The gym is how I clear my head. Cooking is how I bring my people together.', es: 'Fútbol: lo juego y veo todos los partidos que puedo (FC Barcelona, siempre). El gym es cómo despejo la mente. Cocinar es cómo junto a mi gente.' } },
    { k: { en: 'Curious about', es: 'Me da curiosidad' }, v: { en: 'How software and AI can help people stay healthy, and what biology looks like when you read it as data. I learn something new every day.', es: 'Cómo el software y la IA pueden ayudar a la gente a estar sana, y cómo se ve la biología cuando la lees como datos. Aprendo algo nuevo cada día.' } },
    { k: { en: 'How I solve problems', es: 'Cómo resuelvo problemas' }, v: { en: 'Talk to the people who have the problem first. Break it into small pieces I can test. Ship something real, then improve it.', es: 'Primero hablo con la gente que tiene el problema. Lo divido en piezas pequeñas que pueda probar. Lanzo algo real, y después lo mejoro.' } },
    { k: { en: 'Where I’m from', es: 'De dónde soy' }, v: { en: 'Dominican, living in Florida. Bilingual, and I write and work in English and Spanish.', es: 'Dominicano, viviendo en Florida. Bilingüe: escribo y trabajo en inglés y español.' } },
  ],
};

export const END = {
  kicker: { en: 'GAME SAVED', es: 'PARTIDA GUARDADA' },
  title: { en: 'You’ve reached the end of my current build.', es: 'Llegaste al final de mi versión actual.' },
  question: { en: 'What’s next?', es: '¿Qué sigue?' },
  work: { en: 'Let’s work together', es: 'Trabajemos juntos' },
  workSub: { en: 'Email me about a role or a project', es: 'Escríbeme sobre un rol o un proyecto' },
  subject: { en: 'Let’s work together', es: 'Trabajemos juntos' },
  resume: { en: 'View my resume', es: 'Ver mi CV' },
  resumeSub: { en: 'One page, PDF', es: 'Una página, PDF' },
  contact: { en: 'Contact me', es: 'Contáctame' },
  contactSub: { en: 'Email, LinkedIn and GitHub', es: 'Email, LinkedIn y GitHub' },
  copy: { en: 'Copy', es: 'Copiar' },
  copied: { en: 'Copied', es: 'Copiado' },
  where: { en: 'Based in', es: 'Vivo en' },
  save: { en: 'Next level loading: AI health tech and bioinformatics.', es: 'Cargando el próximo nivel: IA en salud y bioinformática.' },
};
