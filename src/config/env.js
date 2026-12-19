/**
 * Centralized environment variable access with safe non-secret defaults.
 * Sensitive or per-environment values (such as VITE_CLARITY_ID) are read
 * directly from `.env` or CI environment variables without hardcoding keys.
 */
export const env = {
  clarityId: import.meta.env.VITE_CLARITY_ID || '',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://deshan-h.github.io/portfolio/',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'deshanhettiarachchi98@gmail.com',
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || '+94719989000',
  contactPhoneDisplay: import.meta.env.VITE_CONTACT_PHONE_DISPLAY || '+94 (71) 998 9000',
  location: import.meta.env.VITE_LOCATION || 'Kurunegala, Sri Lanka',
  githubUrl: import.meta.env.VITE_GITHUB_URL || 'https://github.com/deshan-h',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/deshan-hettiarachchi',
  whatsappUrl: import.meta.env.VITE_WHATSAPP_URL || 'https://desh.s.gy/whatsapp',
  youtubeUrl: import.meta.env.VITE_YOUTUBE_URL || 'https://desh.s.gy/youtube',
  tiktokUrl: import.meta.env.VITE_TIKTOK_URL || 'https://desh.s.gy/tiktok',
  eduhubUrl: import.meta.env.VITE_EDUHUB_URL || 'https://desh.s.gy/edu-hub',
  digitalHubUrl: import.meta.env.VITE_DIGITAL_HUB_URL || 'https://desh.s.gy/desh-digital-hub',
  docnookUrl: import.meta.env.VITE_DOCNOOK_URL || 'https://desh.s.gy/docnook',
  orbitGithubUrl: import.meta.env.VITE_ORBIT_GITHUB_URL || 'https://github.com/deshan-h/desh-orbit',
  orbitReleaseUrl: import.meta.env.VITE_ORBIT_RELEASE_URL || 'https://github.com/deshan-h/desh-orbit/releases/tag/v2.0.0',
  curfoxDemoUrl: import.meta.env.VITE_CURFOX_DEMO_URL || 'https://demo.office.curfox.com/'
};
