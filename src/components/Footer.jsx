import React from 'react';
import { ShieldCheck, Cpu } from 'lucide-react';

const Footer = ({ onOpenAdmin, profile }) => {
  const brandName = profile?.name ? profile.name.trim().toUpperCase() : 'GOUTAM GUPTA';

  return (
    <footer className="mt-14 sm:mt-20 border-t border-white/10 bg-[#020308]/90 backdrop-blur-xl py-10 pb-24 sm:pb-14 px-4 font-orbitron text-xs text-gray-400 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-white font-bold tracking-wider mb-1">
            © {new Date().getFullYear()} {brandName} • FULL-STACK ENGINEER
          </p>
          <p className="text-xs text-gray-400 font-rajdhani">
            Kalyani Government Engineering College (KGEC) • Purulia Polytechnic
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-cyber-green/30 text-cyber-green text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>SYSTEM: ONLINE • VERIFIED PORTFOLIO</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cyber-pink/40 bg-cyber-pink/10 text-cyber-pink hover:bg-cyber-pink hover:text-black transition-all"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>SYS_ADMIN</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
