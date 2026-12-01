import { Briefcase, History, Award } from 'lucide-react';
import { m } from 'framer-motion';
import { engineeringRoles, earlyCareerRoles, getCarouselImages } from '../../data/experience';
import SectionHeader from '../common/SectionHeader';
import TeamCarousel from './TeamCarousel';

const themeStyles = {
  purple: {
    dateGradient: 'from-purple-400 to-pink-400',
    dot: 'bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.85)]',
    card: 'border-slate-800 hover:border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.08)] hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]',
    titleGradient: 'from-purple-400 to-pink-500',
    mobileDate: 'text-purple-300',
    badge: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    bullet: 'text-purple-400',
    chip: 'text-purple-300 hover:border-purple-500/40'
  },
  cyan: {
    dateGradient: 'from-cyan-400 to-blue-400',
    dot: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]',
    card: 'border-slate-800 hover:border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.08)] hover:shadow-[0_0_30px_rgba(6,182,212,0.18)]',
    titleGradient: 'from-cyan-400 to-blue-500',
    mobileDate: 'text-cyan-300',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    bullet: 'text-cyan-400',
    chip: 'text-cyan-300 hover:border-cyan-500/40'
  }
};

export default function Experience() {
  const carouselImages = getCarouselImages();

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <m.section
      id="experience"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-12 scroll-mt-24"
    >
      <m.div variants={item}>
        <SectionHeader
          title="Experience"
          subtitle="3.5+ years shipping production systems, database optimizations, and serverless web platforms."
        />
      </m.div>

      <div className="flex flex-col lg:flex-row gap-10 xl:gap-12 items-start">
        <div className="flex-1 w-full order-2 lg:order-1">
          <m.h3
            variants={item}
            className="text-lg md:text-xl font-bold text-cyan-400 flex items-center gap-2 mb-8 sm:pl-44 md:pl-48"
          >
            <Briefcase className="w-5 h-5 shrink-0" />
            <span>Software Engineering Experience</span>
          </m.h3>

          <div className="relative border-l border-slate-800 ml-3 sm:ml-44 md:ml-48 space-y-10 pb-4">
            {engineeringRoles.map((role) => {
              const style = themeStyles[role.theme];
              return (
                <m.div key={role.id} variants={item} className="relative pl-6 sm:pl-8">
                  <div className="hidden sm:flex flex-col items-end absolute right-full pr-6 top-6 w-44 md:w-48 text-right shrink-0">
                    <span className={`text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r ${style.dateGradient} font-mono tracking-tight whitespace-nowrap`}>
                      {role.period}
                    </span>
                    <span className="text-xs text-slate-400 mt-1 leading-tight whitespace-nowrap">
                      {role.durationNote}
                    </span>
                  </div>

                  <div className={`absolute w-4 h-4 ${style.dot} rounded-full -left-[8.5px] top-6 ring-4 ring-[#111620]`} />

                  <div className={`bg-gradient-to-b from-[#151c28]/95 to-[#0f141e]/95 border ${style.card} transition-all duration-300 p-6 md:p-7 rounded-2xl`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className={`text-xl font-bold bg-gradient-to-r ${style.titleGradient} bg-clip-text text-transparent`}>
                          {role.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <span className="text-slate-200 font-semibold text-sm">
                            {role.company}{' '}
                            {role.companyNote && (
                              <span className="text-slate-400 font-normal">{role.companyNote}</span>
                            )}
                          </span>
                          <span className={`sm:hidden text-xs ${style.mobileDate} font-mono`}>
                            • {role.period}
                          </span>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-full border whitespace-nowrap ${style.badge}`}>
                        {role.employmentType}
                      </span>
                    </div>

                    <ul className="space-y-3 mt-5 text-slate-300 text-sm md:text-[15px] leading-relaxed">
                      {role.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className={`${style.bullet} font-bold mt-0.5 shrink-0`} aria-hidden="true">
                            ▹
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {role.awardCallout && (
                      <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 bg-yellow-500/10 border border-yellow-500/25 text-yellow-400 text-xs font-bold uppercase tracking-wide rounded-lg shadow-inner">
                        <Award className="w-4 h-4 text-yellow-400 shrink-0" />
                        <span>{role.awardCallout}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-800/80">
                      {role.tech.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded-lg bg-[#111620] border border-slate-800 transition-colors ${style.chip}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>

        <TeamCarousel images={carouselImages} variants={item} />
      </div>

      <m.div variants={item} className="pt-4 border-t border-slate-800/50 space-y-5">
        <h3 className="text-lg font-bold text-slate-300 flex items-center gap-2">
          <History className="w-5 h-5 text-slate-400" />
          <span>Early Career &amp; Foundation</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {earlyCareerRoles.map((role) => (
            <div
              key={role.title}
              className="bg-slate-900/50 border border-slate-800/70 hover:border-slate-700 transition-colors p-5 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h4 className="text-base font-semibold text-slate-200">{role.title}</h4>
                  <span className="text-xs font-mono text-slate-400 whitespace-nowrap">{role.period}</span>
                </div>
                <div className="text-xs font-medium text-slate-400 mb-3">{role.company}</div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{role.summary}</p>
            </div>
          ))}
        </div>
      </m.div>
    </m.section>
  );
}
