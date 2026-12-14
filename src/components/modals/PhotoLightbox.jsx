import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';

export default function PhotoLightbox({
  isOpen,
  onClose,
  src,
  alt = 'Photo preview',
  label = 'Photo preview',
  maxWidthClass = 'max-w-md',
  caption = null
}) {
  const modalRef = useRef(null);
  useAccessibleModal({ isOpen, onClose, containerRef: modalRef });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          key="photo-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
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
            aria-label={label}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative z-10 max-h-[90vh] ${maxWidthClass} w-full rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0d1117] shadow-2xl focus:outline-none flex flex-col`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-slate-950/80 text-slate-200 hover:text-white border border-slate-700/80 hover:border-cyan-400/60 backdrop-blur-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={src}
              alt={alt}
              className="w-full h-auto max-h-[84vh] object-contain"
            />
            {caption && (
              <div className="px-4 py-2.5 bg-[#0d1117] border-t border-slate-800/80 text-xs text-slate-300 font-medium truncate">
                {caption}
              </div>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
