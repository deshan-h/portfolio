import { FaTrophy } from 'react-icons/fa';
import { Award } from 'lucide-react';
import { m } from 'framer-motion';
import { recognitionMetrics } from '../../data/recognition';
import SectionHeader from '../common/SectionHeader';

export default function Achievements() {
  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <m.section
      id="achievements"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-8 scroll-mt-24"
    >
      <SectionHeader
        title="Professional Recognition"
        subtitle="Company-wide recognition for ownership, engineering impact, and team mentorship"
      />

      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-amber-500/40 transition-all duration-500 shadow-xl hover:shadow-[0_0_35px_rgba(245,158,11,0.12)] group">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-yellow-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-amber-500/10 transition-colors duration-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-8 md:p-10 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider rounded-full">
                  <FaTrophy className="w-3.5 h-3.5" />
                  Featured Award
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#111620] border border-slate-800 text-slate-300 text-xs font-mono rounded-full">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  December 2024
                </span>
              </div>

              <div>
                <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent pb-1">
                  Star Performer Award
                </h3>
                <p className="text-base md:text-lg font-semibold text-slate-200 mt-1">
                  Parallax Technologies (Pvt) Ltd. <span className="text-slate-400 font-normal">• Curfox Engineering Team</span>
                </p>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm md:text-base border-l-2 border-amber-500/40 pl-4 group-hover:border-amber-400 transition-colors max-w-2xl">
                Officially recognized by the CEO and COO for ownership, dedication, and measurable contributions to team and project success.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {recognitionMetrics.map((metric) => {
                const IconComponent = metric.icon;
                return (
                  <div
                    key={metric.value}
                    className="p-4 rounded-xl bg-[#111620]/85 border border-slate-800/80 hover:border-amber-500/30 transition-colors flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <IconComponent className={`w-4 h-4 ${metric.color} shrink-0`} />
                      <span className="text-sm font-bold font-mono text-white tracking-tight">
                        {metric.value}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 w-full relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-amber-500/25 group-hover:border-amber-400/60 transition-colors shadow-2xl bg-[#0d1117]">
              <img
                src={`${import.meta.env.BASE_URL}award.webp`}
                alt="Star Performer Award ceremony at Parallax Technologies"
                loading="lazy"
                decoding="async"
                width="1000"
                height="750"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d1117]/95 via-[#0d1117]/50 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/80 text-amber-200 border border-amber-500/30 backdrop-blur-md">
                  Parallax Twinkle • Star Performer 2024
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </m.section>
  );
}
