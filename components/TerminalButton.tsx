
import React from 'react';

interface TerminalButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  target?: string;
}

const TerminalButton: React.FC<TerminalButtonProps> = ({ 
  children, 
  onClick, 
  href, 
  variant = 'primary',
  className = '',
  target
}) => {
  const baseStyles = "font-mono px-6 py-2 rounded-md border flex items-center gap-2 transition-all duration-200";
  const variants = {
    primary: "bg-[#38bdf8]/10 border-[#38bdf8] text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#0d1117] shadow-[0_0_10px_rgba(56,189,248,0.2)]",
    secondary: "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-400"
  };

  const content = (
    <>
      <span className="opacity-70">&gt;</span>
      {children}
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        onClick={onClick}
        target={target}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
};

export default TerminalButton;
