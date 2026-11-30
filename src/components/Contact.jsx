import React, { useState } from 'react';
import { Mail, Phone, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('deshanhettiarachchi98@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const container = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.section 
      id="contact" 
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="py-20 border-t border-slate-800/50 bg-[#111620]"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base md:text-lg">
            Have a project in mind or want to discuss a role? Reach out by email or through my socials.
          </p>
        </div>

        <div className="bg-[#151b23] border border-slate-800/80 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-300">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/5 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-10 items-center">
            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Contact Information
              </h3>
              
              <a href="tel:+94719989000" className="flex items-center gap-4 p-3 rounded-2xl bg-[#111620]/60 border border-slate-800 hover:border-purple-500/40 hover:bg-purple-500/5 transition-all group/item">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 group-hover/item:scale-105 transition-transform">
                  <Phone className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium mb-0.5">Call Me</div>
                  <div className="text-slate-200 group-hover/item:text-purple-300 transition-colors font-semibold text-base">+94 (71) 998 9000</div>
                </div>
              </a>

              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#111620]/60 border border-slate-800 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all group/item">
                <a href="mailto:deshanhettiarachchi98@gmail.com" className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover/item:scale-105 transition-transform">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-medium mb-0.5">Email Me</div>
                    <div className="text-slate-200 group-hover/item:text-cyan-300 transition-colors font-semibold text-sm sm:text-base truncate">deshanhettiarachchi98@gmail.com</div>
                  </div>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-cyan-500/20 border border-slate-700/80 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all active:scale-95 shadow-sm"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="space-y-6 md:border-l md:border-slate-800/80 md:pl-10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                Social Profiles
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Connect with me on professional networks or message me directly via WhatsApp.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://desh.s.gy/linkedin" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-14 h-14 rounded-2xl bg-[#111620]/80 border border-slate-800 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all group shadow-md"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6 text-slate-400 group-hover:text-purple-400 transition-colors" />
                </a>
                <a 
                  href="https://desh.s.gy/github" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-14 h-14 rounded-2xl bg-[#111620]/80 border border-slate-800 flex items-center justify-center hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all group shadow-md"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-6 h-6 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                </a>
                <a 
                  href="https://desh.s.gy/whatsapp" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-14 h-14 rounded-2xl bg-[#111620]/80 border border-slate-800 flex items-center justify-center hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all group shadow-md"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="w-6 h-6 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
