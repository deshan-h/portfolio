import { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { m, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import logo from '../../assets/nav-avatar.webp';
import { navLinks } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';

export default function Navbar({ onOpenCv }) {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, setActiveSection, isScrolled } = useActiveSection();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const handleScrollClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    if (href === '#about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('#about');
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0d1117]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#111620]/60 backdrop-blur-md border-b border-slate-800/40'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-slate-950 focus:font-semibold focus:text-xs"
      >
        Skip to main content
      </a>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 h-20 flex items-center justify-between gap-4">
        <a
          href="#about"
          onClick={(e) => handleScrollClick(e, '#about')}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-full overflow-hidden bg-[#151c28] ring-1 ring-cyan-400/40 group-hover:ring-cyan-400/90 transition-all shadow-sm">
            <img src={logo} alt={siteConfig.name} width="36" height="36" className="w-full h-full object-cover" />
          </div>
          <span className="text-base sm:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-300 group-hover:from-cyan-300 group-hover:to-blue-400 transition-all tracking-tight">
            {siteConfig.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center p-1 rounded-full bg-[#151c28]/85 border border-slate-800/90 shadow-inner"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollClick(e, link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
                  isActive ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <m.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 rounded-full bg-cyan-500/15 border border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.18)] -z-10"
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex w-9 h-9 rounded-lg bg-[#151c28] hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-white items-center justify-center transition-all"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/40 hover:border-cyan-300 transition-all shadow-sm cursor-pointer active:scale-95"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="lg:hidden text-slate-300 hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-800/60 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <m.div
        style={{ scaleX }}
        className="h-[2px] w-full bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 origin-left"
      />

      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#0d1117]/95 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl"
          >
            <div className="flex flex-col px-6 py-5 space-y-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors block ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-800/80 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenCv?.();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </button>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-800/80 text-slate-200 border border-slate-700 inline-flex items-center gap-2 text-xs font-mono"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
