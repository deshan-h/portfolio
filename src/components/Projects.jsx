import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft, ExternalLink, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "DESH Digital Hub – Retail ERP & Edge AI Platform",
    description: "Built and shipped DESH Digital Hub v2.6, a PWA for client acquisition, retail POS and billing, serving 100+ clients and ~250 invoices/month.",
    contributions: [
      { label: "Edge Storage & Compression", text: "Cut media upload size by 70%+ with a client-side WebP compression engine feeding Cloudflare R2 zero-egress storage." },
      { label: "Offline POS & Real-Time Sync", text: "Built an offline-capable POS supporting sub-second barcode search, multi-tender payments and real-time sync, handling ~25 transactions/day, with a custom PDF and thermal-receipt invoice engine and WhatsApp delivery replacing handwritten bills." },
      { label: "Workers AI Integration", text: "Integrated Cloudflare Workers AI (Llama 3.1 8B, FLUX.1 Schnell) to generate multilingual marketing copy and images, cutting social post creation from ~1 hour to 2–3 minutes (~95% faster)." }
    ],
    tech: ["React 19", "Tailwind", "Supabase", "Cloudflare Workers", "Workers AI", "Cloudflare R2", "Vite PWA", "GitHub Actions"],
    liveDemoUrl: "https://desh.s.gy/desh-digital-hub",
    githubUrl: null,
    badge: "Featured PWA",
    colSpan: "lg:col-span-3"
  },
  {
    title: "DESH EduHub – Educational Resource Platform",
    description: "Ad-free educational web platform providing 1-click access to past papers and study materials for Sri Lankan students.",
    contributions: [
      { label: "PWA & PDF Pipeline", text: "Built an ad-free past-paper platform serving 5–6 new students and 10–20 paper downloads per day as an installable PWA, using a pdf-lib pipeline that appends branded pages to PDFs and uploads them to R2." },
      { label: "Cloud Delivery", text: "Delivered fast, reliable downloads and instant past paper previews powered by Supabase and Cloudflare R2." }
    ],
    tech: ["Supabase", "Cloudflare R2", "pdf-lib", "Vercel"],
    liveDemoUrl: "https://desh.s.gy/edu-hub",
    githubUrl: null,
    badge: "Featured Platform",
    colSpan: "lg:col-span-2"
  },
  {
    title: "Curfox Courier Management System",
    description: "Multi-tenant logistics platform engineered to support delivery dispatch operations and real-time tracking.",
    contributions: [
      { label: "Database Optimization", text: "Cut load time for all orders on a 50M+ row MySQL database with 6-7 tenants from 15s to 4s (73% faster) using table partitioning, composite indexes, raw-SQL refactors and Redis-queued async jobs." },
      { label: "Real-Time Tracking & Dispatch", text: "Shipped real-time parcel tracking and automated rider dispatch for 2,000+ merchants and 20,000+ deliveries, cutting support queries by 40% (Laravel, Vue.js, WebSockets)." },
      { label: "CI/CD & Monitoring", text: "Owned Jenkins CI/CD pipelines across Linux staging and production environments, cutting bug-resolution time by 40% using Huawei Cloud, Sentry, and Microsoft Clarity." }
    ],
    tech: ["Laravel", "Vue.js", "MySQL", "Redis", "Jenkins", "WebSockets"],
    liveDemoUrl: "https://demo.office.curfox.com/",
    githubUrl: null,
    badge: "Logistics Platform",
    colSpan: "lg:col-span-2"
  },
  {
    title: "School Management System",
    description: "A comprehensive administration system engineered to streamline academic operations.",
    contributions: [
      { label: "Architecture", text: "Designed full modules for student enrollment, course scheduling architecture, and real-time attendance logging." }
    ],
    tech: ["Laravel", "Vue.js", "MySQL"],
    liveDemoUrl: null,
    githubUrl: null,
    badge: "Self-Learning Project",
    colSpan: "lg:col-span-1"
  },
  {
    title: "Inventory & Online Ordering System",
    description: "A full-scale e-commerce web application tailored for a custom computer shop business model.",
    contributions: [
      { label: "Full-Stack Dev", text: "Handled entire end-to-end full-stack development, database relational schema design, and user interface UI styling." }
    ],
    tech: ["Native PHP", "MySQL", "Bootstrap"],
    liveDemoUrl: null,
    githubUrl: null,
    badge: "Undergraduate Project",
    colSpan: "lg:col-span-1"
  },
  {
    title: "Store Management System – Kadahapola Ayurvedic",
    description: "A specialized store management system designed for a commercial Ayurvedic business.",
    contributions: [
      { label: "Architecture & Workflows", text: "Architected backend logic, designed relational database schemas, and implemented core inventory tracking workflows." }
    ],
    tech: ["Native PHP", "MySQL", "HTML/CSS", "JavaScript"],
    liveDemoUrl: null,
    githubUrl: null,
    badge: "Undergraduate Group Project",
    colSpan: "lg:col-span-2"
  }
];

export default function Projects() {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 1.2 : clientWidth / 1.2;
      scrollContainerRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
    }
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.section
      id="projects"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-10 relative"
    >
      {/* Background glow for section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-cyan-500/10 blur-[100px] -z-10 rounded-full pointer-events-none"></div>

      <motion.div variants={item} className="flex items-center justify-between relative z-10">
        <h2 className="text-3xl font-bold text-white">Project Highlights</h2>
      </motion.div>

      <div className="relative z-10 w-full group/slider">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="flex absolute left-1 md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-4 lg:-translate-x-6 w-10 h-10 md:w-12 md:h-12 bg-[#151b23]/80 md:bg-[#151b23] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-400 rounded-full items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur z-20 transition-all border border-slate-700 hover:border-cyan-400/50"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="flex absolute right-1 md:right-0 top-1/2 -translate-y-1/2 md:translate-x-4 lg:translate-x-6 w-10 h-10 md:w-12 md:h-12 bg-[#151b23]/80 md:bg-[#151b23] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-400 rounded-full items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur z-20 transition-all border border-slate-700 hover:border-cyan-400/50"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Edge Shade Gradient Overlays */}
        <div className="pointer-events-none absolute -right-1 sm:right-0 top-0 bottom-6 w-20 sm:w-32 md:w-48 bg-gradient-to-l from-[#111620] via-[#111620]/90 to-transparent z-10" />
        <div className="pointer-events-none absolute -left-1 sm:left-0 top-0 bottom-6 w-12 sm:w-20 md:w-28 bg-gradient-to-r from-[#111620] via-[#111620]/80 to-transparent z-10" />

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-12 pt-4 px-2 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {projects.map((project, index) => {
            // Determine exact width so content doesn't stretch the card
            let widthClass = "w-[85vw] md:w-[45vw] lg:w-[32vw]";
            if (project.colSpan.includes("lg:col-span-2") || project.colSpan.includes("lg:col-span-3")) {
              widthClass = "w-[85vw] md:w-[50vw] lg:w-[45vw]";
            }

            return (
              <motion.div
                variants={item}
                key={index}
                className={`snap-center shrink-0 ${widthClass} bg-gradient-to-br from-[#151b23] to-[#111620] border border-slate-800 p-6 md:p-8 rounded-2xl flex flex-col group hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] relative overflow-hidden`}
              >
                {/* Subtle inner highlight on top edge */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-6">
                  <div className="flex-1">
                    {project.badge && (
                      <span className={`inline-block px-3 py-1 mb-3 text-xs font-medium rounded-full border transition-colors ${project.badge.includes('Featured') ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' : 'bg-[#111620] text-slate-300 border-slate-800 group-hover:border-slate-600'}`}>
                        {project.badge}
                      </span>
                    )}
                    <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-white to-slate-300 group-hover:from-cyan-400 group-hover:to-blue-500 bg-clip-text text-transparent transition-all duration-300 whitespace-normal">
                      {project.title}
                    </h3>
                  </div>

                  {/* Action Buttons: Live Demo and GitHub */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {project.liveDemoUrl && (
                      <a 
                        href={project.liveDemoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all hover:scale-105 shadow-sm"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Live demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all hover:scale-105 shadow-sm"
                      >
                        <FaGithub className="w-3.5 h-3.5 text-slate-300" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 whitespace-normal">
                  {project.description}
                </p>

                <div className="mb-8 flex-1">
                  <h4 className="text-xs font-semibold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" /> Key Contributions
                  </h4>
                  <ul className="space-y-4">
                    {project.contributions.map((contrib, cIdx) => (
                      <li key={cIdx} className="text-sm leading-relaxed border-l-2 border-slate-700 group-hover:border-cyan-500/50 transition-colors pl-4 whitespace-normal">
                        <span className="font-semibold text-cyan-300 block mb-1">{contrib.label}</span>
                        <span className="text-slate-300">{contrib.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-800/50">
                  {project.tech.map((techItem, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 text-xs font-medium bg-[#111620] text-cyan-300 rounded-lg border border-slate-800 group-hover:border-cyan-500/30 transition-colors shadow-inner whitespace-nowrap"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
