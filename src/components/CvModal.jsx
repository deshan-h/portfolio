import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, Printer, X, FileText, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CvModal({ isOpen, onClose }) {
  const iframeRef = useRef(null);
  const cvUrl = `${import.meta.env.BASE_URL}Deshan_Hettiarachchi_CV.pdf`;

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

  const handlePrint = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
      } else {
        const printWindow = window.open(cvUrl, '_blank');
        if (printWindow) {
          printWindow.focus();
          printWindow.print();
        }
      }
    } catch {
      window.open(cvUrl, '_blank');
    }
  };

  if (typeof document === 'undefined' || !isOpen) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 m-auto w-full max-w-5xl h-[88vh] md:h-[90vh] bg-[#151b23] border border-slate-700/80 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 shrink-0 gap-3">
              {/* Title & Badge */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    Deshan Hettiarachchi – CV
                  </h3>
                  <p className="text-xs text-slate-400 hidden sm:block truncate">
                    Full-Stack Software Engineer
                  </p>
                </div>
              </div>

              {/* Action Buttons: Print, Download, Open, Close */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Print Button */}
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all active:scale-95 shadow-sm"
                  title="Print CV"
                  aria-label="Print CV"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                {/* Download Button */}
                <a
                  href={cvUrl}
                  download="Deshan_Hettiarachchi_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all active:scale-95 shadow-sm"
                  title="Download CV PDF"
                  aria-label="Download CV PDF"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                {/* New Tab / External Link */}
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                  title="Open in new tab"
                  aria-label="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 border border-transparent transition-all ml-1"
                  title="Close modal (Esc)"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body / PDF Viewer */}
            <div className="relative flex-1 w-full bg-[#0d1117] overflow-hidden">
              <iframe
                ref={iframeRef}
                src={`${cvUrl}#view=FitH`}
                title="Deshan Hettiarachchi CV PDF"
                className="w-full h-full border-0 bg-[#0d1117]"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
