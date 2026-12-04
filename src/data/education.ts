export type TimelineKind = 'education' | 'experience';

export interface EducationItem {
  id: string;
  kind: TimelineKind;
  period: string;
  program: string;
  institution: string;
  focus: string;
}

export const educationData: EducationItem[] = [
  {
    id: 'talal-group',
    kind: 'experience',
    period: '2026–Present',
    program: 'Python Full-Stack Developer',
    institution: 'Talal Group of Companies',
    focus:
      'Building internal full-stack web applications, retail sales & MIS analytics dashboards, SQL Server integrations, and automated reporting tools using Python and Django.',
  },
  {
    id: 'freelance',
    kind: 'experience',
    period: '2025–2026',
    program: 'Python Full-Stack Developer (Freelance)',
    institution: 'Independent / Freelance',
    focus:
      'Designed and delivered custom full-stack web applications, RESTful backends, relational database schemas, and responsive frontend interfaces for clients.',
  },
  {
    id: 'synnefo',
    kind: 'education',
    period: '2024–2025',
    program: 'Python Full Stack Development',
    institution: 'Synnefo Solutions, Kochi',
    focus:
      'Hands-on full-stack web engineering with Python, Django, Flask, React, relational databases, and version control.',
  },
  {
    id: 'ihrd',
    kind: 'education',
    period: '2021–2024',
    program: 'Bachelor of Computer Applications (BCA)',
    institution: 'IHRD Nadapuram',
    focus:
      'Undergraduate foundation in computer science, programming paradigms, database management systems, and software engineering.',
  },
  {
    id: 'prmkhss',
    kind: 'education',
    period: '2019–2021',
    program: 'Computer Science',
    institution: 'PRMKHSS, Kolavalloor',
    focus:
      'Higher secondary specialization in Computer Science, logic building, and foundational programming concepts.',
  },
];
