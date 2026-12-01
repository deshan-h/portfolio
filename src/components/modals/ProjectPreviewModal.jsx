import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, RotateCw, Monitor, Smartphone, Lock, AlertCircle } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';

function ProjectPreviewContent({ project, onClose }) {
  const [device, setDevice] = useState('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [isSlowOrBlocked, setIsSlowOrBlocked] = useState(false);
  const iframeRef = useRef(null);
  const modalRef = useRef(null);
  const liveUrl = project.liveDemoUrl;

  useAccessibleModal({ isOpen: true, onClose, containerRef: modalRef });

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = window.setTimeout(() => {
      setIsSlowOrBlocked(true);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  const handleRefresh = () => {
    setIsLoading(true);
    setIsSlowOrBlocked(false);
    if (iframeRef.current) {
      iframeRef.current.src = liveUrl;
    }
  };

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        aria-hidden="true"
      />

      <m.div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative z-10 m-auto w-full max-w-6xl h-[92vh] bg-[#151b23] border border-slate-700/80 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden focus:outline-none"
      >
        <div className="px-4 py-3 bg-[#0d1117] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <span id="preview-modal-title" className="text-xs font-semibold text-slate-300 hidden sm:inline truncate max-w-[240px]">
              {project.title}
            </span>
          </div>

          <div className="flex-1 max-w-md mx-auto hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate text-slate-300 font-mono text-[11px]">{liveUrl}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setDevice('desktop')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  device === 'desktop'
                    ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Desktop View"
                aria-label="Desktop View"
                aria-pressed={device === 'desktop'}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDevice('mobile')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  device === 'mobile'
                    ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Mobile View (390px)"
                aria-label="Mobile View"
                aria-pressed={device === 'mobile'}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              title="Reload Preview"
              aria-label="Reload Preview"
            >
              <RotateCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
            </button>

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

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 border border-transparent transition-all ml-1 cursor-pointer"
              title="Close Preview (Esc)"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 w-full bg-[#0a0d13] overflow-auto flex items-center justify-center p-2 sm:p-4">
          {isLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0d13]/90 gap-3 px-4 text-center">
              <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin"></div>
              <span className="text-xs text-slate-300 font-medium">Connecting to live demo...</span>
              {isSlowOrBlocked && (
                <div className="mt-2 max-w-sm rounded-xl bg-slate-900/90 border border-slate-700/80 p-3 space-y-2">
                  <p className="text-xs text-slate-300 flex items-center justify-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Some external apps block embedded iframes.</span>
                  </p>
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live Site Directly</span>
                  </a>
                </div>
              )}
            </div>
          )}

          <div
            className={`transition-all duration-300 h-full flex flex-col ${
              device === 'mobile'
                ? 'w-[390px] max-w-full rounded-[36px] border-[8px] border-slate-800 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden bg-black'
                : 'w-full rounded-lg overflow-hidden'
            }`}
          >
            {device === 'mobile' && (
              <div className="h-6 bg-slate-800 shrink-0 flex items-center justify-center">
                <div className="w-20 h-3 bg-black rounded-full"></div>
              </div>
            )}

            <iframe
              ref={iframeRef}
              src={liveUrl}
              title={`${project.title} Live Preview`}
              onLoad={() => {
                setIsLoading(false);
                setIsSlowOrBlocked(false);
              }}
              className="w-full flex-1 border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />

            {device === 'mobile' && (
              <div className="h-4 bg-slate-800 shrink-0 flex items-center justify-center">
                <div className="w-28 h-1 bg-slate-600 rounded-full"></div>
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-2 bg-[#0d1117] border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <span className="truncate">
            Interacting with live instance ({project.tech?.slice(0, 3).join(', ')})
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
      </m.div>
    </m.div>
  );
}

export default function ProjectPreviewModal({ project, onClose }) {
  const isOpen = Boolean(project && project.liveDemoUrl);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <ProjectPreviewContent
          key={project.title}
          project={project}
          onClose={onClose}
        />
      )}
    </AnimatePresence>,
    document.body
  );
}
