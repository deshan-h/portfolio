import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { m } from 'framer-motion';

export default function TeamCarousel({ images, variants }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const isPaused = isHovered || isManuallyPaused;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, images.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <m.div
      variants={variants}
      role="region"
      aria-roledescription="carousel"
      aria-label="Team and milestone highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full lg:w-5/12 xl:w-[46%] relative h-64 md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border border-slate-800/80 shadow-[0_0_40px_rgba(168,85,247,0.15)] group order-1 lg:order-2 lg:sticky lg:top-28"
    >
      {images.map((img, index) => (
        <div
          key={img.src}
          aria-hidden={index !== currentSlide}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            decoding="async"
            width="800"
            height="500"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#111620]/90 via-transparent to-transparent opacity-90 pointer-events-none" />

      <button
        type="button"
        onClick={handlePrev}
        className="opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-slate-900 border border-slate-700/80 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300 flex items-center justify-center backdrop-blur-sm z-10 cursor-pointer"
        aria-label="Previous highlight photo"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        className="opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-slate-900 border border-slate-700/80 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300 flex items-center justify-center backdrop-blur-sm z-10 cursor-pointer"
        aria-label="Next highlight photo"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/80 text-slate-200 border border-slate-700/70 backdrop-blur-md"
          >
            Team &amp; Milestones • {currentSlide + 1}/{images.length}
          </span>
          <button
            type="button"
            onClick={() => setIsManuallyPaused((prev) => !prev)}
            className="w-7 h-7 rounded-full bg-slate-950/80 border border-slate-700/70 text-slate-200 hover:text-cyan-300 flex items-center justify-center backdrop-blur-md cursor-pointer"
            aria-label={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
            title={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {isManuallyPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="flex gap-2 items-center bg-slate-950/70 px-3 py-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentSlide ? 'bg-cyan-400 w-6' : 'bg-slate-500 hover:bg-slate-400 w-2'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </m.div>
  );
}
