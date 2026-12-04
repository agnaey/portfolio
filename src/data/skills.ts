export type SkillCategory =
  | 'Backend'
  | 'Frontend'
  | 'Database'
  | 'Development Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  shortDescription: string;
  purpose: string;
  officialUrl: string;
  accent: string;
}

export const skillCategories: SkillCategory[] = [
  'Backend',
  'Frontend',
  'Database',
  'Development Tools',
];

export const skillsData: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    icon: 'images/python.webp',
    shortDescription: 'Core language for backend logic and scripting.',
    purpose:
      'Drives server-side application architecture, clean business logic, automation scripts, and data workflows.',
    officialUrl: 'https://www.python.org/',
    accent: '#38bdf8',
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Backend',
    icon: 'images/dj.png',
    shortDescription: 'Batteries-included Python web framework.',
    purpose:
      'Structures full-stack web applications with ORM models, authentication, routing, and template rendering.',
    officialUrl: 'https://www.djangoproject.com/',
    accent: '#22c55e',
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Backend',
    icon: 'images/flask.jpg',
    shortDescription: 'Lightweight, modular Python web microframework.',
    purpose:
      'Creates focused web services, REST endpoints, and custom server-side applications with minimal overhead.',
    officialUrl: 'https://flask.palletsprojects.com/en/stable/',
    accent: '#94a3b8',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    icon: 'images/html.png',
    shortDescription: 'Semantic document architecture for the web.',
    purpose:
      'Defines accessible page structure, clean document hierarchy, and meaningful markup for web applications.',
    officialUrl: 'https://html.com/',
    accent: '#f97316',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    icon: 'images/css.png',
    shortDescription: 'Visual styling, layout systems, and responsive design.',
    purpose:
      'Crafts responsive grids, typography, transitions, and cohesive visual systems across screen sizes.',
    officialUrl: 'https://www.w3.org/Style/CSS/Overview.en.html',
    accent: '#3b82f6',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'Frontend',
    icon: 'images/bootstrap.jpeg',
    shortDescription: 'Responsive component and grid framework.',
    purpose:
      'Accelerates mobile-first UI prototyping with consistent layout grids, navigation bars, and interface primitives.',
    officialUrl: 'https://getbootstrap.com/',
    accent: '#a855f7',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    icon: 'images/js.webp',
    shortDescription: 'Dynamic client-side logic and interactivity.',
    purpose:
      'Powers interactive DOM behavior, asynchronous requests, form validation, and rich browser experiences.',
    officialUrl: 'https://www.javascript.com/',
    accent: '#eab308',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    icon: 'images/react.webp',
    shortDescription: 'Component-driven UI library for modern web apps.',
    purpose:
      'Builds modular, state-driven user interfaces with reusable components and predictable rendering.',
    officialUrl: 'https://react.dev/',
    accent: '#06b6d4',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    icon: 'images/mysql.png',
    shortDescription: 'Relational database management system.',
    purpose:
      'Stores structured application data with relational integrity, indexed queries, and transactional reliability.',
    officialUrl: 'https://www.mysql.com/',
    accent: '#0ea5e9',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'Database',
    icon: 'images/sqlite-svgrepo-com.svg',
    shortDescription: 'Embedded, zero-configuration SQL database.',
    purpose:
      'Provides fast, self-contained relational storage ideal for Django development, prototypes, and local data.',
    officialUrl: 'https://www.sqlite.org/index.html',
    accent: '#60a5fa',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Development Tools',
    icon: 'images/icons8-git-96(1).png',
    shortDescription: 'Distributed version control system.',
    purpose:
      'Tracks code history, manages feature branches, and keeps development iterations organized and reversible.',
    officialUrl: 'https://git-scm.com/',
    accent: '#f43f5e',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Development Tools',
    icon: 'images/icons8-github-128.png',
    shortDescription: 'Code hosting, collaboration, and static deployment.',
    purpose:
      'Hosts repositories, documents project architecture, and publishes static web experiences via GitHub Pages.',
    officialUrl: 'https://www.github.com/',
    accent: '#cbd5e1',
  },
];
