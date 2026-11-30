import React from 'react';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Education() {
  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.section 
      id="education" 
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Academic Journey</h2>
      </div>
      
      {/* Gradient Border Container */}
      <div className="p-[1px] bg-gradient-to-br from-cyan-500/50 via-slate-800 to-blue-500/50 rounded-3xl group hover:from-cyan-400 hover:to-blue-400 transition-all duration-700 shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
        
        <div className="bg-slate-900 rounded-[23px] p-8 md:p-10 relative overflow-hidden h-full w-full">
          
          <div className="flex flex-col lg:flex-row gap-10 items-start relative z-10">
            
            {/* Text & Academic Details */}
            <div className="flex-1 w-full flex flex-col md:flex-row gap-8 items-start">
              
              {/* Degree Icon */}
              <div className="shrink-0 mt-1">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:border-cyan-400/50 transition-colors duration-500">
                  <FaGraduationCap className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-5 w-full">
                
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 pb-1">
                    Bachelor of Science in Information Technology
                  </h3>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-slate-300 font-medium">
                    <span>SIBA Campus, Kandy</span>
                    <span className="hidden sm:block text-slate-600">•</span>
                    <span className="text-cyan-500/80">October 2023</span>
                  </div>
                </div>

                <div className="pt-4 space-y-4">
                  <div className="text-slate-300 leading-relaxed border-l-2 border-cyan-500/50 pl-4 group-hover:border-cyan-400 transition-colors">
                    <span className="font-bold text-white block mb-1">Degree Classification:</span>
                    <span className="text-slate-300 text-sm md:text-base">Successfully completed the 3-year degree program with a Second Class (Lower Division) and a solid CGPA of 3.13.</span>
                  </div>
                  
                  <div className="text-slate-300 leading-relaxed border-l-2 border-blue-500/50 pl-4 group-hover:border-blue-400 transition-colors">
                    <span className="font-bold text-white block mb-1">Academic Excellence:</span>
                    <span className="text-slate-300 text-sm md:text-base">Achieved 'A' grades in critical technical modules, including Advanced Database Systems, Web Development, and Project Work.</span>
                  </div>

                  <div className="text-slate-300 leading-relaxed border-l-2 border-purple-500/50 pl-4 group-hover:border-purple-400 transition-colors">
                    <span className="font-bold text-white block mb-1">Key Coursework:</span>
                    <span className="text-slate-300 text-sm md:text-base">Software Engineering, Data Structures and Algorithms, Object-Oriented Programming (OOP), and Linux System Administration.</span>
                  </div>

                  <div className="text-slate-300 leading-relaxed border-l-2 border-emerald-500/50 pl-4 group-hover:border-emerald-400 transition-colors">
                    <span className="font-bold text-white block mb-1">Secondary Education:</span>
                    <span className="text-slate-300 text-sm md:text-base">G.C.E. Advanced Level (Technology Stream) — St. Anne's College, Kurunegala</span>
                  </div>
                </div>

                {/* Certifications Sub-section */}
                <div className="pt-6 mt-6 border-t border-slate-800">
                  <h4 className="flex items-center gap-2 text-lg font-bold text-slate-200 mb-4">
                    <FaCertificate className="text-blue-400" />
                    Professional Engineering Training
                  </h4>
                  
                  <div className="max-w-xl">
                    <div className="bg-gradient-to-r from-blue-500/10 via-slate-800/60 to-purple-500/10 border border-blue-500/30 p-4 sm:p-5 rounded-2xl hover:border-blue-400/50 transition-all shadow-md">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h5 className="font-bold text-white text-base">Full-Stack Product Engineering Bootcamp</h5>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">Ongoing</span>
                      </div>
                      <p className="text-sm text-slate-300">STEMLink • Full-Stack Product Engineering (React and Node.js)</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Image Side */}
            <div className="w-full lg:w-4/12 shrink-0 z-10 relative mt-4 lg:mt-0">
               <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-500/40 to-blue-600/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="aspect-[3/4] relative rounded-xl overflow-hidden border border-cyan-500/20 group-hover:border-cyan-400/60 transition-colors shadow-2xl">
                 <img 
                   src={`${import.meta.env.BASE_URL}grad.jpg`}
                   alt="Graduation from SIBA Campus" 
                   loading="lazy"
                   width="600"
                   height="800"
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                 />
                 {/* Fallback overlay text in case image is missing */}
                 <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-900 text-slate-500 text-sm text-center px-4">
                   Save your photo as <br/> public/grad.jpg
                 </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </motion.section>
  );
}
