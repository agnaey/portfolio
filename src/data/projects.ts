export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  implementedFeatures: string[];
  incompleteOrPlanned?: string[];
  technologies: string[];
  image: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  liveStatusNote: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'torrent-zone',
    index: '01',
    title: 'TorrentZone',
    subtitle: 'PC Game Repack & Torrent Download Platform',
    description:
      'A PC game repack and torrent discovery platform built to organize compressed game releases with original-vs-repack file sizes, genre filtering, search, and direct magnet/torrent download links.',
    implementedFeatures: [
      'Game repack catalog with original vs. compressed size comparison',
      'Genre, tag, and release-date filtering with instant search',
      'Dedicated release pages with system requirements and magnet/torrent mirrors',
    ],
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap', 'SQLite'],
    image: 'images/torrent-zone.png',
    githubUrl: null,
    liveUrl: null,
    liveStatusNote: 'Personal full-stack web project',
  },
  {
    id: 'flipkart-clone',
    index: '02',
    title: 'Flipkart E-Commerce Clone',
    subtitle: 'Full-Stack Django Commerce Platform',
    description:
      'A Django-based e-commerce web application modeled after Flipkart’s core storefront and shopping workflow, combining server-rendered templates with relational product and user models.',
    implementedFeatures: [
      'Product catalog browsing and category filtering',
      'Product search across catalog items',
      'User registration and login authentication',
      'Shopping cart management',
    ],
    incompleteOrPlanned: [
      'Order tracking & payment integration (planned in project scope; not connected to a live production payment gateway)',
      'No public live deployment — source code and setup available on GitHub',
    ],
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'SQLite'],
    image: 'images/project1.png',
    githubUrl: 'https://github.com/agnaey/flipkart_django',
    liveUrl: null,
    liveStatusNote: 'Repository only (local Django app — no live demo URL)',
  },
  {
    id: 'bookmyshow-clone',
    index: '03',
    title: 'BookMyShow Clone',
    subtitle: 'Responsive Event & Cinema Discovery UI',
    description:
      'A responsive front-end recreation of the BookMyShow entertainment booking interface, structured for browsing movies, concerts, and live events across desktop and mobile viewports.',
    implementedFeatures: [
      'Event and movie showcase layout',
      'Responsive grid and navigation bar',
      'Clean visual hierarchy for ticket discovery',
    ],
    technologies: ['HTML', 'CSS', 'Bootstrap'],
    image: 'images/project2.png',
    githubUrl: 'https://github.com/agnaey/bookmyshow',
    liveUrl: 'https://agnaey.github.io/bookmyshow/intex.html',
    liveStatusNote: 'Live on GitHub Pages',
  },
  {
    id: 'puma-clone',
    index: '04',
    title: 'Puma Clone',
    subtitle: 'Athletic Brand Storefront Interface',
    description:
      'A front-end storefront replication of Puma’s official homepage, built with semantic HTML, custom CSS, and Bootstrap to deliver promotional banners, product showcases, and adaptive navigation.',
    implementedFeatures: [
      'Promotional hero banners and brand layout',
      'Product showcase sections',
      'Mobile-friendly Bootstrap navigation and grid',
    ],
    technologies: ['HTML', 'CSS', 'Bootstrap'],
    image: 'images/project3.png',
    githubUrl: 'https://github.com/agnaey/puma',
    liveUrl: 'https://agnaey.github.io/puma/home.html',
    liveStatusNote: 'Live on GitHub Pages',
  },
  {
    id: 'excel-live-monitor',
    index: '05',
    title: 'Live Excel Monitor & Dashboard',
    subtitle: 'Real-Time WebSocket Spreadsheet Analytics',
    description:
      'A real-time spreadsheet monitoring and visualization system powered by Django Channels, WebSockets, and openpyxl that watches Excel workbooks for changes and updates live browser dashboards automatically.',
    implementedFeatures: [
      'Automated file-watcher service detecting live Excel edits',
      'WebSocket push updates via Django Channels',
      'Interactive sheet viewer and analytical summary dashboard',
    ],
    technologies: ['Python', 'Django', 'Django Channels', 'openpyxl', 'SQLite', 'JavaScript'],
    image: 'images/excel-monitor.png',
    githubUrl: null,
    liveUrl: null,
    liveStatusNote: 'Internal automation & live analytics tool',
  },
  {
    id: 'digital-universe-3d',
    index: '06',
    title: 'Digital Universe 3D Portfolio',
    subtitle: 'Interactive Three.js & React Three Fiber Experience',
    description:
      'An interactive 3D developer portfolio built with React, TypeScript, Three.js, React Three Fiber, and GSAP — featuring a scroll-responsive cosmic environment, 3D skills ecosystem, 3D timeline, and architectural project gallery.',
    implementedFeatures: [
      'Five interactive WebGL scenes with smooth camera transitions',
      'Centralized TypeScript data layer for profile, skills, timeline, and projects',
      'WebGL error boundaries, reduced-motion support, and mobile optimization',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP', 'Tailwind CSS'],
    image: 'images/project4.jpg',
    githubUrl: null,
    liveUrl: null,
    liveStatusNote: 'Previous 3D web portfolio',
  },
];
