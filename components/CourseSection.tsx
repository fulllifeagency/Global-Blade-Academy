import React from 'react';
import { COURSE_LEVELS } from '../constants';
import CourseCard from './CourseCard';

const CourseSection: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="program">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-brand-accent font-bold tracking-widest uppercase mb-3">The Roadmap</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-dark mb-6">
            5 Levels to Mastery
          </h2>
          <p className="text-slate-600 text-lg">
            Our progressive curriculum ensures you master every aspect of blade repair before moving to the next challenge.
          </p>
        </div>

        {/* Grid Layout - 2 columns on tablet, 3 on large desktop. 
            Level 4 and 5 might need centering or a different layout if strictly 5 items.
            Let's use a responsive grid that flows naturally.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSE_LEVELS.map((level) => (
            <div key={level.id} className="flex">
               <CourseCard level={level} />
            </div>
          ))}
          
          {/* Call to Action Card (filling the 6th slot for 3-column grid symmetry) */}
          <div className="bg-brand-dark flex flex-col items-center justify-center p-8 text-center h-full min-h-[400px]">
            <h3 className="font-display text-3xl font-bold text-white mb-4">
              Custom Enterprise Solutions?
            </h3>
            <p className="text-slate-400 mb-8 max-w-xs">
              We offer tailored training pipelines for service companies and operators.
            </p>
            <button className="text-brand-accent border-b-2 border-brand-accent pb-1 font-bold hover:text-white hover:border-white transition-colors">
              Contact for Enterprise
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CourseSection;