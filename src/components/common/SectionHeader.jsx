/**
 * Consistent section title + subtitle header with optional right-aligned badge.
 */
export default function SectionHeader({ title, subtitle, badge = null, align = 'left' }) {
  const isCenteredOnMobile = align === 'center-sm-left';

  if (badge) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10">
        <div className="space-y-1.5">
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl">{subtitle}</p>
        </div>
        {badge}
      </div>
    );
  }

  return (
    <div className={`${isCenteredOnMobile ? 'text-center sm:text-left' : ''} space-y-1.5`}>
      <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
      <p
        className={`text-slate-400 text-sm md:text-base max-w-2xl ${
          isCenteredOnMobile ? 'mx-auto sm:mx-0' : ''
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
