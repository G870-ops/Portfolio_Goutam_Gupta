import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Download, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import profileImage from '../assets/profile.jpg';

const titles = [
  'Full-Stack MERN Developer',
  'System Architect',
  'Android App Engineer',
  'API & Cloud Specialist',
];

const Hero = ({ onHireClick, onResumeClick, profile: propProfile }) => {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_profile');
      return saved ? JSON.parse(saved) : null;
    } catch (_) {
      return null;
    }
  });

  useEffect(() => {
    if (propProfile) {
      setProfile(propProfile);
    }
  }, [propProfile]);

  useEffect(() => {
    const handleProfileUpdate = () => {
      try {
        const saved = localStorage.getItem('portfolio_profile');
        if (saved) setProfile(JSON.parse(saved));
      } catch (_) {}
    };
    window.addEventListener('portfolio_profile_updated', handleProfileUpdate);
    return () => window.removeEventListener('portfolio_profile_updated', handleProfileUpdate);
  }, []);

  const displayName = profile?.name || 'Goutam Gupta';
  const displayBio = profile?.bio || 'Full-Stack MERN Architect & Android Developer with deep expertise in reactive frontends, asynchronous Node.js microservices, distributed MongoDB pipelines, and mission-critical edge AI applications.';
  const displayEmail = profile?.email || 'goutamgupta605@gmail.com';
  const displayPhone = profile?.phone || '+91 8343957187';
  const displayGithub = profile?.github || 'https://github.com/G870-ops';
  const displayLinkedin = profile?.linkedin || 'https://www.linkedin.com/in/goutam-gupta';
  const displayImg = profile?.profileImg || profileImage || '/profile.jpg';

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [bioScanning, setBioScanning] = useState(false);
  const [bioStatus, setBioStatus] = useState('SECURED_HASH_PASS');

  useEffect(() => {
    const currentFullText = titles[titleIndex];
    let timeout;

    if (!isDeleting && displayText === currentFullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      const speed = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        setDisplayText(
          currentFullText.substring(0, displayText.length + (isDeleting ? -1 : 1))
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const handleBioScan = () => {
    setBioScanning(true);
    setBioStatus('SCANNING_HASH...');
    setTimeout(() => {
      setBioScanning(false);
      setBioStatus(`VERIFIED_${displayName.replace(/\s+/g, '_').toUpperCase()}`);
    }, 1200);
  };

  return (
    <section id="hero" className="min-h-[calc(100vh-1rem)] relative flex items-center justify-center pt-24 pb-14 sm:pt-28 sm:pb-20 px-4 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(520px,90vw)] h-[min(520px,90vw)] rounded-full bg-cyber-cyan/10 blur-[120px] sm:blur-[140px] pointer-events-none" />
      <div className="w-full max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="relative mb-6 group cursor-pointer"
          onClick={handleBioScan}
        >
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyber-cyan via-cyber-pink to-cyber-green opacity-60 blur-lg group-hover:opacity-95 transition duration-500" />
          <img
            src={displayImg}
            alt={displayName}
            className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover border-2 border-white/20 shadow-2xl transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-1 right-1 bg-[#03050a]/95 px-2.5 py-0.5 rounded-full border border-cyber-green/70 text-[10px] font-orbitron text-cyber-green flex items-center gap-1.5 shadow-glow-green">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-ping" />
            READY
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-orbitron text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight bg-gradient-to-r from-white via-cyber-cyan to-cyan-300 bg-clip-text text-transparent mb-2.5 sm:mb-3 break-words"
        >
          {displayName}
        </motion.h1>

        <div className="min-h-[2.25rem] flex items-center justify-center mb-4 sm:mb-5 px-2">
          <span className="font-orbitron text-sm sm:text-xl text-cyber-pink tracking-widest uppercase">
            {displayText}
            <span className="animate-pulse text-cyber-cyan ml-0.5">|</span>
          </span>
        </div>

        <p className="max-w-2xl text-gray-300 font-rajdhani text-sm sm:text-lg leading-relaxed mb-7 sm:mb-8 px-1">
          {displayBio}
        </p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="w-full max-w-sm sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 mb-8 sm:mb-10"
        >
          <a
            href="#contact"
            onClick={onHireClick}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyan-400 text-black font-orbitron font-bold text-xs uppercase tracking-wider shadow-glow-cyan hover:scale-[1.03] hover:brightness-110 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Hire Me / Transmit Inquiry</span>
          </a>
          <a
            href="/Goutam_Gupta_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (onResumeClick) {
                e.preventDefault();
                onResumeClick();
              }
            }}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-cyber-pink/60 bg-cyber-pink/10 text-cyber-pink font-orbitron font-bold text-xs uppercase tracking-wider hover:bg-cyber-pink hover:text-black hover:shadow-glow-pink transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Request Resume Dossier</span>
          </a>
        </motion.div>

        <div className="w-full max-w-xl sm:max-w-none grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs font-orbitron">
          <a
            href={`mailto:${displayEmail}`}
            className="flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-xl glass-panel hover:border-cyber-cyan/60 text-gray-300 hover:text-cyber-cyan transition-all min-w-0"
          >
            <Mail className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0" />
            <span className="truncate">{displayEmail}</span>
          </a>
          <a
            href={`tel:${displayPhone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-xl glass-panel hover:border-cyber-pink/60 text-gray-300 hover:text-cyber-pink transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-cyber-pink flex-shrink-0" />
            <span>{displayPhone}</span>
          </a>
          <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
            <a
              href={displayGithub.startsWith('http') ? displayGithub : `https://${displayGithub}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-xl glass-panel hover:border-cyber-cyan/60 text-gray-300 hover:text-cyber-cyan transition-all"
            >
              <Github className="w-3.5 h-3.5 text-cyber-cyan flex-shrink-0" />
              <span className="truncate">{displayGithub.replace(/^https?:\/\/(www\.)?github\.com\/?/, '') || 'GitHub'}</span>
              <ArrowUpRight className="w-3 h-3 opacity-60 flex-shrink-0" />
            </a>
            <a
              href={displayLinkedin.startsWith('http') ? displayLinkedin : `https://${displayLinkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-xl glass-panel hover:border-cyber-pink/60 text-gray-300 hover:text-cyber-pink transition-all"
            >
              <Linkedin className="w-3.5 h-3.5 text-cyber-pink flex-shrink-0" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60 flex-shrink-0" />
            </a>
          </div>
        </div>

        <div
          onClick={handleBioScan}
          className="mt-7 sm:mt-8 max-w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md cursor-pointer hover:border-cyber-green/50 transition-all"
        >
          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${bioScanning ? 'bg-yellow-400 animate-ping' : 'bg-cyber-green shadow-glow-green'}`} />
          <span className="font-orbitron text-[10px] sm:text-[11px] text-gray-400 truncate">
            BIOMETRIC: <strong className={bioScanning ? 'text-yellow-400' : 'text-cyber-green'}>{bioStatus}</strong>
          </span>
          <CheckCircle2 className="w-3.5 h-3.5 text-cyber-green flex-shrink-0" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
