import {
  Code2,
  Layers,
  Database,
  Cloud,
  Sparkles,
  Terminal
} from 'lucide-react';
import {
  SiPhp,
  SiNodedotjs,
  SiJavascript,
  SiTypescript,
  SiLaravel,
  SiVuedotjs,
  SiReact,
  SiTailwindcss,
  SiElectron,
  SiHtml5,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiRedis,
  SiFirebase,
  SiCloudflare,
  SiHuawei,
  SiJenkins,
  SiVercel,
  SiGithubactions,
  SiLinux,
  SiDigitalocean,
  SiGit,
  SiSentry,
  SiFigma,
  SiClickup,
  SiGoogle,
  SiOpenai,
  SiAnthropic,
  SiGithubcopilot
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';

export const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    colClass: 'md:col-span-1 lg:col-span-6',
    skills: [
      { name: 'PHP', icon: SiPhp, color: 'text-[#8E94DF]', core: true },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: 'text-[#F7DF1E]', core: true },
      { name: 'TypeScript (learning)', icon: SiTypescript, color: 'text-[#60A5FA]' },
      { name: 'SQL', icon: Database, color: 'text-sky-400', core: true },
      { name: 'HTML5', icon: SiHtml5, color: 'text-[#E34F26]' },
      { name: 'CSS3', icon: FaCss3Alt, color: 'text-[#38BDF8]' }
    ],
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20 group-hover:border-blue-500/40',
    glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
    topGradient: 'from-blue-500 via-indigo-500 to-transparent'
  },
  {
    title: 'Frameworks',
    icon: Layers,
    colClass: 'md:col-span-1 lg:col-span-6',
    skills: [
      { name: 'Laravel', icon: SiLaravel, color: 'text-[#FF2D20]', core: true },
      { name: 'Vue.js', icon: SiVuedotjs, color: 'text-[#4FC08D]', core: true },
      { name: 'React', icon: SiReact, color: 'text-[#61DAFB]', core: true },
      { name: 'React Native (learning)', icon: SiReact, color: 'text-[#38BDF8]' },
      { name: 'Node.js (learning)', icon: SiNodedotjs, color: 'text-[#5FA04E]' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#06B6D4]', core: true },
      { name: 'Electron', icon: SiElectron, color: 'text-[#47848F]' },
      { name: 'REST APIs', icon: Code2, color: 'text-indigo-400', core: true }
    ],
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20 group-hover:border-emerald-500/40',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
    topGradient: 'from-emerald-500 via-teal-500 to-transparent'
  },
  {
    title: 'Data & Cloud',
    icon: Database,
    colClass: 'md:col-span-1 lg:col-span-5',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: 'text-[#38BDF8]', core: true },
      { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-[#60A5FA]' },
      { name: 'Redis', icon: SiRedis, color: 'text-[#DC382D]', core: true },
      { name: 'Supabase', icon: SiSupabase, color: 'text-[#3ECF8E]', core: true },
      { name: 'Firebase', icon: SiFirebase, color: 'text-[#FFCA28]' },
      { name: 'Cloudflare Workers / R2 / Workers AI', icon: SiCloudflare, color: 'text-[#F38020]', core: true },
      { name: 'DigitalOcean', icon: SiDigitalocean, color: 'text-[#38BDF8]' },
      { name: 'Huawei Cloud', icon: SiHuawei, color: 'text-[#F87171]' }
    ],
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20 group-hover:border-amber-500/40',
    glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]',
    topGradient: 'from-amber-500 via-orange-500 to-transparent'
  },
  {
    title: 'DevOps & Tools',
    icon: Cloud,
    colClass: 'md:col-span-1 lg:col-span-4',
    skills: [
      { name: 'Jenkins', icon: SiJenkins, color: 'text-[#F87171]', core: true },
      { name: 'GitHub Actions', icon: SiGithubactions, color: 'text-[#60A5FA]', core: true },
      { name: 'Linux', icon: SiLinux, color: 'text-[#FCC624]', core: true },
      { name: 'Terminus', icon: Terminal, color: 'text-[#00D2FF]' },
      { name: 'Git', icon: SiGit, color: 'text-[#F05032]', core: true },
      { name: 'Sentry', icon: SiSentry, color: 'text-[#FF4081]' },
      { name: 'Vercel', icon: SiVercel, color: 'text-slate-100' },
      { name: 'Figma', icon: SiFigma, color: 'text-[#F24E1E]' },
      { name: 'ClickUp (task management)', icon: SiClickup, color: 'text-[#A78BFA]' }
    ],
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20 group-hover:border-cyan-500/40',
    glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
    topGradient: 'from-cyan-500 via-sky-500 to-transparent'
  },
  {
    title: 'AI Tooling',
    icon: Sparkles,
    colClass: 'md:col-span-2 lg:col-span-3',
    skills: [
      { name: 'Cursor', icon: Terminal, color: 'text-[#00E5FF]' },
      { name: 'Google Antigravity', icon: SiGoogle, color: 'text-[#60A5FA]' },
      { name: 'Claude', icon: SiAnthropic, color: 'text-[#D97757]' },
      { name: 'ChatGPT', icon: SiOpenai, color: 'text-[#10A37F]' },
      { name: 'GitHub Copilot', icon: SiGithubcopilot, color: 'text-[#A855F7]' }
    ],
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20 group-hover:border-purple-500/40',
    glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    topGradient: 'from-purple-500 via-fuchsia-500 to-transparent'
  }
];
