import { siteConfig } from '../config/site';

export const featuredProjects = [
  {
    title: 'DESH Digital Hub – Retail ERP & Edge AI Platform',
    description:
      'Built and shipped DESH Digital Hub v2.6, a PWA for client acquisition, retail POS and billing, serving 100+ clients and ~250 invoices/month.',
    contributions: [
      {
        label: 'Edge Storage & Compression',
        metric: '70%+ smaller uploads',
        text: 'Cut media upload size by 70%+ with a client-side WebP compression engine feeding Cloudflare R2 zero-egress storage.'
      },
      {
        label: 'Offline POS & Real-Time Sync',
        metric: '~25 transactions/day',
        text: 'Built an offline-capable POS supporting sub-second barcode search, multi-tender payments and real-time sync, handling ~25 transactions/day, with a custom PDF and thermal-receipt invoice engine and WhatsApp delivery replacing handwritten bills.'
      },
      {
        label: 'Workers AI Integration',
        metric: '~95% faster content workflow',
        text: 'Integrated Cloudflare Workers AI (Llama 3.1 8B, FLUX.1 Schnell) to generate multilingual marketing copy and images, cutting social post creation from ~1 hour to 2–3 minutes (~95% faster).'
      }
    ],
    tech: ['React 19', 'Tailwind', 'Supabase', 'Cloudflare Workers', 'Workers AI', 'Cloudflare R2', 'Vite PWA', 'GitHub Actions'],
    liveDemoUrl: siteConfig.digitalHubUrl,
    githubUrl: null,
    badge: 'Featured PWA',
    spotlight: true
  },
  {
    title: 'DESH EduHub – Educational Resource Platform',
    description:
      'Ad-free educational web platform providing 1-click access to past papers and study materials for Sri Lankan students.',
    contributions: [
      {
        label: 'PWA & PDF Pipeline',
        metric: '10–20 downloads/day',
        text: 'Built an ad-free past-paper platform serving 5–6 new students and 10–20 paper downloads per day as an installable PWA, using a pdf-lib pipeline that appends branded pages to PDFs and uploads them to R2.'
      },
      {
        label: 'Cloud Delivery',
        metric: 'Zero-egress R2 storage',
        text: 'Delivered fast, reliable downloads and instant past paper previews powered by Supabase and Cloudflare R2.'
      }
    ],
    tech: ['Supabase', 'Cloudflare R2', 'pdf-lib', 'Vercel'],
    liveDemoUrl: siteConfig.eduhubUrl,
    githubUrl: null,
    badge: 'Featured Platform',
    spotlight: false
  },
  {
    title: 'Curfox Courier Management System',
    description:
      'Multi-tenant logistics platform engineered to support delivery dispatch operations and real-time tracking.',
    contributions: [
      {
        label: 'Database Optimization',
        metric: '73% faster (15s to 4s)',
        text: 'Cut load time for all orders on a 50M+ row MySQL database with 6-7 tenants from 15s to 4s (73% faster) using table partitioning, composite indexes, raw-SQL refactors and Redis-queued async jobs.'
      },
      {
        label: 'Real-Time Tracking & Dispatch',
        metric: '20,000+ deliveries',
        text: 'Shipped real-time parcel tracking and automated rider dispatch for 2,000+ merchants and 20,000+ deliveries, cutting support queries by 40% (Laravel, Vue.js, WebSockets).'
      },
      {
        label: 'CI/CD & Monitoring',
        metric: '40% faster resolution',
        text: 'Owned Jenkins CI/CD pipelines across Linux staging and production environments, cutting bug-resolution time by 40% using Huawei Cloud, Sentry, and Microsoft Clarity.'
      }
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'Redis', 'Jenkins', 'WebSockets'],
    liveDemoUrl: siteConfig.curfoxDemoUrl,
    githubUrl: null,
    badge: 'Logistics Platform',
    spotlight: false
  }
];

export const archiveProjects = [
  {
    title: 'School Management System',
    description: 'A comprehensive administration system engineered to streamline academic operations.',
    highlight: 'Designed full modules for student enrollment, course scheduling architecture, and real-time attendance logging.',
    tech: ['Laravel', 'Vue.js', 'MySQL'],
    badge: 'Self-Learning Project'
  },
  {
    title: 'Inventory & Online Ordering System',
    description: 'A full-scale e-commerce web application tailored for a custom computer shop business model.',
    highlight: 'Handled entire end-to-end full-stack development, database relational schema design, and user interface styling.',
    tech: ['Native PHP', 'MySQL', 'Bootstrap'],
    badge: 'Undergraduate Project'
  },
  {
    title: 'Store Management System – Kadahapola Ayurvedic',
    description: 'A specialized store management system designed for a commercial Ayurvedic business.',
    highlight: 'Architected backend logic, designed relational database schemas, and implemented core inventory tracking workflows.',
    tech: ['Native PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    badge: 'Undergraduate Group Project'
  }
];
