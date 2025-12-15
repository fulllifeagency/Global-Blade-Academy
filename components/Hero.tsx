import React from 'react';
import { IMAGES } from '../constants';
import Button from './Button';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Wind Farm" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for text readability - mimicking the reference's dark aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
            Empowering Technicians <br />
            with <span className="text-brand-accent">World-Class</span> <br />
            Blade Repair
          </h1>
          
          <p className="text-slate-200 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
            Unlock your potential with a comprehensive 5-level training program tailored for the modern wind industry. From foundations to master instructor.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary">
              View Syllabus
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-dark">
              Talk to an Advisor
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};

export default Hero;