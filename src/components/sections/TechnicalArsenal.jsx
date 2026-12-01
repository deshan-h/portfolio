import { m } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import SectionHeader from '../common/SectionHeader';

export default function TechnicalArsenal() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const tile = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="skills" className="space-y-10 scroll-mt-24">
      <SectionHeader
        title="Skills"
        subtitle="Technologies I use to build web platforms and systems."
        align="center-sm-left"
      />

      <m.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
      >
        {skillCategories.map((category) => {
          const CategoryIcon = category.icon;
          return (
            <m.div
              key={category.title}
              variants={tile}
              className={`${category.colClass} h-full flex flex-col relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#151c28]/90 to-[#0e131d]/95 backdrop-blur-md border border-slate-800/80 p-5 sm:p-6 group transition-all duration-300 hover:border-slate-700/80 ${category.glow}`}
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.topGradient} opacity-30 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className={`absolute -right-6 -bottom-6 w-32 h-32 rounded-full ${category.bg} blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none`} />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${category.bg} ${category.color} border ${category.border} shadow-inner group-hover:scale-105 transition-transform duration-300`}>
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors">
                    {category.title}
                  </h3>
                </div>

                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800/60 text-slate-300 border border-slate-700/50">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                {category.skills.map((skill) => {
                  const IconComponent = skill.icon;
                  return (
                    <span
                      key={skill.name}
                      className={`px-3 py-1.5 text-xs font-medium rounded-xl border hover:border-slate-500 hover:text-white hover:bg-slate-800/90 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex items-center gap-2 group/chip shadow-sm ${
                        skill.core
                          ? 'bg-[#161f30] text-white border-slate-700/80'
                          : 'bg-[#111722]/85 text-slate-300 border-slate-800/80'
                      }`}
                    >
                      <IconComponent className={`w-4 h-4 ${skill.color} shrink-0 transition-transform duration-200 group-hover/chip:scale-115`} />
                      <span className="tracking-wide">{skill.name}</span>
                    </span>
                  );
                })}
              </div>
            </m.div>
          );
        })}
      </m.div>
    </section>
  );
}
