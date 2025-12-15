import React, { useState } from 'react';
import { CourseLevel } from '../types';
import { ChevronDown, ChevronUp, Clock, Hammer, BookOpen } from 'lucide-react';
import Button from './Button';

interface CourseCardProps {
  level: CourseLevel;
}

const CourseCard: React.FC<CourseCardProps> = ({ level }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white group hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col h-full">
      {/* Image Header */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={level.image} 
          alt={level.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-brand-accent text-brand-dark px-3 py-1 font-bold text-sm tracking-widest uppercase">
          {level.duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="font-display text-2xl font-bold text-brand-dark mb-2">
          {level.title}
        </h3>
        <p className="text-brand-primary font-medium mb-4 italic">
          {level.subtitle}
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          {level.description}
        </p>

        <div className="mt-auto">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between py-3 border-t border-slate-100 text-brand-primary font-semibold hover:text-brand-accent transition-colors"
          >
            <span className="text-sm uppercase tracking-wider">View Full Syllabus</span>
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {/* Expandable Section */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="pt-4 pb-2 space-y-6">
              
              {/* Syllabus List */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-brand-accent">
                  <BookOpen size={18} />
                  <h4 className="font-bold text-sm uppercase tracking-wide text-brand-dark">Key Modules</h4>
                </div>
                <ul className="list-disc list-outside ml-5 space-y-1">
                  {level.syllabus.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-600">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Hands On List */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-brand-accent">
                  <Hammer size={18} />
                  <h4 className="font-bold text-sm uppercase tracking-wide text-brand-dark">Hands-On Labs</h4>
                </div>
                <div className="space-y-3">
                  {level.handsOn.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded border border-slate-100">
                      <p className="text-sm font-bold text-brand-dark">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button variant="dark" className="w-full text-sm py-2">
                  Request Syllabus
                </Button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;