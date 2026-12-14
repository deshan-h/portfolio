import profilePic from '../../assets/profile.webp';
import { m } from 'framer-motion';
import { GraduationCap, Award, Globe } from 'lucide-react';

const highlightClass =
  'font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400';

export default function Hero({ onOpenCv }) {
  return (
    <section id="about" className="relative z-10 space-y-8 lg:space-y-12 pt-8 lg:pt-16 scroll-mt-24">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
        <div className="flex-1 w-full flex flex-col justify-center order-2 lg:order-1 mt-6 lg:mt-0">
          <div className="space-y-4 md:space-y-5">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white tracking-tight flex items-end gap-2">
              Hello
              <span
                aria-hidden="true"
                className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] mb-2 md:mb-3"
              ></span>
            </p>

            <div className="flex items-center gap-6 py-2">
              <m.div
                initial={{ scaleX: 0.25 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="w-24 h-[3px] bg-gradient-to-r from-purple-500 to-cyan-400 origin-left"
              />
              <span className="text-2xl md:text-3xl lg:text-4xl text-slate-200 font-light">
                I&apos;m Deshan
              </span>
            </div>

            <h1 className="font-bold tracking-tight pb-2 flex flex-col gap-1 md:gap-2">
              <span className="text-3xl md:text-4xl lg:text-5xl text-slate-300">Full-Stack</span>{' '}
              <span className="text-4xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 pb-2 pt-1">
                Software Engineer
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-2 pt-1 pb-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#151c28] text-red-300 border border-red-500/30">
                Laravel
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#151c28] text-emerald-300 border border-emerald-500/30">
                Vue.js
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#151c28] text-cyan-300 border border-cyan-500/30">
                React
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#151c28] text-amber-300 border border-amber-500/30">
                Cloudflare
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#151c28] text-emerald-300 border border-emerald-500/30">
                Supabase
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-4 pb-6 border-b border-slate-800/50">
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-medium transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:-translate-y-1"
              >
                Contact Me
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="px-8 py-3.5 rounded-xl border border-cyan-400 text-white font-medium hover:bg-cyan-400/10 transition-all hover:-translate-y-1 cursor-pointer"
              >
                View Resume
              </button>
            </div>

            <div id="about-details" className="pt-6 text-slate-300 text-base md:text-lg leading-relaxed bg-transparent">
              <div className="flex flex-col gap-3.5">
                <p>
                  Full-stack engineer with <span className={highlightClass}>3.5+ years</span> building production web platforms with <span className={highlightClass}>Laravel, Vue.js and React</span>. Cut order load time by <span className={highlightClass}>73% (15s to 4s)</span> on a 50M-row multi-tenant database serving <span className={highlightClass}>2,000+ merchants</span>.
                </p>
                <p>
                  Now freelancing full-time (<span className={highlightClass}>DESH Digital Hub, Fiverr</span>) and completing a <span className={highlightClass}>Full-Stack Product Engineering</span> bootcamp at <span className={highlightClass}>STEMLink</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-5/12 shrink-0 relative flex items-center justify-center order-1 lg:order-2 pt-6 lg:pt-8">
          <div className="absolute w-[85%] aspect-square rounded-full p-[12px] md:p-[20px] bg-gradient-to-tr from-purple-600 via-purple-500 to-cyan-400 opacity-90 shadow-[0_0_80px_rgba(168,85,247,0.3)] z-0">
            <div className="w-full h-full rounded-full bg-[#111620]"></div>
          </div>
          <div className="absolute w-[80%] aspect-square rounded-full bg-purple-500/20 blur-[100px] z-0"></div>
          <div className="absolute left-[-5%] top-1/2 -translate-y-1/2 hidden md:block z-0" aria-hidden="true">
            <svg width="40" height="60" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </div>
          <div className="absolute right-[-5%] bottom-[15%] hidden md:block z-0" aria-hidden="true">
            <svg width="40" height="60" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
          <div
            className="relative z-10 w-full aspect-square flex items-end justify-center drop-shadow-2xl"
            style={{ clipPath: 'inset(-60% -20% 0 -20%)' }}
          >
            <img
              src={profilePic}
              alt="Deshan Hettiarachchi"
              width="800"
              height="800"
              fetchPriority="high"
              className="w-full h-full object-contain object-bottom relative z-10 scale-[1.18] lg:scale-[1.22] origin-bottom brightness-95 contrast-[1.04]"
              style={{
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 98%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 98%)'
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 lg:pt-12">
        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#151c28]/90 to-[#0e131d]/95 border border-slate-800/80 backdrop-blur-md relative overflow-hidden group hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              Academic &amp; Engineering Depth
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              <span className="text-white font-semibold">BSc in Information Technology</span> from SIBA Campus (Oct 2023, CGPA 3.13/4.0), and completing a product engineering bootcamp in <span className="text-cyan-300 font-semibold">React, React Native and Node.js</span> at <span className="text-cyan-300 font-semibold">STEMLink</span>.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#151c28]/90 to-[#0e131d]/95 border border-slate-800/80 backdrop-blur-md relative overflow-hidden group hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-purple-400 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              Core Stack &amp; Recognition
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Production specialist in <span className="text-white font-semibold">Laravel, Vue.js, and React</span> backed by <span className="text-white font-semibold">MySQL, Supabase, Redis, and Cloudflare</span>. Honored with the <span className="text-yellow-400 font-semibold">Star Performer Award</span> in Dec 2024.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#151c28]/90 to-[#0e131d]/95 border border-slate-800/80 backdrop-blur-md relative overflow-hidden group hover:border-pink-500/40 hover:shadow-[0_0_25px_rgba(236,72,153,0.1)] transition-all duration-300 flex flex-col justify-between">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 to-red-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-pink-400 mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-pink-400" />
              Community &amp; Open Source
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Creator behind <span className="text-white font-semibold">@desh_digital_hub</span> (<span className="text-pink-400 font-semibold">14,100+ followers</span>, <span className="text-red-400 font-semibold">350,000+ views</span>) and free community apps including <span className="text-emerald-300 font-semibold">DESH EduHub, DocNook, and DESH Orbit</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
