import React, { useState, useEffect } from 'react';
import { Briefcase, History } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    `${import.meta.env.BASE_URL}exp1.jpg`,
    `${import.meta.env.BASE_URL}exp2.jpg`,
    `${import.meta.env.BASE_URL}exp3.jpg`,
    `${import.meta.env.BASE_URL}exp4.jpg`,
    `${import.meta.env.BASE_URL}exp5.jpg`
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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
      id="experience" 
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-10 border-t border-slate-800/50 pt-16"
    >
      <motion.div variants={item} className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Experience</h2>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side: Timeline */}
        <div className="flex-1 w-full order-2 lg:order-1">
          {/* Section 1: Software Engineering Experience */}
          <motion.h3 variants={item} className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-8 sm:pl-40 md:pl-44">
            <Briefcase className="w-5 h-5" /> Software Engineering Experience
          </motion.h3>
          
          <div className="relative border-l border-slate-800 ml-3 sm:ml-40 md:ml-44 space-y-10 pb-12">
            <motion.div variants={item} className="relative pl-6 sm:pl-8">
              {/* Left-side Date for Timeline (Desktop & Tablet) */}
              <div className="hidden sm:flex flex-col items-end absolute right-full pr-6 top-5 w-36 md:w-40 text-right shrink-0">
                <span className="text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-mono tracking-tight">
                  Mar 2025 – Present
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                  part-time until Aug 2026
                </span>
              </div>

              {/* Timeline Dot */}
              <div className="absolute w-4 h-4 bg-purple-400 rounded-full -left-[8.5px] top-6 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>

              {/* Card */}
              <div className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-colors p-6 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]">
                <h4 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Freelance Full-Stack Engineer</h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-2 mb-4">
                  <span className="text-slate-200 font-medium text-sm">DESH Digital Hub</span>
                  {/* Mobile-only Date */}
                  <span className="sm:hidden text-xs text-purple-300 font-mono mt-0.5">Mar 2025 – Present (part-time until Aug 2026)</span>
                </div>
                <div className="text-slate-300 text-sm md:text-base leading-relaxed space-y-3 mt-4">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <span className="text-purple-400 font-bold mt-0.5">▹</span>
                      <span>Built and shipped DESH Digital Hub v2.6, a PWA for client acquisition, retail POS and billing, serving 100+ clients and ~250 invoices/month.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-purple-400 font-bold mt-0.5">▹</span>
                      <span>Achieved sub-second edge response times at ~99.9% uptime with serverless workflows on Cloudflare Workers, R2 and Supabase Realtime.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-purple-400 font-bold mt-0.5">▹</span>
                      <span>Delivered custom web systems, portfolio sites and web pages for B2B clients, including a local retail shop.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div variants={item} className="relative pl-6 sm:pl-8">
              {/* Left-side Date for Timeline (Desktop & Tablet) */}
              <div className="hidden sm:flex flex-col items-end absolute right-full pr-6 top-5 w-36 md:w-40 text-right shrink-0">
                <span className="text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-mono tracking-tight">
                  Feb 2023 – Aug 2026
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                  3.5+ years
                </span>
              </div>

              {/* Timeline Dot */}
              <div className="absolute w-4 h-4 bg-cyan-400 rounded-full -left-[8.5px] top-6 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>

              {/* Card */}
              <div className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-colors p-6 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]">
                <h4 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Associate Software Engineer</h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-2 mb-4">
                  <span className="text-slate-200 font-medium text-sm">Parallax Technologies (Curfox platform, ~10 engineers)</span>
                  {/* Mobile-only Date */}
                  <span className="sm:hidden text-xs text-cyan-300 font-mono mt-0.5">Feb 2023 – Aug 2026</span>
                </div>
                <div className="text-slate-300 text-sm md:text-base leading-relaxed space-y-3 mt-4">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <span className="text-cyan-500 font-bold mt-0.5">▹</span>
                      <span>Cut load time for all orders on a 50M+ row MySQL database with 6-7 tenants from 15s to 4s (73% faster) using table partitioning, composite indexes, raw-SQL refactors and Redis-queued async jobs.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-cyan-500 font-bold mt-0.5">▹</span>
                      <span>Shipped real-time parcel tracking and automated rider dispatch for 2,000+ merchants and 20,000+ deliveries, cutting support queries by 40% and reducing database hits, using WebSockets with Laravel and Vue.js.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-cyan-500 font-bold mt-0.5">▹</span>
                      <span>Reduced release downtime to near zero by owning Jenkins CI/CD pipelines across Linux staging and production environments, managed via Terminus.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-cyan-500 font-bold mt-0.5">▹</span>
                      <span>Cut bug-resolution time by 40% and fixed heavy, slow queries before they caused incidents, using Huawei Cloud, Sentry and Microsoft Clarity monitoring.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-cyan-500 font-bold mt-0.5">▹</span>
                      <span>Mentored 20-30 interns and junior engineers on Laravel backend development.</span>
                    </li>
                  </ul>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase rounded shadow-inner">
                    🏆 Awarded Star Performer (Dec 2024) by the CEO and COO
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Section 2: Early Career & Foundation */}
          <motion.h3 variants={item} className="text-xl font-bold text-slate-300 flex items-center gap-2 mt-4 mb-8 sm:pl-40 md:pl-44">
            <History className="w-5 h-5 text-slate-400" /> Early Career & Foundation
          </motion.h3>

          <div className="relative border-l border-slate-800 ml-3 sm:ml-40 md:ml-44 space-y-6 pb-12">
            <motion.div variants={item} className="relative pl-6 sm:pl-8">
              {/* Left-side Date */}
              <div className="hidden sm:flex flex-col items-end absolute right-full pr-6 top-4 w-36 md:w-40 text-right shrink-0">
                <span className="text-xs font-semibold text-slate-300 font-mono">
                  Jan 2019 – Aug 2019
                </span>
              </div>

              <div className="absolute w-3 h-3 bg-[#151b23] border-2 border-slate-700 rounded-full -left-[6px] top-4"></div>
              <div className="bg-slate-900/50 border border-slate-800/50 p-4 rounded-lg">
                <h4 className="text-base font-semibold text-slate-300">Associate Image Processor</h4>
                <div className="flex flex-wrap items-center gap-2 mt-1 mb-2 text-xs text-slate-400">
                  <span>Orel IT (Pvt) Ltd.</span>
                  {/* Mobile-only Date */}
                  <span className="sm:hidden text-slate-400">• Jan 2019 – Aug 2019</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Developed foundational professional skills, maintaining high accuracy standards and working effectively within a structured team environment to meet production targets.
                </p>
              </div>
            </motion.div>

            <motion.div variants={item} className="relative pl-6 sm:pl-8">
              {/* Left-side Date */}
              <div className="hidden sm:flex flex-col items-end absolute right-full pr-6 top-4 w-36 md:w-40 text-right shrink-0">
                <span className="text-xs font-semibold text-slate-300 font-mono">
                  Feb 2017 – Aug 2018
                </span>
              </div>

              <div className="absolute w-3 h-3 bg-[#151b23] border-2 border-slate-700 rounded-full -left-[6px] top-4"></div>
              <div className="bg-slate-900/50 border border-slate-800/50 p-4 rounded-lg">
                <h4 className="text-base font-semibold text-slate-300">Recovery Coordinator</h4>
                <div className="flex flex-wrap items-center gap-2 mt-1 mb-2 text-xs text-slate-400">
                  <span>Sensus BPO Services (Pte) Ltd.</span>
                  {/* Mobile-only Date */}
                  <span className="sm:hidden text-slate-400">• Feb 2017 – Aug 2018</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Gained experience in professional communication, debt negotiation, and time management while handling customer follow-ups and resolving payment disputes under pressure.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Right Side: Wallpaper Carousel (Sticky on desktop) */}
        <motion.div variants={item} className="w-full lg:w-5/12 xl:w-1/2 relative h-64 md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.15)] group order-1 lg:order-2 lg:sticky lg:top-28">
          {carouselImages.map((src, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <img 
                src={src} 
                alt={`Experience highlight ${index + 1}`} 
                loading="lazy"
                width="800"
                height="500"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center -z-10 bg-[#151b23] text-slate-500 text-sm">
                Save image as public/exp{index + 1}.jpg
              </div>
            </div>
          ))}
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#111620] via-transparent to-transparent opacity-80 pointer-events-none"></div>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {carouselImages.map((_, index) => (
              <button 
                key={index} 
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-cyan-400 w-8' : 'bg-slate-500 hover:bg-slate-400'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
