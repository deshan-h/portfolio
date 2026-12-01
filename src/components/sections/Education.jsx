import { useState } from 'react';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';
import { Award, BookOpen, School, ZoomIn } from 'lucide-react';
import { m } from 'framer-motion';
import { coursework, degreeInfo } from '../../data/education';
import PhotoLightbox from '../modals/PhotoLightbox';
import SectionHeader from '../common/SectionHeader';

export default function Education() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const gradPhotoUrl = `${import.meta.env.BASE_URL}grad.webp`;

  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <m.section
      id="education"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="space-y-6 scroll-mt-24"
    >
      <SectionHeader
        title="Education"
        subtitle="Computer science degree, continuous product engineering training, and academic foundations"
      />

      {/* Row 1: Integrated Degree Spotlight Card */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 shadow-lg hover:shadow-[0_0_28px_rgba(6,182,212,0.1)] p-5 sm:p-6 group">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1 min-w-0 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                  <FaGraduationCap className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
                    {degreeInfo.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs sm:text-sm text-slate-300 font-medium">
                    <span>{degreeInfo.institution}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-cyan-400 font-mono text-xs">{degreeInfo.date}</span>
                  </div>
                </div>
              </div>

              <div className="px-3 py-1 rounded-lg bg-[#111620] border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold whitespace-nowrap self-start">
                {degreeInfo.cgpa}
              </div>
            </div>

            <div className="space-y-2.5 border-l-2 border-cyan-500/30 pl-4">
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <Award className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <span className="text-white font-semibold">{degreeInfo.honors}</span> honors across a 3-year BSc program.
                </p>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <BookOpen className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Achieved <span className="text-white font-semibold">&apos;A&apos; grades</span> in {degreeInfo.gradesHighlight}.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1">
                Coursework:
              </span>
              {coursework.map((subject) => (
                <span
                  key={subject}
                  className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-md bg-[#111620] text-slate-200 border border-slate-800 hover:border-cyan-500/30 transition-colors"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 flex justify-center md:justify-end">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="View full graduation photo"
              className="relative w-36 sm:w-40 md:w-[152px] aspect-[2/3] rounded-xl overflow-hidden border border-cyan-500/25 hover:border-cyan-400/70 transition-all duration-300 shadow-lg group/photo cursor-pointer focus:outline-none"
            >
              <img
                src={gradPhotoUrl}
                alt="Graduation from SIBA Campus"
                loading="lazy"
                decoding="async"
                width="960"
                height="1440"
                className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/85 text-cyan-200 border border-cyan-400/40 backdrop-blur-sm">
                  <ZoomIn className="w-3.5 h-3.5" />
                  View
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Clean 2-Card Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-blue-500/40 transition-all duration-300 shadow-lg p-5 flex flex-col justify-between gap-4 group">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <FaCertificate className="w-3.5 h-3.5 text-blue-400" />
                </div>
                <span className="text-xs font-mono text-blue-300 font-semibold">STEMLink</span>
              </div>
              <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 whitespace-nowrap">
                Ongoing
              </span>
            </div>

            <h3 className="font-bold text-white text-base mb-1.5">
              Full-Stack Product Engineering Bootcamp
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Applying clean architecture, REST API design, and production deployment best practices to build complete <span className="text-white font-medium">React and Node.js</span> systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
            <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-[#111620] text-blue-300 border border-slate-800">
              React
            </span>
            <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-[#111620] text-emerald-300 border border-slate-800">
              Node.js
            </span>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-emerald-500/40 transition-all duration-300 shadow-lg p-5 flex flex-col justify-between gap-4 group">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                  <School className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <span className="text-xs font-mono text-emerald-300 font-semibold">Secondary Education</span>
              </div>
            </div>

            <h3 className="font-bold text-white text-base mb-1.5">
              St. Anne&apos;s College, Kurunegala
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Completed G.C.E. Advanced Level in the <span className="text-white font-medium">Technology Stream</span>, building early foundations in engineering technology and applied computing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
            <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-[#111620] text-emerald-300 border border-slate-800">
              G.C.E. A/L (Technology Stream)
            </span>
          </div>
        </div>
      </div>

      <PhotoLightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        src={gradPhotoUrl}
        alt="Graduation from SIBA Campus"
        label="SIBA Campus Graduation Photo"
      />
    </m.section>
  );
}
