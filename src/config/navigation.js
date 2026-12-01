export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
];

export const sectionToNavMap = {
  about: '#about',
  skills: '#skills',
  experience: '#experience',
  projects: '#projects',
  achievements: '#achievements',
  'social-impact': '#achievements',
  education: '#education',
  contact: '#contact'
};

export const trackedSectionIds = Object.keys(sectionToNavMap);
