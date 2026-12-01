import { FaTiktok, FaYoutube, FaGraduationCap } from 'react-icons/fa';
import { siteConfig } from '../config/site';

export const socialImpactCards = [
  {
    id: 'youtube',
    roleTitle: 'Tech Content Creator',
    handle: '@desh_digital_hub',
    platform: 'YouTube',
    icon: FaYoutube,
    counterTo: 346650,
    metricSuffix: '',
    metricLabel: 'Total Views',
    description:
      'Sharing comprehensive tech guides, tutorials, and practical development insights for the local IT community.',
    footerNote: 'Video Walkthroughs',
    ctaLabel: 'Subscribe',
    href: siteConfig.youtubeUrl,
    accentLine: 'from-red-500 via-rose-500 to-transparent',
    borderHover: 'hover:border-red-500/40',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.12)]',
    iconBoxClass: 'bg-red-500/10 border-red-500/25',
    iconClass: 'text-red-500',
    watermarkClass: 'text-red-500/[0.04] rotate-12',
    handleClass: 'text-red-400',
    ctaClass: 'text-red-400 hover:text-red-300'
  },
  {
    id: 'tiktok',
    roleTitle: 'Tech Educator',
    handle: '@desh_digital_hub',
    platform: 'TikTok',
    icon: FaTiktok,
    counterTo: 14100,
    metricSuffix: '+',
    metricLabel: 'Followers',
    description:
      'Educating tech enthusiasts through bite-sized practical tips, software concepts, and developer workflows.',
    footerNote: 'Short-Form Tech Tips',
    ctaLabel: 'Follow',
    href: siteConfig.tiktokUrl,
    accentLine: 'from-cyan-400 via-pink-500 to-transparent',
    borderHover: 'hover:border-pink-500/40',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.12)]',
    iconBoxClass: 'bg-gradient-to-tr from-cyan-500/15 to-pink-500/15 border-white/10',
    iconClass: 'text-white',
    iconStyle: {
      filter: 'drop-shadow(1.5px 1.5px 0px #ec4899) drop-shadow(-1.5px -1.5px 0px #06b6d4)'
    },
    watermarkClass: 'text-pink-500/[0.04] -rotate-12',
    handleClass: 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400',
    ctaClass: 'text-pink-400 hover:text-pink-300'
  },
  {
    id: 'eduhub',
    roleTitle: 'Educational Platform',
    handle: 'DESH EduHub (PWA)',
    platform: 'Web App',
    icon: FaGraduationCap,
    staticMetric: '100% Free',
    metricLabel: 'Ad-Free • 10–20 Downloads/Day',
    description:
      'Providing Sri Lankan students with 1-click access to past papers and study materials with fast cloud downloads.',
    footerNote: '5–6 New Students / Day',
    ctaLabel: 'Visit EduHub',
    href: siteConfig.eduhubUrl,
    colSpanClass: 'md:col-span-2 lg:col-span-1',
    accentLine: 'from-emerald-400 via-teal-500 to-transparent',
    borderHover: 'hover:border-emerald-500/40',
    shadowHover: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.12)]',
    iconBoxClass: 'bg-emerald-500/10 border-emerald-500/25',
    iconClass: 'text-emerald-400',
    watermarkClass: 'text-emerald-500/[0.04] rotate-12',
    handleClass: 'text-emerald-400',
    ctaClass: 'text-emerald-400 hover:text-emerald-300'
  }
];
