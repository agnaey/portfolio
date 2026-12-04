export interface SocialLink {
  id: 'github' | 'linkedin' | 'facebook' | 'instagram';
  label: string;
  handle: string;
  url: string;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  roleLine: string;
  shortRole: string;
  introduction: string;
  portraitImage: string;
  resumeUrl: string;
  resumeFilename: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
  about: {
    headline: string;
    summary: string;
    interests: string[];
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  contact: {
    headline: string;
    supportingText: string;
  };
}

export const profileConfig: ProfileConfig = {
  name: 'AGNAEY VISWANATH',
  firstName: 'AGNAEY',
  lastName: 'VISWANATH',
  roleLine: 'Python Developer | Web Developer',
  shortRole: 'Python & Full-Stack Web Developer',
  introduction:
    'I build web applications and explore creative solutions through Python and modern web technologies.',
  portraitImage: 'images/me.jpeg',
  resumeUrl: 'images/resume.pdf',
  resumeFilename: 'Agnaey_Viswanath_Resume.pdf',
  email: 'agnaeyviswanath1234@gmail.com',
  phone: '+91 8943819966',
  location: 'Kannur, Kerala, India',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@agnaey',
      url: 'https://github.com/agnaey',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'agnaey-viswanath',
      url: 'https://www.linkedin.com/in/agnaey-viswanath-41a894315',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'agnaeyviswanath.viswanath',
      url: 'https://www.facebook.com/agnaeyviswanath.viswanath',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@agnaey__',
      url: 'https://www.instagram.com/agnaey__',
    },
  ],
  about: {
    headline: 'Engineering structured web systems with Python & modern interfaces.',
    summary:
      'I am a Python and full-stack web developer from Kannur, Kerala, India, with a Bachelor of Computer Applications (BCA) from IHRD Nadapuram and specialized Python Full Stack training at Synnefo Solutions, Kochi. My focus lies in backend architecture with Python, Django, and Flask, relational data modeling with MySQL and SQLite, and clean, responsive frontend interfaces.',
    interests: [
      'Backend Web Architecture (Python, Django, Flask)',
      'Relational Database Design (MySQL, SQLite)',
      'Interactive Frontend Interfaces (React, JavaScript, Bootstrap)',
      'Full-Stack Automation & Real-Time Dashboards',
    ],
    pillars: [
      {
        title: 'Backend Architecture',
        detail:
          'Building structured server-side logic, routing, authentication flows, and data-driven web applications using Python, Django, and Flask.',
      },
      {
        title: 'Database Engineering',
        detail:
          'Designing relational schemas and managing application state reliably with MySQL and SQLite.',
      },
      {
        title: 'Frontend Craft',
        detail:
          'Translating application logic into responsive, accessible user interfaces with HTML, CSS, Bootstrap, JavaScript, and React.',
      },
    ],
  },
  contact: {
    headline: "LET'S BUILD SOMETHING GREAT.",
    supportingText: 'Have an interesting project or opportunity? Let’s connect.',
  },
};
