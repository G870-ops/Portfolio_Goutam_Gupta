import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Palette, Download } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = ({ onOpenAdmin, onOpenBgStudio, canInstallApp, onInstallApp, matrixColor, setMatrixColor, profile }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const logoName = profile?.name ? profile.name.trim().split(' ')[0].toUpperCase() : 'GOUTAM';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className="h-[2px] bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-green transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      <nav
        className={`w-full transition-all duration-300 font-orbitron text-xs ${
          scrolled
            ? 'bg-[#03050a]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-white/[0.04] backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-3 flex justify-between items-center gap-2 sm:gap-4">
          <a href="#hero" className="flex items-center gap-2 group min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyber-cyan/20 to-cyber-pink/20 border border-cyber-cyan/40 flex items-center justify-center text-cyber-cyan font-black text-sm shadow-glow-cyan group-hover:scale-105 transition-transform flex-shrink-0">
              {logoName.charAt(0)}
            </span>
            <span className="text-white font-black text-sm sm:text-lg tracking-wider group-hover:text-cyber-cyan transition-colors truncate">
              {logoName}<span className="text-cyber-cyan">.DEV</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] font-rajdhani text-sm font-semibold tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/[0.07] transition-all"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <button
                onClick={() => setMatrixColor('#00f3ff')}
                aria-label="Cyan Theme"
                className={`w-2.5 h-2.5 rounded-full bg-cyan-400 transition-transform ${
                  matrixColor === '#00f3ff' ? 'scale-125 ring-2 ring-cyan-300/70' : 'opacity-50 hover:opacity-90'
                }`}
              />
              <button
                onClick={() => setMatrixColor('#ff00ff')}
                aria-label="Pink Theme"
                className={`w-2.5 h-2.5 rounded-full bg-pink-500 transition-transform ${
                  matrixColor === '#ff00ff' ? 'scale-125 ring-2 ring-pink-300/70' : 'opacity-50 hover:opacity-90'
                }`}
              />
              <button
                onClick={() => setMatrixColor('#39ff14')}
                aria-label="Green Theme"
                className={`w-2.5 h-2.5 rounded-full bg-green-400 transition-transform ${
                  matrixColor === '#39ff14' ? 'scale-125 ring-2 ring-green-300/70' : 'opacity-50 hover:opacity-90'
                }`}
              />
            </div>

            {canInstallApp && (
              <button
                onClick={onInstallApp}
                aria-label="Install Web App"
                title="Install portfolio as an app"
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-cyber-green/50 bg-cyber-green/10 text-cyber-green hover:bg-cyber-green hover:text-black font-semibold transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">APP</span>
              </button>
            )}

            <button
              onClick={onOpenBgStudio}
              aria-label="Customize Background"
              title="Customize background color, image or video"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-cyber-cyan/40 bg-cyber-cyan/10 text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-semibold transition-all"
            >
              <Palette className="w-3.5 h-3.5" />
              <span className="hidden md:inline">BG</span>
            </button>

            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl border border-cyber-pink/50 bg-cyber-pink/10 text-cyber-pink hover:bg-cyber-pink hover:text-black font-semibold transition-all"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ADMIN</span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden px-4 pb-4 pt-3 border-t border-white/10 bg-[#050814]/95 backdrop-blur-xl space-y-3">
            <div className="grid grid-cols-2 gap-2 font-rajdhani text-sm font-semibold">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-gray-200 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all text-center"
                >
                  {link.label.toUpperCase()}
                </a>
              ))}
            </div>
            <div className="sm:hidden flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10">
              <span className="text-[11px] font-orbitron text-gray-400">MATRIX THEME</span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setMatrixColor('#00f3ff')}
                  aria-label="Cyan Theme"
                  className={`w-3.5 h-3.5 rounded-full bg-cyan-400 transition-transform ${
                    matrixColor === '#00f3ff' ? 'scale-125 ring-2 ring-cyan-300/70' : 'opacity-60'
                  }`}
                />
                <button
                  onClick={() => setMatrixColor('#ff00ff')}
                  aria-label="Pink Theme"
                  className={`w-3.5 h-3.5 rounded-full bg-pink-500 transition-transform ${
                    matrixColor === '#ff00ff' ? 'scale-125 ring-2 ring-pink-300/70' : 'opacity-60'
                  }`}
                />
                <button
                  onClick={() => setMatrixColor('#39ff14')}
                  aria-label="Green Theme"
                  className={`w-3.5 h-3.5 rounded-full bg-green-400 transition-transform ${
                    matrixColor === '#39ff14' ? 'scale-125 ring-2 ring-green-300/70' : 'opacity-60'
                  }`}
                />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
