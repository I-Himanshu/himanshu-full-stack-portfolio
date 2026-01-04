
import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import SpotlightCard from './SpotlightCard';
import { ArrowUpRight, Github } from 'lucide-react';
import { logEvent } from '../services/analytics';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Full Stack", "AI/ML", "Web", "Mobile"];
  
  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    logEvent('filter_projects', cat);
  };

  const handleProjectClick = (title: string, link?: string) => {
    if (link) {
      logEvent('click_project', title, { link });
    }
  };

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category?.includes(filter) || p.tags.some(t => t.includes(filter)));

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
           <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-indigo-500"></span>
            Featured Projects
          </h2>
          <p className="text-neutral-400 max-w-lg">
            A selection of projects ranging from AI-powered tools to full-stack web applications.
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                filter === cat 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <SpotlightCard key={idx} className="group flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider mb-1 block">
                  {project.category || 'Project'}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                onClick={() => handleProjectClick(project.title, project.link)}
                className={`text-neutral-500 hover:text-white transition-colors ${!project.link ? 'opacity-0 pointer-events-none' : ''}`}
              >
                <ArrowUpRight size={20} />
              </a>
            </div>
            
            <p className="text-sm text-neutral-400 mb-6 flex-grow leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-4">
               {project.highlights && project.highlights.length > 0 && (
                 <ul className="space-y-1">
                   {project.highlights.slice(0, 2).map((h, i) => (
                     <li key={i} className="text-xs text-neutral-500 flex items-start gap-2">
                       <span className="text-indigo-500/70 mt-0.5">›</span> {h}
                     </li>
                   ))}
                 </ul>
               )}

               <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-800 mt-auto">
                {project.tags.slice(0, 4).map((tag, tIdx) => (
                  <span key={tIdx} className="text-xs font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="text-xs font-mono text-neutral-500 px-2 py-1">+{project.tags.length - 4}</span>
                )}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
      
      <div className="mt-12 text-center">
         <a 
            href="https://github.com/i-himanshu" 
            target="_blank" 
            rel="noreferrer"
            onClick={() => logEvent('click_view_more_github', 'projects')}
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm"
          >
            <Github size={16} />
            <span>View more on GitHub</span>
         </a>
      </div>
    </section>
  );
};

export default Projects;
