const github = 'https://github.com/snezhanadosinova'

export const profile = {
  name: 'Snezhana Dosinova',
  email: 'sdosinova@gmail.com',
  github,
  linkedin: 'https://www.linkedin.com/in/snezhana-dosinova',
  cv: import.meta.env.BASE_URL + 'EN-CV-Snezhana-Dosinova.pdf',
}

export type Project = {
  id: 'collab' | 'movies' | 'system' | 'shapes' | 'scarecrow' | 'weather'
  title: string
  category: string
  description: string
  details: string
  stack: string[]
  repository?: string
  status?: 'In development'
  demo?: string
  screenshot?: { file: string; alt: string; width: number; height: number }
}

export const projects: Project[] = [
  {
    id: 'movies',
    title: 'Movies Collection App',
    category: 'API-driven application',
    description: 'A responsive app for discovering movies and TV series, exploring cast information, and saving favorites.',
    details: 'TanStack Query fetches TMDB results for search, filters, and infinite scrolling. Firebase handles authentication, and Firestore stores favorites.',
    stack: ['React', 'TanStack Query', 'Firebase', 'TMDB API', 'Tailwind CSS'],
    repository: github + '/movies-collection-app',
    screenshot: {
      file: 'movies-collection.webp',
      alt: 'Movies Collection App home page with an Iron Man carousel, genre labels, and a Popular Movies row.',
      width: 1440,
      height: 718,
    },
  },
  {
    id: 'system',
    title: 'React Design System',
    category: 'Component architecture',
    description: 'A library of typed React components with design tokens, light and dark themes, and Storybook documentation.',
    details: 'CSS Modules and design tokens support component variants and light and dark themes. Storybook documents components such as buttons, form controls, and dialogs in isolation.',
    stack: ['React', 'TypeScript', 'CSS Modules', 'Storybook', 'Docker'],
    repository: github + '/react-design-system',
    screenshot: {
      file: 'react-design-system.webp',
      alt: 'React Design System catalog showing heading and body text styles, button sizes, and status variants.',
      width: 1212,
      height: 874,
    },
  },
  {
    id: 'collab',
    title: 'Collab Time Analyzer',
    category: 'Data visualization',
    description: 'A dashboard that turns CSV project records into employee collaboration rankings and interactive charts.',
    details: 'The dashboard parses CSV records and calculates overlapping workdays for employee pairs. Recharts shows the project breakdown for the selected pair alongside a table of overlapping days.',
    stack: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'Docker'],
    repository: github + '/collab-time-analyzer',
    screenshot: {
      file: 'collab-time-analyzer.webp',
      alt: 'Collab Time Analyzer dashboard with a loaded CSV, ranked employee pairs, a bar chart, and a table of overlapping project days.',
      width: 1075,
      height: 1070,
    },
  },
  {
    id: 'weather',
    title: 'Weather App',
    category: 'Weather dashboard',
    description: 'A weather dashboard with city search, local weather via browser geolocation, and a five-day forecast.',
    details: 'City search and browser geolocation request current conditions and a five-day forecast from OpenWeatherMap. The interface supports Celsius and Fahrenheit and displays loading and error states.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'OpenWeatherMap API', 'Docker'],
    repository: github + '/weather-app-2026',
    screenshot: {
      file: 'weather-app.webp',
      alt: 'Weather App showing city search and temperature controls above current conditions and a five-day forecast for New York.',
      width: 850,
      height: 693,
    },
  },
  {
    id: 'shapes',
    title: 'Shape Randomizer',
    category: 'Interactive graphics',
    description: 'An interactive PixiJS playground with falling geometric shapes, adjustable gravity, and live statistics.',
    details: 'A PixiJS animation loop moves shapes under adjustable gravity. Pointer controls add or remove shapes, and live counters show their count and total area.',
    stack: ['TypeScript', 'PixiJS', 'Vite', 'Docker'],
    repository: github + '/shape-randomizer',
    demo: 'https://shape-randomizer.vercel.app/',
    screenshot: {
      file: 'shape-randomizer.webp',
      alt: 'Shape Randomizer with colorful falling shapes, live statistics, and controls for gravity and generation rate.',
      width: 1440,
      height: 712,
    },
  },
  {
    id: 'scarecrow',
    title: 'Night of the Scarecrow',
    category: 'Turn-based browser game',
    status: 'In development',
    demo: 'https://night-of-the-scarecrow.vercel.app/',
    description: 'A single-player, turn-based horror game where you search for supplies, rescue survivors, and confront the Scarecrow. Playable in English and Bulgarian.',
    details: 'A TypeScript game engine manages turns, inventory, and enemy pathfinding. PixiJS renders the board, and keyboard-accessible HTML controls handle player actions.',
    stack: ['Next.js', 'React', 'TypeScript', 'PixiJS', 'Tailwind CSS', 'Docker', 'Vitest', 'Playwright'],
    screenshot: {
      file: 'night-of-the-scarecrow.webp',
      alt: 'Illustrated nine-room game map with the player, survivors, and the scarecrow, surrounded by turn controls and status indicators.',
      width: 1087,
      height: 944,
    },
  },
]

export const experience = [
  {
    company: 'BPO Software Solutions',
    technologies: ['JavaScript', 'Tailwind CSS', 'Bootstrap', 'REST APIs', 'WordPress', 'PHP', 'jQuery'],
    role: 'Frontend Developer',
    period: 'Jan 2020 – Mar 2026',
    highlights: [
      'Built and maintained responsive ERP/CRM interfaces, including dashboards, data tables, forms, reports, and user management screens.',
      'Built interactive components in JavaScript and integrated REST APIs and backend data into business workflows.',
      'Maintained custom WordPress functionality and collaborated with designers and backend developers on features, fixes, and UI improvements.',
    ],
  },
  {
    company: '411 Marketing',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind CSS'],
    role: 'Frontend Developer',
    period: 'Sep 2019 – Jan 2020',
    highlights: [
      'Translated UI designs into responsive interfaces with HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS.',
      'Built interactive components for internal dashboards and tools, with attention to usability and cross-browser compatibility.',
    ],
  },
]

export const skills = [
  { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Chart.js', 'Recharts', 'jQuery'] },
  { label: 'React projects', items: ['React', 'TypeScript', 'React Router', 'TanStack Query', 'Storybook'] },
  { label: 'CMS and templating', items: ['WordPress', 'PHP', 'Blade', 'Twig'] },
  { label: 'Tools and integrations', items: ['Git', 'REST APIs', 'Docker', 'Figma'] },
]
