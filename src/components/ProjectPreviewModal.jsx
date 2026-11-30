import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, RotateCw, Monitor, Smartphone, Lock, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectPreviewModal({ project, onClose }) {
  const [device, setDevice] = useState('desktop'); // 'desktop' | 'mobile'
  const [isLoading, setIsLoading] = useState(true);
  const iframeRef = useRef(null);

  const isOpen = Boolean(project && project.liveDemoUrl);
  const liveUrl = project?.liveDemoUrl || '';

  // Reset loading state and device when project changes
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setDevice('desktop');
    }
  }, [project, isOpen]);

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleRefresh = () => {
    setIsLoading(true);
    if (iframeRef.current) {
      iframeRef.current.src = liveUrl;
    }
  };

  if (typeof document === 'undefined' || !isOpen) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 m-auto w-full max-w-6xl h-[92vh] bg-[#151b23] border border-slate-700/80 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
          >
            {/* Browser Top Navigation Bar */}
            <div className="px-4 py-3 bg-[#0d1117] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              {/* Window Controls (Mac style) & Title */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-xs font-semibold text-slate-300 hidden sm:inline truncate max-w-[200px]">
                  {project?.title}
                </span>
              </div>

              {/* Fake Browser Address Bar */}
              <div className="flex-1 max-w-md mx-auto hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
                <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate text-slate-300 font-mono text-[11px]">{liveUrl}</span>
              </div>

              {/* Device View Switcher & Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Desktop / Mobile Toggle */}
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                  <button
                    onClick={() => setDevice('desktop')}
                    className={`p-1.5 rounded-md text-xs font-medium transition-all ${
                      device === 'desktop'
                        ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title="Desktop View"
                    aria-label="Desktop View"
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDevice('mobile')}
                    className={`p-1.5 rounded-md text-xs font-medium transition-all ${
                      device === 'mobile'
                        ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title="Mobile View (390px)"
                    aria-label="Mobile View"
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>

                {/* Refresh */}
                <button
                  onClick={handleRefresh}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                  title="Reload Preview"
                  aria-label="Reload Preview"
                >
                  <RotateCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
                </button>

                {/* Open in new tab */}
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-sm"
                  title="Open live website in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Site</span>
                </a>

                {/* Close */}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 border border-transparent transition-all ml-1"
                  title="Close Preview (Esc)"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Browser Body / Iframe Container */}
            <div className="relative flex-1 w-full bg-[#0a0d13] overflow-auto flex items-center justify-center p-2 sm:p-4">
              {/* Loading Indicator */}
              {isLoading && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0d13]/90 gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin"></div>
                  <span className="text-xs text-slate-400 font-medium">Connecting to live demo...</span>
                </div>
              )}

              {/* Iframe View */}
              <div
                className={`transition-all duration-300 h-full flex flex-col ${
                  device === 'mobile'
                    ? 'w-[390px] max-w-full rounded-[36px] border-[8px] border-slate-800 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden bg-black'
                    : 'w-full rounded-lg overflow-hidden'
                }`}
              >
                {/* Mobile top notch */}
                {device === 'mobile' && (
                  <div className="h-6 bg-slate-800 shrink-0 flex items-center justify-center">
                    <div className="w-20 h-3 bg-black rounded-full"></div>
                  </div>
                )}

                <iframe
                  ref={iframeRef}
                  src={liveUrl}
                  title={`${project?.title} Live Preview`}
                  onLoad={() => setIsLoading(false)}
                  className="w-full flex-1 border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />

                {/* Mobile bottom home indicator */}
                {device === 'mobile' && (
                  <div className="h-4 bg-slate-800 shrink-0 flex items-center justify-center">
                    <div className="w-28 h-1 bg-slate-600 rounded-full"></div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Info Footer */}
            <div className="px-4 py-2 bg-[#0d1117] border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="truncate">
                Interacting with live instance ({project?.tech?.slice(0, 3).join(', ')})
              </span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 underline font-medium shrink-0 ml-2"
              >
                External link not embedding? Click here
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
