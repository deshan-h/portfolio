import { useState, lazy, Suspense } from 'react';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import TechnicalArsenal from './components/sections/TechnicalArsenal';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Achievements from './components/sections/Achievements';
import SocialImpact from './components/sections/SocialImpact';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import BackToTop from './components/common/BackToTop';
import ErrorBoundary from './components/common/ErrorBoundary';
import { trackClarityEvent } from './utils/clarity';

const CvModal = lazy(() => import('./components/modals/CvModal'));

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [hasMountedCv, setHasMountedCv] = useState(false);

  const openCv = () => {
    setHasMountedCv(true);
    setIsCvOpen(true);
    trackClarityEvent('cv_opened');
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#111620] text-slate-200 font-sans selection:bg-purple-500/30">
          <Navbar onOpenCv={openCv} />

          <main
            id="main-content"
            className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full space-y-20 lg:space-y-24"
          >
            <Hero onOpenCv={openCv} />

            <div className="pt-16 border-t border-slate-800/50">
              <TechnicalArsenal />
            </div>

            <div className="pt-16 border-t border-slate-800/50">
              <Experience />
            </div>

            <div className="pt-16 border-t border-slate-800/50">
              <Projects />
            </div>

            <div className="pt-16 border-t border-slate-800/50">
              <Achievements />
            </div>

            <div className="pt-16 border-t border-slate-800/50">
              <SocialImpact />
            </div>

            <div className="pt-16 border-t border-slate-800/50">
              <Education />
            </div>
          </main>

          <div>
            <Contact />
            <Footer />
          </div>

          <BackToTop />

          {hasMountedCv && (
            <ErrorBoundary>
              <Suspense fallback={null}>
                <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
              </Suspense>
            </ErrorBoundary>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
