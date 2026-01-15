
import React, { useState } from 'react';
import { Project } from '../types';
import { ChevronRight, Github, ExternalLink, Box } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bento-card rounded-xl overflow-hidden flex flex-col group h-full">
      <div className="relative h-48 overflow-hidden border-b border-slate-800">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          {project.techStack.slice(0, 2).map(tag => (
            <span key={tag} className="px-2 py-1 bg-black/60 border border-slate-700 text-[10px] font-mono text-cyan-400 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] text-slate-500 tracking-tighter">[{project.id}]</span>
          <div className="flex gap-4">
             <a href={project.githubUrl} className="text-slate-500 hover:text-cyan-400 transition-colors"><Github size={16} /></a>
             <a href={project.liveUrl} className="text-slate-500 hover:text-cyan-400 transition-colors"><ExternalLink size={16} /></a>
          </div>
        </div>
        
        <h3 className="text-xl font-heading font-bold text-slate-100 mb-3">{project.title}</h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2">{project.description}</p>

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 text-xs font-mono text-cyan-500 hover:underline mb-4"
        >
          {isExpanded ? 'COLLECT_DETAILS' : 'EXPAND_ARCHITECTURE'} <ChevronRight size={14} className={isExpanded ? 'rotate-90' : ''} />
        </button>

        {isExpanded && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="p-3 bg-black/30 border border-slate-800 rounded">
              <span className="block text-[10px] font-mono text-slate-500 mb-1 uppercase">Problem</span>
              <p className="text-xs text-slate-300 leading-relaxed italic">"{project.problem}"</p>
            </div>
            <div className="p-3 bg-black/30 border border-slate-800 rounded">
              <span className="block text-[10px] font-mono text-slate-500 mb-1 uppercase">Stack Architecture</span>
              <p className="text-xs text-slate-300 leading-relaxed">{project.architecture}</p>
            </div>
          </div>
        )}
      </div>

      <div className="px-6 py-4 border-t border-slate-800 flex flex-wrap gap-2 mt-auto">
        {project.techStack.map(tech => (
          <span key={tech} className="text-[10px] font-mono text-slate-400 px-2 py-0.5 border border-slate-800 rounded bg-slate-900/50">
            #{tech.toLowerCase()}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
