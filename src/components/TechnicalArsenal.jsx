import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layers, 
  Database, 
  Cloud, 
  Sparkles, 
  Terminal,
  Zap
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
  SiTermius,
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

const coreCompetencies = [
  "Full-Stack Development",
  "REST API Design",
  "Database Optimization & Architecture",
  "CI/CD Automation",
  "Real-Time Systems (WebSockets)",
  "System Performance Tuning",
  "Agile / Scrum",
  "Cross-Functional Team Leadership",
  "Technical Mentorship"
];

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="w-5 h-5" />,
    skills: [
      { name: "PHP", icon: SiPhp, color: "text-[#777BB4]" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-[#F7DF1E]" },
      { name: "TypeScript (basic)", icon: SiTypescript, color: "text-[#3178C6]" },
      { name: "SQL", icon: Database, color: "text-sky-400" },
      { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]" }
    ],
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20 group-hover:border-blue-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
    topGradient: "from-blue-500 via-indigo-500 to-transparent"
  },
  {
    title: "Frameworks",
    icon: <Layers className="w-5 h-5" />,
    skills: [
      { name: "Laravel", icon: SiLaravel, color: "text-[#FF2D20]" },
      { name: "Vue.js", icon: SiVuedotjs, color: "text-[#4FC08D]" },
      { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
      { name: "Node.js (basic)", icon: SiNodedotjs, color: "text-[#5FA04E]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
      { name: "REST APIs", icon: Code2, color: "text-indigo-400" }
    ],
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20 group-hover:border-emerald-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
    topGradient: "from-emerald-500 via-teal-500 to-transparent"
  },
  {
    title: "Data & Cloud",
    icon: <Database className="w-5 h-5" />,
    skills: [
      { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
      { name: "Redis", icon: SiRedis, color: "text-[#DC382D]" },
      { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
      { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
      { name: "Cloudflare Workers / R2 / Workers AI", icon: SiCloudflare, color: "text-[#F38020]" },
      { name: "DigitalOcean", icon: SiDigitalocean, color: "text-[#0080FF]" },
      { name: "Huawei Cloud", icon: SiHuawei, color: "text-[#C7000B]" }
    ],
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20 group-hover:border-amber-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
    topGradient: "from-amber-500 via-orange-500 to-transparent"
  },
  {
    title: "DevOps & Tools",
    icon: <Cloud className="w-5 h-5" />,
    skills: [
      { name: "Jenkins", icon: SiJenkins, color: "text-[#D24939]" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "text-[#2088FF]" },
      { name: "Linux", icon: SiLinux, color: "text-[#FCC624]" },
      { name: "Terminus", icon: SiTermius, color: "text-[#00D2FF]" },
      { name: "Git", icon: SiGit, color: "text-[#F05032]" },
      { name: "Sentry", icon: SiSentry, color: "text-[#FF4081]" },
      { name: "Vercel", icon: SiVercel, color: "text-slate-100" },
      { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]" },
      { name: "ClickUp (task management)", icon: SiClickup, color: "text-[#7B68EE]" }
    ],
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20 group-hover:border-cyan-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    topGradient: "from-cyan-500 via-sky-500 to-transparent"
  },
  {
    title: "AI Tooling",
    icon: <Sparkles className="w-5 h-5" />,
    skills: [
      { name: "GitHub Copilot", icon: SiGithubcopilot, color: "text-[#A855F7]" },
      { name: "Cursor", icon: Terminal, color: "text-[#00E5FF]" },
      { name: "Google Antigravity", icon: SiGoogle, color: "text-[#4285F4]" },
      { name: "Claude", icon: SiAnthropic, color: "text-[#D97757]" },
      { name: "ChatGPT", icon: SiOpenai, color: "text-[#10A37F]" }
    ],
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20 group-hover:border-purple-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
    topGradient: "from-purple-500 via-fuchsia-500 to-transparent"
  }
];

export default function TechnicalArsenal() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const tile = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="space-y-10">
      {/* Header and Core Competencies */}
      <div className="space-y-6">
        <div className="text-center sm:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Technical Arsenal
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-2 max-w-2xl mx-auto sm:mx-0">
            Battle-tested production technologies, core frameworks, and specialized tools I leverage to build web platforms and systems.
          </p>
        </div>

        {/* Core Competencies Quick-Pills from CV */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-500/5 via-[#151c28]/70 to-purple-500/5 border border-slate-800/80 backdrop-blur-md">
          <div className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-3 text-center sm:text-left flex items-center justify-center sm:justify-start gap-2">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            Core Architectural Competencies
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5">
            {coreCompetencies.map((comp, cIdx) => (
              <span 
                key={cIdx}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-[#111722]/90 text-slate-200 border border-slate-700/60 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all duration-200 shadow-sm flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80"></span>
                {comp}
              </span>
            ))}
          </div>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="columns-1 md:columns-2 lg:columns-3 gap-6 max-w-lg sm:max-w-none mx-auto [column-fill:_balance]"
      >
        {skillCategories.map((category, idx) => (
          <motion.div 
            key={idx} 
            variants={tile}
            className={`break-inside-avoid mb-6 relative rounded-2xl bg-gradient-to-b from-[#151c28]/90 to-[#0e131d]/95 backdrop-blur-md border border-slate-800/80 p-5 sm:p-6 group transition-all duration-300 hover:border-slate-700/80 ${category.glow}`}
          >
            {/* Top subtle gradient accent line */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.topGradient} opacity-30 group-hover:opacity-100 transition-opacity duration-500`} />

            {/* Ambient background glow on hover */}
            <div className={`absolute -right-6 -bottom-6 w-32 h-32 rounded-full ${category.bg} blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none`} />

            {/* Card Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${category.bg} ${category.color} border ${category.border} shadow-inner group-hover:scale-105 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors">
                  {category.title}
                </h3>
              </div>

              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800/60 text-slate-400 border border-slate-700/50">
                {category.skills.length} skills
              </span>
            </div>
            
            {/* Skills Pills */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              {category.skills.map((skill, sIdx) => {
                const IconComponent = skill.icon;
                return (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1.5 text-xs font-medium rounded-xl bg-[#111722]/90 text-slate-200 border border-slate-800/80 hover:border-slate-600 hover:text-white hover:bg-slate-800/90 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex items-center gap-2 group/chip shadow-sm"
                  >
                    <IconComponent className={`w-4 h-4 ${skill.color} shrink-0 transition-transform duration-200 group-hover/chip:scale-115`} />
                    <span className="tracking-wide">{skill.name}</span>
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
