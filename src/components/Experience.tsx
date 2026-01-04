
import React from 'react';
import { EXPERIENCE, EDUCATION, ACHIEVEMENTS } from '../constants';
import { GraduationCap, Briefcase, Users, Laptop } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const Experience: React.FC = () => {
  const getIconForType = (type: string) => {
    switch (type) {
      case 'full-time': return <Briefcase size={16} className="text-white" />;
      case 'internship': return <Laptop size={16} className="text-white" />;
      case 'volunteering': return <Users size={16} className="text-white" />;
      default: return <Briefcase size={16} className="text-white" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-indigo-600 text-white';
      case 'internship': return 'bg-emerald-600 text-white';
      case 'volunteering': return 'bg-amber-600 text-white';
      case 'virtual': return 'bg-neutral-700 text-neutral-300';
      default: return 'bg-neutral-700 text-white';
    }
  };

  const getLabelForType = (type: string) => {
    switch (type) {
      case 'full-time': return 'Full Time';
      case 'internship': return 'Paid Internship';
      case 'volunteering': return 'Community';
      case 'virtual': return 'Virtual Internship';
      default: return 'Experience';
    }
  };

  return (
    <section id="experience" className="py-24 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Work Experience */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-700">
            <span className="w-8 h-[1px] bg-indigo-500"></span>
            Experience
          </h2>

          <div className="space-y-12 border-l border-neutral-800 pl-8 relative">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="relative group animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
                {/* Timeline Dot */}
                <div className={`absolute -left-[43px] top-1 p-2 rounded-full border border-neutral-900 shadow-xl transition-all duration-300 group-hover:scale-110 ${
                  exp.type === 'full-time' ? 'bg-indigo-600' : 
                  exp.type === 'internship' ? 'bg-emerald-600' : 'bg-neutral-800'
                }`}>
                  {getIconForType(exp.type)}
                </div>

                <div className="mb-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{exp.role}</h3>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${getBadgeColor(exp.type)}`}>
                      {getLabelForType(exp.type)}
                    </span>
                  </div>
                  <span className="text-sm font-mono text-neutral-500 whitespace-nowrap">{exp.period}</span>
                </div>
                
                <div className="mb-4">
                  <h4 className="text-neutral-300 font-medium">{exp.company}</h4>
                  <p className="text-xs text-neutral-500">{exp.location}</p>
                </div>

                <p className="text-neutral-400 mb-4 text-sm leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-400">
                      <span className="text-indigo-500 mt-1.5 text-[10px]">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Achievements Column */}
        <div className="lg:w-1/3 space-y-12">
           <div className="sticky top-24">
             {/* Education Section */}
             <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-700">
                  <span className="w-8 h-[1px] bg-indigo-500"></span>
                  Education
                </h2>
                <div className="space-y-6">
                  {EDUCATION.map((edu, idx) => (
                    <SpotlightCard key={idx} className="border-l-2 border-l-indigo-500/30 pl-4 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
                       <div className="flex items-start gap-3 mb-2">
                         <div className="bg-neutral-800 p-1.5 rounded-md text-indigo-400">
                           <GraduationCap size={16} />
                         </div>
                         <div>
                            <h3 className="font-semibold text-white text-sm leading-tight">{edu.institution}</h3>
                            <p className="text-neutral-400 text-xs mt-1 font-medium">{edu.degree}</p>
                         </div>
                       </div>
                       <div className="flex justify-between items-center text-[10px] text-neutral-500 mt-3 pt-3 border-t border-neutral-800/50">
                         <span>{edu.location}</span>
                         <span className="font-mono text-neutral-400">{edu.period}</span>
                       </div>
                    </SpotlightCard>
                  ))}
                </div>
             </div>

             {/* Achievements Section */}
             <div>
                <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-700 delay-100">
                  <span className="w-8 h-[1px] bg-indigo-500"></span>
                  Achievements
                </h2>
                <div className="space-y-4">
                   {ACHIEVEMENTS.map((ach, idx) => (
                     <div key={idx} className="flex gap-3 items-start group animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                       <span className="font-mono text-indigo-500/50 text-xs pt-1">0{idx + 1}</span>
                       <p className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors leading-snug">
                         {ach}
                       </p>
                     </div>
                   ))}
                </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
