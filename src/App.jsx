import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundLayer from './components/BackgroundLayer';
import BackgroundCustomizer from './components/BackgroundCustomizer';
import AdminDashboard from './components/AdminDashboard';
import { projectAPI, skillAPI, profileAPI } from './api/client';
import {
  DEFAULT_BG_SETTINGS,
  loadBgSettings,
  saveBgSettings,
  saveBgMediaBlob,
  loadBgMediaBlob,
  clearBgMediaBlob,
} from './utils/bgStorage';
import Testimonials from './components/Testimonials';
import ResumeModal from './components/ResumeModal';
import RecruiterBar from './components/RecruiterBar';
import { Trophy, GraduationCap, Award, ExternalLink, Smartphone } from 'lucide-react';

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_profile');
      return saved ? JSON.parse(saved) : null;
    } catch (_) {
      return null;
    }
  });
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bgStudioOpen, setBgStudioOpen] = useState(false);
  const [bgSettings, setBgSettings] = useState(() => loadBgSettings());
  const [uploadedMediaSrc, setUploadedMediaSrc] = useState('');
  const [bgRuntimeError, setBgRuntimeError] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);
  const objectUrlRef = useRef('');

  const revokeObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = '';
    }
  }, []);

  useEffect(() => {
    saveBgSettings(bgSettings);
    document.body.style.backgroundColor = bgSettings.bgColor || '#03050a';
  }, [bgSettings]);

  useEffect(() => {
    let active = true;
    if (bgSettings.mediaSource === 'upload' && (bgSettings.bgType === 'image' || bgSettings.bgType === 'video')) {
      loadBgMediaBlob()
        .then((blob) => {
          if (!active) return;
          if (blob) {
            revokeObjectUrl();
            const url = URL.createObjectURL(blob);
            objectUrlRef.current = url;
            setUploadedMediaSrc(url);
          } else {
            setBgSettings((prev) => ({
              ...prev,
              bgType: 'color',
              mediaSource: 'none',
              mediaUrl: '',
              mediaName: '',
            }));
          }
        })
        .catch(() => {
          if (!active) return;
          setBgRuntimeError('Could not restore saved background media from browser storage.');
        });
    }
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      revokeObjectUrl();
    };
  }, [revokeObjectUrl]);

  const updateBgSettings = useCallback((patch) => {
    setBgSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const setMatrixColor = useCallback((color) => {
    setBgSettings((prev) => ({ ...prev, matrixColor: color, showMatrix: true }));
  }, []);

  const handleApplyBgMediaUrl = useCallback(
    async (kind, url) => {
      revokeObjectUrl();
      setUploadedMediaSrc('');
      await clearBgMediaBlob();
      setBgRuntimeError('');
      setBgSettings((prev) => ({
        ...prev,
        bgType: kind,
        mediaKind: kind,
        mediaSource: 'url',
        mediaUrl: url,
        mediaName: url.length > 42 ? `${url.slice(0, 39)}...` : url,
      }));
    },
    [revokeObjectUrl]
  );

  const handleUploadBgMedia = useCallback(
    async (kind, file) => {
      revokeObjectUrl();
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      setUploadedMediaSrc(url);
      setBgRuntimeError('');
      setBgSettings((prev) => ({
        ...prev,
        bgType: kind,
        mediaKind: kind,
        mediaSource: 'upload',
        mediaUrl: '',
        mediaName: file.name,
      }));
      try {
        await saveBgMediaBlob(file);
        return { ok: true };
      } catch (_) {
        return {
          warning: 'Media applied for this session, but browser storage could not persist this large file after refresh.',
        };
      }
    },
    [revokeObjectUrl]
  );

  const handleRemoveBgMedia = useCallback(async () => {
    revokeObjectUrl();
    setUploadedMediaSrc('');
    await clearBgMediaBlob();
    setBgRuntimeError('');
    setBgSettings((prev) => ({
      ...prev,
      bgType: 'color',
      mediaSource: 'none',
      mediaUrl: '',
      mediaName: '',
    }));
  }, [revokeObjectUrl]);

  const handleResetBg = useCallback(async () => {
    revokeObjectUrl();
    setUploadedMediaSrc('');
    await clearBgMediaBlob();
    setBgRuntimeError('');
    setBgSettings({ ...DEFAULT_BG_SETTINGS });
  }, [revokeObjectUrl]);

  const activeBgMediaSrc =
    bgSettings.mediaSource === 'upload'
      ? uploadedMediaSrc
      : bgSettings.mediaSource === 'url'
      ? bgSettings.mediaUrl
      : '';

  const initialFallbackProjects = [
    {
      title: 'Full Stack Food Delivery Website',
      description: 'A comprehensive, high-performance food delivery platform featuring real-time order telemetry, secure payment integrations, and an aesthetic, high-contrast user interface.',
      techStack: ['React.js', 'MongoDB', 'Express', 'Node.js', 'Stripe'],
      liveUrl: 'https://food-dev-frontend.vercel.app/',
      githubUrl: 'https://github.com/G870-ops/FOOD_DEV_FRONTEND',
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'Full Stack',
      telemetryInsight: '⚡ PIPELINE: Asynchronous V8 Event Loop | PAYMENTS: Secure Stripe Gateway',
    },
    {
      title: 'Invitor (Event Booking) Web App',
      description: 'Full-stack Event Booking Management web platform featuring dynamic role-based dashboards and cross-layered API logic.',
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Postman APIs'],
      liveUrl: 'https://event-booking-web-app-seven.vercel.app/',
      githubUrl: 'https://github.com/G870-ops/Event_Booking_WebApp',
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'Full Stack',
      telemetryInsight: '⚡ PIPELINE: React + Vite Execution Core | INTERFACE: Tailwind Utility Classes',
    },
    {
      title: 'PBIS App (Pig Breed Identification)',
      description: 'Real-time pig breed identification using TFLite and OpenCV with up to 100% accuracy and mobile camera edge inference.',
      techStack: ['AI/ML', 'TFLite', 'OpenCV', 'Android Studio'],
      liveUrl: 'https://github.com/G870-ops',
      githubUrl: 'https://github.com/G870-ops',
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'AI/ML',
      telemetryInsight: '⚡ INFERENCE_SPEED: ~45ms | MODEL: INT8 Quantized Edge Compression',
    },
    {
      title: 'Jarvis AI Assistant App',
      description: 'AI-powered voice assistant for hands-free device control, natural speech recognition, and real-time task automation.',
      techStack: ['NLP', 'Python', 'Voice AI', 'Android Intent'],
      liveUrl: 'https://github.com/G870-ops/JARVIS_AI_ASSISTANT_APP',
      githubUrl: 'https://github.com/G870-ops/JARVIS_AI_ASSISTANT_APP',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'AI/ML',
      telemetryInsight: '⚡ PIPELINE: Async Subprocesses | ENGINES: Offline STT Engines',
    },
    {
      title: 'FlatBookingApp (StudentStay)',
      description: 'Housing accommodation platform featuring dual role-based access architectures for landlords and students.',
      techStack: ['Android Studio', 'Firebase Auth', 'Kotlin', 'Cloud Firestore'],
      liveUrl: 'https://github.com/G870-ops',
      githubUrl: 'https://github.com/G870-ops',
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'Mobile / Android',
      telemetryInsight: '⚡ AUTH_LATENCY: ~12ms sync | ROUTING: Role-Based Native Gateways',
    },
    {
      title: 'Stack Market App',
      description: 'Full-stack productivity workspace organizing enterprise project workflows with real-time tracking metrics.',
      techStack: ['React.js', 'Spring Boot', 'MySQL', 'Tailwind CSS'],
      liveUrl: 'https://github.com/G870-ops/Stock_Market_App',
      githubUrl: 'https://github.com/G870-ops/Stock_Market_App',
      imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'Full Stack',
      telemetryInsight: '⚡ REST_PIPELINE: Non-blocking I/O | FRONTEND: High-Velocity Vite Bundler',
    },
    {
      title: 'Sci-Fi Scientific Calculator',
      description: 'Advanced Android calculator app featuring an interstellar neon UI, modular matrix solver, complex functions, and statistical conversions.',
      techStack: ['Android Studio', 'Java', 'XML', 'Material Design'],
      liveUrl: 'https://github.com/G870-ops/Scientifc_calculator_project',
      githubUrl: 'https://github.com/G870-ops/Scientifc_calculator_project',
      apkUrl: 'https://github.com/G870-ops/Scientifc_calculator_project/releases/download/v1.0.0/SciFi_Calculator_v1.0.apk',
      imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop',
      featured: true,
      category: 'Mobile / Android',
      telemetryInsight: '⚡ RENDER: Native XML Layouts | MATH_ENGINE: Java BigDecimal Precision Core',
    },
  ];

  const fetchProjects = async () => {
    try {
      const res = await projectAPI.getAll();
      if (res.data?.data && res.data.data.length > 0) {
        setProjects(res.data.data);
      } else {
        setProjects(initialFallbackProjects);
      }
    } catch (err) {
      console.warn('Backend not connected, using offline cache.', err.message);
      setProjects(initialFallbackProjects);
    } finally {
      setLoadingProjects(false);
    }
  };

  const fetchSkills = async () => {
    try {
      const res = await skillAPI.getAll();
      if (res.data?.data && res.data.data.length > 0) {
        setSkills(res.data.data);
      }
    } catch (err) {
      console.warn('Using built-in skill matrix.', err.message);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await profileAPI.get();
      if (res.data?.data) {
        setProfile(res.data.data);
        localStorage.setItem('portfolio_profile', JSON.stringify(res.data.data));
      }
    } catch (err) {
      console.warn('Using local profile data.', err.message);
    }
  };

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onAppInstalled = () => setInstallPrompt(null);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallApp = useCallback(async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice.catch(() => {});
    setInstallPrompt(null);
  }, [installPrompt]);

  useEffect(() => {
    fetchProjects();
    fetchSkills();
    fetchProfile();
  }, []);

  return (
    <div
      className="min-h-screen text-[#e5e7eb] relative overflow-x-hidden selection:bg-cyan-500 selection:text-black"
      style={{
        backgroundColor:
          (bgSettings.bgType === 'image' || bgSettings.bgType === 'video') && activeBgMediaSrc
            ? 'transparent'
            : bgSettings.bgColor || '#03050a',
      }}
    >
      <BackgroundLayer
        settings={bgSettings}
        mediaSrc={activeBgMediaSrc}
        onMediaError={(msg) => setBgRuntimeError(msg)}
      />

      <Navbar
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenBgStudio={() => setBgStudioOpen(true)}
        canInstallApp={Boolean(installPrompt)}
        onInstallApp={handleInstallApp}
        matrixColor={bgSettings.matrixColor}
        setMatrixColor={setMatrixColor}
        profile={profile}
      />

      <main className="relative z-10">
        <Hero onHireClick={() => { }} onResumeClick={() => setResumeOpen(true)} profile={profile} />

        <section id="about" className="py-14 sm:py-20 px-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-10">
            <span className="font-mono text-xs text-cyber-cyan/70 px-2.5 py-1 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20">01</span>
            <h2 className="font-orbitron text-xl sm:text-3xl font-bold uppercase tracking-wider text-white">
              SYSTEM_<span className="text-cyber-cyan text-glow-cyan">PROFILE</span>
            </h2>
            <div className="flex-grow h-[1px] bg-gradient-to-r from-cyber-cyan/40 to-transparent" />
            <span className="font-orbitron text-xs text-cyber-green hidden sm:inline">
              NODE_INFO_VERIFIED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="surface-card p-5 sm:p-7 hover:-translate-y-1">
              <div className="w-10 h-1 rounded-full bg-cyber-cyan mb-4" />
              <h3 className="font-orbitron text-base font-bold text-cyber-cyan mb-2.5">
                Core Specialization
              </h3>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed">
                Full-Stack MERN Architecture (React, Node, Express, MongoDB Atlas), RESTful Microservices, Real-Time WebSockets, and Cloud Deployments.
              </p>
            </div>

            <div className="surface-card p-5 sm:p-7 hover:-translate-y-1 hover:border-cyber-pink/40">
              <div className="w-10 h-1 rounded-full bg-cyber-pink mb-4" />
              <h3 className="font-orbitron text-base font-bold text-cyber-pink mb-2.5">
                Edge AI &amp; Mobile Engineering
              </h3>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed">
                Android Native Engineering (Java &amp; Kotlin), TensorFlow Lite Edge Computer Vision, Python Voice Automation (Jarvis), and Firebase Realtime sync.
              </p>
            </div>

            <div className="surface-card p-5 sm:p-7 hover:-translate-y-1 hover:border-cyber-green/40">
              <div className="w-10 h-1 rounded-full bg-cyber-green mb-4" />
              <h3 className="font-orbitron text-base font-bold text-cyber-green mb-2.5">
                Engineering Tenets
              </h3>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed">
                Deterministic performance, 0ms input lag, modular code separation, defense-in-depth security headers, and human-centric UX design.
              </p>
            </div>
          </div>
        </section>

        <Skills skills={skills} />

        <Projects projects={projects} loading={loadingProjects} />

        <Testimonials />

        <section id="achievements" className="py-14 sm:py-20 px-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-10">
            <span className="font-mono text-xs text-yellow-400/80 px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/20">05</span>
            <h2 className="font-orbitron text-lg sm:text-3xl font-bold uppercase tracking-wider text-white truncate">
              MISSION_<span className="text-cyber-cyan text-glow-cyan">ACCOMPLISHMENTS</span>
            </h2>
            <div className="flex-grow h-[1px] bg-gradient-to-r from-cyber-cyan/40 to-transparent" />
            <span className="font-orbitron text-xs text-yellow-400 hidden sm:inline">
              HONORS_CONFIRMED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="surface-card p-5 sm:p-6 hover:-translate-y-1 hover:border-yellow-400/50">
              <div className="flex items-center gap-2 text-yellow-400 font-orbitron font-bold text-sm mb-3">
                <Trophy className="w-4 h-4" />
                <span>ROBO FIGHT COMPETITION</span>
              </div>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed mb-4">
                Secured 3rd Position representing Purulia Polytechnic in a high-intensity tactical robotics engineering matchup.
              </p>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-gray-400">
                Tier-3 Podium • Hardware Combat
              </span>
            </div>

            <div className="surface-card p-6 hover:-translate-y-1 hover:border-cyber-cyan/50">
              <div className="flex items-center gap-2 text-cyber-cyan font-orbitron font-bold text-sm mb-3">
                <Award className="w-4 h-4" />
                <span>WBJELET EXAMINATION</span>
              </div>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed mb-4">
                Achieved elite status placement in the West Bengal State Joint Entrance evaluation matrix.
              </p>
              <div className="inline-block px-2.5 py-1 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/25 font-orbitron text-xs text-cyber-cyan font-semibold">
                General Rank: 170 | OBC Rank: 26
              </div>
            </div>

            <div className="surface-card p-6 hover:-translate-y-1 hover:border-cyber-pink/50">
              <div className="flex items-center gap-2 text-cyber-pink font-orbitron font-bold text-sm mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>PROFESSIONAL CERTIFICATION</span>
              </div>
              <p className="text-gray-300 font-rajdhani text-base leading-relaxed mb-4">
                Successfully audited and verified for full comprehensive systems framework deployment and full-stack web architectures.
              </p>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-gray-400">
                Udemy Certified • 100% Curriculum Sync
              </span>
            </div>
          </div>
        </section>

        <section id="academic" className="py-14 sm:py-16 px-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <span className="font-mono text-xs text-cyber-cyan/70 px-2.5 py-1 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20">06</span>
            <h2 className="font-orbitron text-xl sm:text-3xl font-bold uppercase tracking-wider text-white">
              ACADEMIC_<span className="text-cyber-cyan text-glow-cyan">LOGS</span>
            </h2>
            <div className="flex-grow h-[1px] bg-gradient-to-r from-cyber-cyan/40 to-transparent" />
          </div>

          <div className="sm:hidden space-y-3">
            {[
              { degree: 'B. Tech in Information Technology', inst: 'KGEC (M.A.K.A.U.T)', year: '2026', score: '6.61 CGPA' },
              { degree: 'Diploma in ETCE', inst: 'Purulia Polytechnic (W.B.S.C.T.E)', year: '2023', score: '79.9%' },
              { degree: 'Higher Secondary (10+2)', inst: 'Sodepur Colliery High School (W.B.C.H.S.E)', year: '2020', score: '84.4%' },
              { degree: 'Secondary Education (10th)', inst: 'Sodepur Colliery High School (W.B.B.S.E)', year: '2018', score: '59.86%' },
            ].map((row) => (
              <div key={row.degree} className="surface-card p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-rajdhani font-bold text-white text-base leading-snug">{row.degree}</h3>
                  <span className="px-2 py-0.5 rounded-lg bg-cyber-green/10 border border-cyber-green/30 text-cyber-green font-mono text-xs font-bold flex-shrink-0">
                    {row.score}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs font-rajdhani text-gray-400">
                  <span>{row.inst}</span>
                  <span className="text-cyber-cyan font-mono flex-shrink-0">{row.year}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden sm:block surface-card overflow-x-auto">
            <table className="w-full text-left font-rajdhani text-base">
              <thead className="bg-white/[0.03] border-b border-white/10 text-cyber-cyan font-orbitron text-xs">
                <tr>
                  <th className="py-4 px-5">QUALIFICATION</th>
                  <th className="py-4 px-5">INSTITUTE / BOARD</th>
                  <th className="py-4 px-5">YEAR</th>
                  <th className="py-4 px-5">SCORE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-5 font-semibold text-white">B. Tech in Information Technology</td>
                  <td className="py-4 px-5 text-gray-400">KGEC (M.A.K.A.U.T)</td>
                  <td className="py-4 px-5 text-cyber-cyan font-mono">2026</td>
                  <td className="py-4 px-5 text-cyber-green font-mono font-bold">6.61 CGPA</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-5 font-semibold text-white">Diploma in ETCE</td>
                  <td className="py-4 px-5 text-gray-400">Purulia Polytechnic (W.B.S.C.T.E)</td>
                  <td className="py-4 px-5 text-cyber-cyan font-mono">2023</td>
                  <td className="py-4 px-5 text-cyber-green font-mono font-bold">79.9%</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-5 font-semibold text-white">Higher Secondary (10+2)</td>
                  <td className="py-4 px-5 text-gray-400">Sodepur Colliery High School (W.B.C.H.S.E)</td>
                  <td className="py-4 px-5 text-cyber-cyan font-mono">2020</td>
                  <td className="py-4 px-5 text-cyber-green font-mono font-bold">84.4%</td>
                </tr>
                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-5 font-semibold text-white">Secondary Education (10th)</td>
                  <td className="py-4 px-5 text-gray-400">Sodepur Colliery High School (W.B.B.S.E)</td>
                  <td className="py-4 px-5 text-cyber-cyan font-mono">2018</td>
                  <td className="py-4 px-5 text-cyber-green font-mono font-bold">59.86%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <Contact />
      </main>

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        onProjectUpdated={fetchProjects}
        onSkillsUpdated={fetchSkills}
        onProfileUpdated={(updated) => setProfile(updated)}
      />

      <BackgroundCustomizer
        isOpen={bgStudioOpen}
        onClose={() => setBgStudioOpen(false)}
        settings={bgSettings}
        mediaSrc={activeBgMediaSrc}
        runtimeError={bgRuntimeError}
        onClearRuntimeError={() => setBgRuntimeError('')}
        onUpdateSettings={updateBgSettings}
        onApplyMediaUrl={handleApplyBgMediaUrl}
        onUploadMedia={handleUploadBgMedia}
        onRemoveMedia={handleRemoveBgMedia}
        onReset={handleResetBg}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <RecruiterBar
        onOpenResume={() => setResumeOpen(true)}
        onHireClick={() => {}}
      />

      <Footer
        onOpenAdmin={() => setAdminOpen(true)}
        profile={profile}
      />
    </div>
  );
}

export default App;
