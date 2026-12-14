import { siteConfig } from '../config/site';

export const getFeaturedProjects = () => {
  const base = import.meta.env.BASE_URL;
  return [
    {
      title: 'DESH Digital Hub – Retail ERP & Edge AI Platform',
      description:
        'Built and shipped DESH Digital Hub v2.6, a PWA for client acquisition, retail POS and billing, serving 100+ clients and ~250 invoices/month.',
      image: `${base}projects/desh-digital-hub.webp`,
      imageAlt: 'DESH Digital Hub Retail ERP and Offline POS dashboard preview',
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
    }
  ];
};

export const getCommunityProjects = () => {
  const base = import.meta.env.BASE_URL;
  return [
    {
      title: 'DESH EduHub',
      badge: 'Educational PWA',
      statusLabel: 'Live PWA',
      image: `${base}projects/desh-eduhub.webp`,
      imageAlt: 'DESH EduHub educational resource platform showcase',
      description:
        'Free, ad-free past-paper platform for Sri Lankan students, with 5–6 new students and 10–20 paper downloads per day.',
      tech: ['Supabase', 'Cloudflare R2', 'pdf-lib', 'Vercel'],
      liveDemoUrl: siteConfig.eduhubUrl,
      // TODO: Add direct DESH EduHub GitHub repository URL if public.
      githubUrl: null,
      releaseUrl: null
    },
    {
      title: 'DocNook',
      badge: 'Browser-Based Toolkit',
      statusLabel: 'Live App',
      image: `${base}projects/docnook.webp`,
      imageAlt: 'DocNook free browser-based PDF, print, OCR and QR toolkit',
      description:
        'Browser-based toolkit of 11 PDF, OCR, QR and print tools that runs 100% in the browser, so documents stay private.',
      tech: ['PDF', 'OCR', 'QR', '100% Client-Side'],
      liveDemoUrl: siteConfig.docnookUrl,
      // TODO: Add direct DocNook GitHub repository URL if public.
      githubUrl: null,
      releaseUrl: null
    },
    {
      title: 'DESH Orbit',
      badge: 'Desktop Launcher',
      statusLabel: 'v1.0.0',
      image: `${base}projects/desh-orbit.webp`,
      imageAlt: 'DESH Orbit radial desktop launcher showcase',
      description:
        'Desktop launcher that expands a floating bubble into a quarter-circle of frequently used apps.',
      tech: ['Electron'],
      liveDemoUrl: null,
      githubUrl: siteConfig.orbitGithubUrl,
      releaseUrl: siteConfig.orbitReleaseUrl
    }
  ];
};
