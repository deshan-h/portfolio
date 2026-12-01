import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { m } from 'framer-motion';
import logo from '../../assets/logo.webp';
import { navLinks } from '../../config/navigation';
import { siteConfig } from '../../config/site';

export default function Footer() {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <m.footer
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="border-t border-slate-800/70 bg-[#0d1117] py-8"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 md:pr-20 lg:pr-24 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="text-slate-400 font-medium text-sm">Developed By</span>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-slate-700/80 bg-[#151c28]">
              <img src={logo} alt="DESH Logo" width="16" height="16" className="w-4 h-4 object-contain" />
              <span className="font-bold text-white tracking-wider text-xs font-mono">
                {siteConfig.brandShort}
              </span>
            </div>
          </div>
          <span className="hidden sm:inline text-slate-700" aria-hidden="true">•</span>
          <p className="text-slate-400 text-xs">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            className="p-2 rounded-lg text-slate-400 hover:text-purple-400 hover:bg-slate-800/60 transition-all"
            aria-label="Phone"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-all"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-purple-400 hover:bg-slate-800/60 transition-all"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-all"
            aria-label="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800/60 transition-all"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </m.footer>
  );
}
