import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, Printer, X, FileText, ExternalLink } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import { siteConfig, getCvUrl } from '../../config/site';

export default function CvModal({ isOpen, onClose }) {
  const iframeRef = useRef(null);
  const modalRef = useRef(null);
  const cvUrl = getCvUrl();

  useAccessibleModal({ isOpen, onClose, containerRef: modalRef });

  const handlePrint = () => {
    try {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
      } else {
        const printWindow = window.open(cvUrl, '_blank', 'noopener,noreferrer');
        if (printWindow) {
          printWindow.focus();
          printWindow.print();
        }
      }
    } catch {
      window.open(cvUrl, '_blank', 'noopener,noreferrer');
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          key="cv-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
          <div
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <m.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 m-auto w-full max-w-5xl h-[88vh] md:h-[90vh] bg-[#151b23] border border-slate-700/80 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden focus:outline-none"
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 shrink-0 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <h3 id="cv-modal-title" className="text-sm sm:text-base font-bold text-white truncate">
                    {siteConfig.name} – CV
                  </h3>
                  <p className="text-xs text-slate-400 hidden sm:block truncate">
                    {siteConfig.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all active:scale-95 shadow-sm cursor-pointer"
                  title="Print CV"
                  aria-label="Print CV"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <a
                  href={cvUrl}
                  download={siteConfig.cvFileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all active:scale-95 shadow-sm"
                  title="Download CV PDF"
                  aria-label="Download CV PDF"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                  title="Open in new tab"
                  aria-label="Open CV in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 border border-transparent transition-all ml-1 cursor-pointer"
                  title="Close modal (Esc)"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="md:hidden px-4 py-2 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-300">
              <span>Having trouble scrolling the PDF on mobile?</span>
              <a
                href={cvUrl}
                download={siteConfig.cvFileName}
                className="text-cyan-400 font-semibold underline shrink-0"
              >
                Download PDF
              </a>
            </div>

            <div className="relative flex-1 w-full bg-[#0d1117] overflow-hidden">
              <iframe
                ref={iframeRef}
                src={`${cvUrl}#view=FitH`}
                title={`${siteConfig.name} CV PDF`}
                className="w-full h-full border-0 bg-[#0d1117]"
              />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
