import React from 'react';
import { IMAGES } from '../constants';
import Button from './Button';

const Features: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Full width background Image */}
      <div className="absolute inset-0 z-0">
        <img src={IMAGES.blades} alt="Field operations" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brand-dark/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            <div>
               <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                 Start your journey to becoming a <span className="text-brand-accent">certified expert</span> today.
               </h2>
               <Button variant="primary">
                 Download Full Brochure
               </Button>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-sm">
               <h3 className="text-white font-display text-2xl font-bold mb-6">Who This Is For</h3>
               <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                     <span className="w-2 h-2 mt-2 bg-brand-accent rounded-full"></span>
                     <div>
                        <strong className="block text-white text-lg">New Technicians</strong>
                        <p className="text-slate-400 text-sm">Entering the wind industry looking for a solid foundation.</p>
                     </div>
                  </li>
                  <li className="flex items-start gap-4">
                     <span className="w-2 h-2 mt-2 bg-brand-accent rounded-full"></span>
                     <div>
                        <strong className="block text-white text-lg">Existing Techs</strong>
                        <p className="text-slate-400 text-sm">Ready to upskill, specialize, and increase earning potential.</p>
                     </div>
                  </li>
                  <li className="flex items-start gap-4">
                     <span className="w-2 h-2 mt-2 bg-brand-accent rounded-full"></span>
                     <div>
                        <strong className="block text-white text-lg">Service Companies</strong>
                        <p className="text-slate-400 text-sm">Wanting a standardized training pipeline for consistent quality.</p>
                     </div>
                  </li>
               </ul>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Features;