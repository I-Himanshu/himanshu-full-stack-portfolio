
import React from 'react';
import { SKILLS } from '../constants';
import SpotlightCard from './SpotlightCard';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 sm:px-12 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
        <span className="w-8 h-[1px] bg-indigo-500"></span>
        Technical Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((category, idx) => (
          <SpotlightCard key={idx} className="h-full flex flex-col">
            <h3 className="text-lg font-medium text-white mb-4 pb-3 border-b border-neutral-800">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-neutral-800 text-neutral-300 border border-neutral-700/50 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
};

export default Skills;
