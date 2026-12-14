import { useState } from 'react';
import { Mail, Phone, Copy, Check, MapPin, ArrowUpRight, Send } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { m } from 'framer-motion';
import { siteConfig } from '../../config/site';
import { trackClarityEvent } from '../../utils/clarity';
import SectionHeader from '../common/SectionHeader';

// TODO: Add Fiverr profile URL to siteConfig and socialLinks if desired.
const socialLinks = [
  {
    name: 'LinkedIn',
    subtitle: 'Professional profile & network',
    href: siteConfig.linkedinUrl,
    icon: FaLinkedin,
    iconColor: 'text-purple-400',
    bgHover: 'hover:border-purple-500/40 hover:bg-purple-500/5',
    iconBg: 'bg-purple-500/10 border-purple-500/25'
  },
  {
    name: 'GitHub',
    subtitle: 'Repositories & open-source work',
    href: siteConfig.githubUrl,
    icon: FaGithub,
    iconColor: 'text-cyan-400',
    bgHover: 'hover:border-cyan-500/40 hover:bg-cyan-500/5',
    iconBg: 'bg-cyan-500/10 border-cyan-500/25'
  },
  {
    name: 'WhatsApp',
    subtitle: 'Direct & quick messaging',
    href: siteConfig.whatsappUrl,
    icon: FaWhatsapp,
    iconColor: 'text-emerald-400',
    bgHover: 'hover:border-emerald-500/40 hover:bg-emerald-500/5',
    iconBg: 'bg-emerald-500/10 border-emerald-500/25'
  }
];

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('idle');
  const [showComposer, setShowComposer] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = siteConfig.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Copy command failed');
      }
      setCopyStatus('copied');
      trackClarityEvent('email_copied');
    } catch {
      setCopyStatus('failed');
    }

    window.setTimeout(() => setCopyStatus('idle'), 2500);
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const resolvedSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `Hi Deshan,\n\nMy name is ${senderName.trim()}.` : 'Hi Deshan,',
      '',
      message.trim()
    ].join('\n');
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(bodyLines)}`;
    trackClarityEvent('quick_message_submitted');
    window.location.href = mailto;
  };

  const container = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <m.section
      id="contact"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="py-20 border-t border-slate-800/50 bg-[#111620] scroll-mt-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-10">
        <SectionHeader
          title="Let's Work Together"
          subtitle="Have a project in mind or want to discuss a role? Reach out by email or through my socials."
          badge={
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono self-start sm:self-auto whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Open to Full-Time Roles</span>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 shadow-lg p-6 sm:p-8 flex flex-col justify-between group">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  Direct Contact
                </h3>
                <button
                  type="button"
                  onClick={() => setShowComposer((prev) => !prev)}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
                >
                  {showComposer ? 'Hide Message Form' : 'Quick Message'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111620]/85 border border-slate-800/90 hover:border-cyan-500/40 transition-all group/email">
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center shrink-0 group-hover/email:scale-105 transition-transform">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-0.5">Email Me</div>
                    <div className="text-slate-100 group-hover/email:text-cyan-300 transition-colors font-semibold text-sm sm:text-base break-all sm:break-normal">
                      {siteConfig.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 py-2 rounded-lg bg-slate-800/80 hover:bg-cyan-500/20 border border-slate-700/80 hover:border-cyan-500/40 text-slate-200 hover:text-cyan-300 text-xs font-mono font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-all active:scale-95 cursor-pointer self-start sm:self-center"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : copyStatus === 'failed' ? (
                    <span className="text-amber-300">Copy failed</span>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111620]/85 border border-slate-800/90 hover:border-purple-500/40 hover:bg-purple-500/5 transition-all group/phone"
                >
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center shrink-0 group-hover/phone:scale-105 transition-transform">
                    <Phone className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-0.5">Call Me</div>
                    <div className="text-slate-100 group-hover/phone:text-purple-300 transition-colors font-semibold text-sm sm:text-base whitespace-nowrap">
                      {siteConfig.phoneDisplay}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111620]/85 border border-slate-800/90">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-0.5">Location</div>
                    <div className="text-slate-100 font-semibold text-sm sm:text-base">
                      {siteConfig.location}
                    </div>
                  </div>
                </div>
              </div>

              {showComposer && (
                <form
                  onSubmit={handleComposeSubmit}
                  className="p-4 rounded-xl bg-[#111620]/90 border border-cyan-500/30 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      aria-label="Your name"
                      className="w-full px-3 py-2 rounded-lg bg-[#0d1117] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Subject (e.g. Full-Stack Role)"
                      aria-label="Message subject"
                      className="w-full px-3 py-2 rounded-lg bg-[#0d1117] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    aria-label="Message body"
                    className="w-full px-3 py-2 rounded-lg bg-[#0d1117] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none resize-y"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Open in Mail Client</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#151c28]/95 to-[#0f141e]/95 border border-slate-800/90 hover:border-purple-500/40 transition-all duration-300 shadow-lg p-6 sm:p-8 flex flex-col justify-between group">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                Social Profiles
              </h3>

              <div className="space-y-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111620]/85 border border-slate-800/90 ${social.bgHover} transition-all group/link`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${social.iconBg} group-hover/link:scale-105 transition-transform`}>
                          <IconComponent className={`w-5 h-5 ${social.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white">{social.name}</div>
                          <div className="text-xs text-slate-400 truncate">{social.subtitle}</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </m.section>
  );
}
