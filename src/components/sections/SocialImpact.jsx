import { useEffect, useRef } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { m, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { socialImpactCards } from '../../data/socialImpact';
import SectionHeader from '../common/SectionHeader';

function AnimatedCounter({ to }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration: 2.2, ease: 'easeOut' });
      return controls.stop;
    }
    return undefined;
  }, [isInView, count, to]);

  return <m.span ref={ref}>{rounded}</m.span>;
}

export default function SocialImpact() {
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
      id="social-impact"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="space-y-10 scroll-mt-24"
    >
      <m.div variants={item}>
        <SectionHeader
          title="Community Impact"
          subtitle="Sharing practical engineering knowledge, tutorials, and free educational resources with the local IT community."
        />
      </m.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {socialImpactCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <m.div
              key={card.id}
              variants={item}
              className={`h-full ${card.colSpanClass || ''} relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 ${card.borderHover} transition-all duration-300 shadow-lg ${card.shadowHover} p-6 flex flex-col justify-between group`}
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.accentLine} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
              <IconComponent
                aria-hidden="true"
                className={`absolute -bottom-8 -right-8 w-40 h-40 ${card.watermarkClass} group-hover:scale-110 transition-transform duration-700 pointer-events-none`}
              />

              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${card.iconBoxClass}`}>
                      <IconComponent className={`w-5 h-5 ${card.iconClass}`} style={card.iconStyle} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{card.roleTitle}</h3>
                      <span className={`text-xs font-mono ${card.handleClass}`}>{card.handle}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-[#111620] text-slate-300 border border-slate-800">
                    {card.platform}
                  </span>
                </div>

                <div className="mb-4">
                  {card.staticMetric ? (
                    <div className="text-3xl md:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight">
                      {card.staticMetric}
                    </div>
                  ) : (
                    <div className="text-3xl md:text-4xl font-extrabold font-mono text-white tabular-nums tracking-tight">
                      <AnimatedCounter to={card.counterTo} />
                      {card.metricSuffix && (
                        <span className={card.metricSuffixClass || 'text-pink-400'}>{card.metricSuffix}</span>
                      )}
                    </div>
                  )}
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-slate-400 mt-1">
                    {card.metricLabel}
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">{card.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">{card.footerNote}</span>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${card.ctaClass} transition-colors group/btn`}
                >
                  <span>{card.ctaLabel}</span>
                  <FaArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </m.div>
          );
        })}
      </div>
    </m.section>
  );
}
