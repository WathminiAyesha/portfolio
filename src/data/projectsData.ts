export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: 'Capstone Project' | 'Ongoing' | 'Group Project';
  badgeStyle: string;
  iconName: string;
  bullets: string[];
  technologies: string[];
  githubUrl?: string;
}

export const projectsList: ProjectItem[] = [
  {
    id: 'vmas',
    title: 'V-MAS',
    subtitle: 'Smart Vehicle Service & Fleet Management System',
    badge: 'Capstone Project',
    badgeStyle: 'bg-maroon-900/80 text-rose-soft border-maroon-700/80',
    iconName: 'Car',
    bullets: [
      'Contributed to the development of a web-based vehicle service and fleet management system, collaborating with a multidisciplinary team throughout the project lifecycle.',
      'Responsible for reporting and analytics, fuel analysis, service management logic, documentation, and coordination of project tasks.',
    ],
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'Git', 'AWS'],
    githubUrl: 'https://github.com/WathminiAyesha/portfolio',
  },
  {
    id: 'medibook',
    title: 'MediBook',
    subtitle: 'Doctor Appointment & Healthcare Booking System',
    badge: 'Ongoing',
    badgeStyle: 'bg-emerald-950/70 text-emerald-200 border-emerald-800/60',
    iconName: 'CalendarCheck',
    bullets: [
      'Developing a web-based medical appointment booking platform for doctors and patients.',
      'Implementing appointment scheduling, doctor availability slots, and patient booking management.',
      'Designing secure user authentication, role management, and RESTful API endpoints.',
      'Conducting functional testing and API validation to ensure reliable healthcare workflows.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/WathminiAyesha',
  },
];
