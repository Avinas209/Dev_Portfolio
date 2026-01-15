
import React from 'react';
import { SKILL_GROUPS } from '../constants';
import { Cpu, Layout, Server, Database } from 'lucide-react';

const BentoSkills: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Introduction Card */}
      <div className="md:col-span-2 bento-card p-8 rounded-2xl flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-heading font-bold mb-4 text-slate-100">Technical Foundation</h3>
          <p className="text-slate-400 max-w-lg mb-6">
            I specialize in building robust, type-safe systems that scale. My approach focuses on 
            <span className="text-cyan-400 font-mono"> predictable state management</span>, 
            <span className="text-cyan-400 font-mono"> low-latency architectures</span>, and 
            <span className="text-cyan-400 font-mono"> developer-centric UI</span>.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
             <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-2">
                <Cpu size={24} className="text-cyan-400" />
             </div>
             <span className="text-[10px] font-mono text-slate-500">ENGINEERING</span>
          </div>
          <div className="flex flex-col items-center">
             <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center justify-center mb-2">
                <Layout size={24} className="text-purple-400" />
             </div>
             <span className="text-[10px] font-mono text-slate-500">ARCHITECTURE</span>
          </div>
        </div>
      </div>

      {/* Skill Modules */}
      {SKILL_GROUPS.map((group, idx) => (
        <div key={idx} className="bento-card p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">{group.category}</h4>
          </div>
          <div className="space-y-4">
            {group.skills.map(skill => (
              <div key={skill.name}>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-300">{skill.name}</span>
                  <span className="text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-500 transition-all duration-1000" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Infrastructure Card (Static visual) */}
      <div className="md:col-span-1 bento-card p-6 rounded-2xl flex flex-col justify-center items-center text-center">
        <Server size={40} className="text-slate-700 mb-4" />
        <h4 className="text-slate-100 font-heading font-semibold">DevOps & Tooling</h4>
        <p className="text-xs text-slate-500 mt-2 font-mono">Kubernetes / Docker / Jenkins / Terraform / Bash</p>
      </div>
    </div>
  );
};

export default BentoSkills;
