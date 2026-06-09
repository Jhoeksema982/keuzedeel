// Leerdoel 3 — tags drijven het filter-systeem in Work.jsx

export const PROJECTS = [
  {
    id: 1,
    num: '01',
    title: 'Dit portfolio',
    tags: ['React', 'Tailwind', 'TypeScript'],
    desc: 'Mijn persoonlijke portfolio met custom Tailwind plugins, eigen keyframe-animaties en scroll-triggered motion — gebouwd zonder externe animatie-libraries.',
    year: '2026',
    accentColor: '#F07040',
  },
  {
    id: 2,
    num: '02',
    title: 'Keuzedeel webapp',
    tags: ['React', 'JavaScript', 'Tailwind'],
    desc: 'Interactieve webapplicatie voor mijn keuzedeel, met component-gedreven architectuur in React en een consistent design system in Tailwind CSS.',
    year: '2026',
    accentColor: '#60A8F0',
  },
  {
    id: 3,
    num: '03',
    title: 'PHP backend API',
    tags: ['PHP', 'JavaScript', 'CSS'],
    desc: 'RESTful API en admin-panel in PHP, gekoppeld aan een JavaScript frontend. Authenticatie, CRUD-operaties en schone scheiding tussen logica en presentatie.',
    year: '2025',
    accentColor: '#A078D0',
  },
  {
    id: 4,
    num: '04',
    title: 'UI component library',
    tags: ['React', 'TypeScript', 'CSS'],
    desc: 'Herbruikbare React-componenten met TypeScript types en pure CSS-transitions. Focus op toegankelijkheid, consistentie en onderhoudbare styling.',
    year: '2025',
    accentColor: '#48B080',
  },
]

export const FILTER_TAGS = ['All', 'React', 'Tailwind', 'TypeScript', 'JavaScript', 'PHP']

export const SKILLS = [
  { name: 'React',        level: 92, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'CSS' },
  { name: 'CSS',          level: 88, category: 'CSS' },
  { name: 'JavaScript',   level: 90, category: 'Frontend' },
  { name: 'TypeScript',   level: 85, category: 'Frontend' },
  { name: 'PHP',          level: 82, category: 'Backend' },
]

export const STATS = [
  { value: '6',  label: 'Core skills' },
  { value: '4+', label: 'Projecten' },
  { value: '0',  label: 'Externe anim. libs' },
]

export const LEARGOALS = [
  {
    num: 'L1',
    title: 'Plugin Architecture',
    body: 'tailwind.config.cjs met twee plugins: fluid grid systeem en design-token utility generator. Nul code-duplicatie tussen themes.',
  },
  {
    num: 'L2',
    title: 'Custom Keyframes',
    body: '7 animaties (fadeInScale, shimmer, wiggle, floatY, revealLine, pulseDot, slideInLeft) centraal in de config — geen inline @keyframes.',
  },
  {
    num: 'L3',
    title: 'State Modifiers',
    body: 'Parent-hover en filter states sturen interacties. Geen React useState voor puur visuele veranderingen.',
  },
]
