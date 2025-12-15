import React from 'react';
import { STATS, IMAGES } from '../constants';

const StatsIntro: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light relative" id="about">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Image & Intro */}
          <div>
            <div className="relative mb-12">
               <h3 className="text-sm font-bold tracking-widest text-brand-primary uppercase mb-3">
                 The GBA Standard
               </h3>
               <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark mb-6">
                 We build Master Technicians through real-world experience.
               </h2>
               
               {/* 3 Steps - Vertical List (Mimicking reference 'Sustainable Farming' list) */}
               <div className="space-y-8 mt-12">
                  <div className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center font-bold text-brand-dark text-lg group-hover:scale-110 transition-transform">1</div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-brand-dark mb-2">OEM-Aligned Methods</h4>
                      <p className="text-slate-600 leading-relaxed">Training designed by experienced professionals using industry-standard safety, quality, and documentation practices.</p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center font-bold text-brand-dark text-lg group-hover:scale-110 transition-transform">2</div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-brand-dark mb-2">Progressive Pipeline</h4>
                      <p className="text-slate-600 leading-relaxed">A clear career path from Entry-Level Foundations to Master Tech capable of leading repairs and teaching others.</p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center font-bold text-brand-dark text-lg group-hover:scale-110 transition-transform">3</div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-brand-dark mb-2">100% Hands-On</h4>
                      <p className="text-slate-600 leading-relaxed">We don't just teach theory. You will identify, grind, sand, mix, apply, and repair from Day One.</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative h-full min-h-[500px]">
            <img 
              src={IMAGES.technician} 
              alt="Technician repairing blade" 
              className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-2xl"
            />
            {/* Stats Overlay at bottom of image */}
            <div className="absolute -bottom-10 -left-6 bg-white p-8 shadow-xl max-w-sm hidden md:block border-l-4 border-brand-accent">
               <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Success Rate</span>
                    <span className="font-display text-5xl font-bold text-brand-dark">98%</span>
                  </div>
                  <div>
                    <span className="block text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Job Placement</span>
                    <span className="font-display text-5xl font-bold text-brand-dark">High</span>
                  </div>
               </div>
            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-12 border-t border-slate-200">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <span className="block text-sm font-bold text-slate-400 uppercase mb-2">Established 2024</span>
              <div className="font-display text-6xl font-bold text-brand-dark mb-2">{stat.value}</div>
              <div className="text-xl font-bold text-brand-dark">{stat.label}</div>
              <div className="text-slate-500 mt-1">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsIntro;