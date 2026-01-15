
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  id?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, id }) => (
  <div id={id} className="mb-12">
    <div className="flex items-center gap-4 mb-2">
      <h2 className="text-3xl font-heading font-bold text-slate-100">{title}</h2>
      <div className="h-[1px] bg-slate-800 flex-grow"></div>
      <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">v1.0.42</span>
    </div>
    {subtitle && <p className="text-slate-400 font-mono text-sm max-w-2xl">{subtitle}</p>}
  </div>
);

export default SectionHeading;
