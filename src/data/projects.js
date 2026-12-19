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
      badge: 'Free Platform',
      statusLabel: 'Live PWA',
      image: `${base}projects/desh-eduhub.webp`,
      imageAlt: 'DESH Edu Hub — All-in-One Sri Lankan Past Papers and Term Test Hub',
      description:
        'Free, ad-free Sinhala-medium past paper and term test hub covering Grade 5 Scholarship, Grades 1–11, O/L, A/L, and provincial papers, serving 5–6 new students and 10–20 downloads per day.',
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
      imageAlt: 'DocNook — All-in-One Browser-Based PDF, Print, OCR and Image Utility Suite',
      description:
        'All-in-one suite of 12 free PDF, print, OCR, QR, and image tools (merge, sign, watermark, NIC/passport sheets, auto-crop, and compression) running 100% privately in the browser.',
      tech: ['12 Free Tools', 'PDF & Print', 'OCR & QR', '100% Client-Side'],
      liveDemoUrl: siteConfig.docnookUrl,
      // TODO: Add direct DocNook GitHub repository URL if public.
      githubUrl: null,
      releaseUrl: null
    },
    {
      title: 'DESH Orbit',
      badge: 'Desktop Launcher',
      statusLabel: 'v2.0',
      releaseLabel: 'v2.0.0',
      image: `${base}projects/desh-orbit.webp`,
      imageAlt: 'DESH Orbit v2.0 — Frosted Glass Radial Launcher and Quick System Suite',
      description:
        'Frosted-glass Windows 10/11 radial desktop launcher with a 90° app wheel, 8 quick tools bar, clipboard history, and instant 0ms offline startup.',
      tech: ['Electron', 'Windows 10/11', '100% Offline'],
      liveDemoUrl: null,
      githubUrl: siteConfig.orbitGithubUrl,
      releaseUrl: siteConfig.orbitReleaseUrl
    }
  ];
};
