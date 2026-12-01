export const engineeringRoles = [
  {
    id: 'desh-freelance',
    title: 'Freelance Full-Stack Engineer',
    company: 'DESH Digital Hub',
    period: 'Mar 2025 – Present',
    durationNote: 'part-time until Aug 2026',
    employmentType: 'Freelance',
    theme: 'purple',
    bullets: [
      'Built and shipped DESH Digital Hub v2.6, a PWA for client acquisition, retail POS and billing, serving 100+ clients and ~250 invoices/month.',
      'Achieved sub-second edge response times at ~99.9% uptime with serverless workflows on Cloudflare Workers, R2 and Supabase Realtime.',
      'Delivered custom web systems, portfolio sites and web pages for B2B clients, including a local retail shop.'
    ],
    tech: ['React', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare R2', 'Supabase', 'PWA']
  },
  {
    id: 'parallax-ase',
    title: 'Associate Software Engineer',
    company: 'Parallax Technologies',
    companyNote: '(Curfox platform, ~10 engineers)',
    period: 'Feb 2023 – Aug 2026',
    durationNote: '3.5+ years',
    employmentType: 'Full-Time',
    theme: 'cyan',
    awardCallout: 'Awarded Star Performer (Dec 2024) by the CEO and COO',
    bullets: [
      'Cut load time for all orders on a 50M+ row MySQL database with 6-7 tenants from 15s to 4s (73% faster) using table partitioning, composite indexes, raw-SQL refactors and Redis-queued async jobs.',
      'Shipped real-time parcel tracking and automated rider dispatch for 2,000+ merchants and 20,000+ deliveries, cutting support queries by 40% and reducing database hits, using WebSockets with Laravel and Vue.js.',
      'Reduced release downtime to near zero by owning Jenkins CI/CD pipelines across Linux staging and production environments, managed via Termius.',
      'Cut bug-resolution time by 40% and fixed heavy, slow queries before they caused incidents, using Huawei Cloud, Sentry and Microsoft Clarity monitoring.',
      'Mentored 20-30 interns and junior engineers on Laravel backend development.'
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Redis', 'WebSockets', 'Jenkins', 'Linux', 'Sentry']
  }
];

export const earlyCareerRoles = [
  {
    title: 'Associate Image Processor',
    period: 'Jan 2019 – Aug 2019',
    company: 'Orel IT (Pvt) Ltd.',
    summary:
      'Developed foundational professional skills, maintaining high accuracy standards and working effectively within a structured team environment to meet production targets.'
  },
  {
    title: 'Recovery Coordinator',
    period: 'Feb 2017 – Aug 2018',
    company: 'Sensus BPO Services (Pte) Ltd.',
    summary:
      'Gained experience in professional communication, debt negotiation, and time management while handling customer follow-ups and resolving payment disputes under pressure.'
  }
];

export const getCarouselImages = () => {
  const base = import.meta.env.BASE_URL;
  return [
    { src: `${base}exp1.webp`, alt: 'Curfox engineering team milestone 1' },
    { src: `${base}exp2.webp`, alt: 'Parallax Technologies team event 2' },
    { src: `${base}exp3.webp`, alt: 'Engineering collaboration milestone 3' },
    { src: `${base}exp4.webp`, alt: 'Parallax Technologies milestone 4' },
    { src: `${base}award.webp`, alt: 'Star Performer Award celebration at Parallax Technologies' }
  ];
};
