import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialImpact from './components/SocialImpact';
import TechnicalArsenal from './components/TechnicalArsenal';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-[#111620] text-slate-200 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full space-y-32">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Hero />
        </div>
        
        <div>
          <TechnicalArsenal />
        </div>

        <div>
          <Experience />
        </div>

        <div className="mt-8 pt-4 border-t border-slate-800/50">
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
    </div>
  );
}
