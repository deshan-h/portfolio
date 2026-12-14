import { env } from './env';

export const siteConfig = {
  name: 'Deshan Hettiarachchi',
  brandShort: 'DESH',
  role: 'Full-Stack Software Engineer',
  siteUrl: env.siteUrl,
  email: env.contactEmail,
  phoneHref: `tel:${env.contactPhone}`,
  phoneDisplay: env.contactPhoneDisplay,
  location: env.location,
  cvFileName: 'Deshan_Hettiarachchi_CV.pdf',
  githubUrl: env.githubUrl,
  linkedinUrl: env.linkedinUrl,
  whatsappUrl: env.whatsappUrl,
  youtubeUrl: env.youtubeUrl,
  tiktokUrl: env.tiktokUrl,
  eduhubUrl: env.eduhubUrl,
  digitalHubUrl: env.digitalHubUrl,
  docnookUrl: env.docnookUrl,
  orbitGithubUrl: env.orbitGithubUrl,
  orbitReleaseUrl: env.orbitReleaseUrl,
  curfoxDemoUrl: env.curfoxDemoUrl
};

export const getCvUrl = () => `${import.meta.env.BASE_URL}${siteConfig.cvFileName}`;
