
import React, { useState, useEffect } from 'react';
import { NAV_LINKS, PROJECTS } from './constants';
import TerminalButton from './components/TerminalButton';
import ProjectCard from './components/ProjectCard';
import SectionHeading from './components/SectionHeading';
import BentoSkills from './components/BentoSkills';
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail, Terminal, Send, Download } from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d1117]/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={scrollToTop}>
            <div className="w-8 h-8 bg-cyan-500 flex items-center justify-center rounded text-black font-bold group-hover:rotate-12 transition-transform">AV</div>
            <span className="font-mono text-sm tracking-tighter text-slate-100 hidden sm:block">AVINASH.IO</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-mono text-xs text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-widest"
              >
                {link.label}
              </a>
            ))}
            <TerminalButton 
              href="#contact" 
              onClick={(e: any) => handleNavClick(e, '#contact')} 
              variant="primary" 
              className="text-xs"
            >
              INIT_CHAT
            </TerminalButton>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-100 p-2 hover:bg-slate-800 rounded-lg transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0d1117] flex flex-col items-center justify-center gap-8 p-6 md:hidden animate-in fade-in duration-200">
          {NAV_LINKS.map(link => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-2xl font-heading font-bold text-slate-100 hover:text-cyan-400"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a 
            src="/resume.pdf" 
            download 
            className="flex items-center gap-2 font-mono text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <Download size={18} /> FETCH_RESUME.PDF
          </a>
          <div className="flex gap-6 mt-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><Github size={24} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><Linkedin size={24} /></a>
            <a href="mailto:engineering@avinash.io" className="text-slate-400 hover:text-cyan-400 transition-colors"><Mail size={24} /></a>
          </div>
          <TerminalButton 
            href="#contact" 
            onClick={(e: any) => handleNavClick(e, '#contact')} 
            variant="primary" 
            className="mt-4"
          >
            INIT_CHAT
          </TerminalButton>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="pt-48 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded font-mono text-[10px] text-cyan-400 uppercase tracking-widest">Available for hire</span>
              <div className="h-[1px] w-12 bg-slate-800"></div>
              <span className="font-mono text-[10px] text-slate-500">BUILD: v2.5.0-STABLE</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-100 mb-8 leading-[1.1]">
              Architecting high-performance <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                distributed systems.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 font-mono mb-10 leading-relaxed max-w-2xl">
              I am Avinash, a Senior Software Engineer specializing in scalable full-stack architectures. 
              I build web engines that prioritize <span className="text-slate-200">stability</span>, 
              <span className="text-slate-200"> concurrency</span>, and <span className="text-slate-200">developer experience</span>.
            </p>

            <div className="flex flex-wrap gap-4">
              <TerminalButton href="#projects" onClick={(e: any) => handleNavClick(e, '#projects')} variant="primary">VIEW_DEPLOYMENTS</TerminalButton>
              <TerminalButton href="/resume.pdf" target="_blank" variant="secondary" className="group">
                <Download size={16} className="group-hover:translate-y-0.5 transition-transform" /> FETCH_RESUME
              </TerminalButton>
              <TerminalButton href="https://github.com/avinas209" target="_blank" variant="secondary">GET_SOURCE_CODE</TerminalButton>
            </div>
          </div>
        </div>

        {/* System Dashboard Peek (Abstract) */}
        <div className="mt-24 max-w-7xl mx-auto border border-slate-800 rounded-xl overflow-hidden bg-black/40 backdrop-blur-sm shadow-2xl">
          <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">system_monitor.sh</span>
            <div className="w-4 h-4"></div>
          </div>
          <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Uptime</span>
              <p className="text-xl font-mono text-cyan-400">99.98%</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Latency</span>
              <p className="text-xl font-mono text-cyan-400">14ms</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Commits</span>
              <p className="text-xl font-mono text-cyan-400">3.4k+</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <p className="text-xl font-mono text-green-400">NOMINAL</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-[#0f172a]/20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="System Modules" 
            subtitle="My core technical toolkit, refined over 6+ years of shipping commercial systems." 
          />
          <BentoSkills />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Deployments" 
            subtitle="Case studies on engineering challenges, architecture decisions, and real-world impact." 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="mt-16 flex justify-center">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-mono text-sm text-slate-500 hover:text-cyan-400 group transition-colors">
              VIEW_ALL_REPOSITORIES 
              <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 border-t border-slate-900 bg-black/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <SectionHeading 
              title="Connect" 
              subtitle="Interested in building something durable? Let's discuss your system requirements." 
            />
            <div className="space-y-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-cyan-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-slate-100 font-semibold">Direct Communication</h4>
                  <p className="text-slate-400 font-mono text-sm">engineering@avinash.io</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-cyan-400">
                  <Terminal size={24} />
                </div>
                <div>
                  <h4 className="text-slate-100 font-semibold">Social Root</h4>
                  <div className="flex gap-4 mt-2">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors underline text-sm font-mono">GITHUB</a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors underline text-sm font-mono">LINKEDIN</a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors underline text-sm font-mono">TWITTER</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-card p-8 rounded-2xl relative">
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-slate-700">CONFIG_MODE: ACTIVE</div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">User.identify()</label>
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full bg-[#0d1117] border border-slate-800 rounded-md p-3 text-slate-100 font-mono text-sm focus:border-cyan-500 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">User.endpoint()</label>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-[#0d1117] border border-slate-800 rounded-md p-3 text-slate-100 font-mono text-sm focus:border-cyan-500 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">Payload.content()</label>
                <textarea 
                  rows={4} 
                  placeholder="Message payload..."
                  className="w-full bg-[#0d1117] border border-slate-800 rounded-md p-3 text-slate-100 font-mono text-sm focus:border-cyan-500 outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-cyan-500 text-black font-bold py-3 rounded-md flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors font-mono uppercase text-sm">
                <Send size={16} /> PUSH_TO_PROD
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-slate-500 font-mono text-[10px] uppercase tracking-widest">
            <span>© 2024 Avinash</span>
            <div className="w-1 h-1 bg-slate-800 rounded-full"></div>
            <span>Built with React + Tailwind + TS</span>
          </div>
          <div className="flex gap-8">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors"><Github size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors"><Linkedin size={18} /></a>
            <a href="mailto:engineering@avinash.io" className="text-slate-500 hover:text-slate-300 transition-colors"><Mail size={18} /></a>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">System Status: Nominal</span>
          </div>
        </div>
      </footer>

      {/* Background Decor (Subtle Grid) */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#38bdf8 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
      </div>
    </div>
  );
};

export default App;
