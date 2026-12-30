import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Layers, Database, Wrench, Award, Check } from 'lucide-react';

const categoryIcons = {
  'Programming Languages': Code,
  'Frontend Engineering': Terminal,
  'Backend Ecosystem': Layers,
  'Database Management': Database,
  'Tools & Core Skills': Wrench,
  'Other Qualifications': Award,
};

const Skills = ({ skills = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const defaultSkills = [
    { category: 'Programming Languages', name: 'JavaScript (ES6+)', proficiency: 78 },
    { category: 'Programming Languages', name: 'TypeScript', proficiency: 50 },
    { category: 'Programming Languages', name: 'Java', proficiency: 70 },
    { category: 'Programming Languages', name: 'C / C++', proficiency: 70 },
    { category: 'Programming Languages', name: 'Python', proficiency: 60 },

    { category: 'Frontend Engineering', name: 'React.js', proficiency: 94 },
    { category: 'Frontend Engineering', name: 'Tailwind CSS', proficiency: 92 },
    { category: 'Frontend Engineering', name: 'HTML5 & CSS3', proficiency: 96 },
    { category: 'Frontend Engineering', name: 'Vite Ecosystem', proficiency: 90 },
    { category: 'Frontend Engineering', name: 'Bootstrap', proficiency: 80 },

    { category: 'Backend Ecosystem', name: 'Node.js', proficiency: 80 },
    { category: 'Backend Ecosystem', name: 'Express.js', proficiency: 80 },
    { category: 'Backend Ecosystem', name: 'RESTful API Architecture', proficiency: 81 },
    { category: 'Backend Ecosystem', name: 'JWT & Security Middleware', proficiency: 82 },
    { category: 'Backend Ecosystem', name: 'Spring Boot', proficiency: 20 },

    { category: 'Database Management', name: 'MongoDB & Mongoose', proficiency: 86 },
    { category: 'Database Management', name: 'MySQL', proficiency: 40 },
    { category: 'Database Management', name: 'Firebase Firestore', proficiency: 84 },

    { category: 'Tools & Core Skills', name: 'Git & GitHub', proficiency: 92 },
    { category: 'Tools & Core Skills', name: 'Postman API Testing', proficiency: 80 },
    { category: 'Tools & Core Skills', name: 'Android Studio', proficiency: 86 },
    { category: 'Tools & Core Skills', name: 'System Troubleshooting', proficiency: 79 },
  ];

  const displayList = skills.length > 0 ? skills : defaultSkills;
  const categories = ['ALL', ...new Set(displayList.map((s) => s.category))];

  const filtered =
    selectedCategory === 'ALL'
      ? displayList
      : displayList.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-14 sm:py-20 px-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-10">
        <span className="font-mono text-xs text-cyber-cyan/70 px-2.5 py-1 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20">02</span>
        <h2 className="font-orbitron text-xl sm:text-3xl font-bold uppercase tracking-wider text-white">
          SKILLS_<span className="text-cyber-cyan text-glow-cyan">MATRIX</span>
        </h2>
        <div className="flex-grow h-[1px] bg-gradient-to-r from-cyber-cyan/40 to-transparent" />
        <span className="font-orbitron text-xs text-cyber-green hidden sm:inline">
          SYS_METRICS_OPTIMAL
        </span>
      </div>

      <div className="flex flex-nowrap sm:flex-wrap gap-2 mb-7 sm:mb-10 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-orbitron font-semibold tracking-wider transition-all ${selectedCategory === cat
              ? 'bg-cyber-cyan text-black shadow-glow-cyan'
              : 'glass-panel text-gray-400 hover:text-white hover:border-cyber-cyan/50'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {filtered.map((skill, index) => {
          const IconComponent = categoryIcons[skill.category] || Code;
          return (
            <motion.div
              key={skill._id || skill.name + index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="surface-card p-5 hover:-translate-y-1 hover:border-cyber-pink/50 relative group overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-cyber-cyan/30 text-cyber-cyan group-hover:text-cyber-pink group-hover:border-cyber-pink/50 transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base font-rajdhani tracking-wide">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-orbitron uppercase">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="font-orbitron text-xs font-bold text-cyber-cyan group-hover:text-cyber-pink transition-colors">
                  {skill.proficiency}%
                </span>
              </div>

              <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-pink rounded-full shadow-glow-cyan"
                />
              </div>

              <div className="absolute top-2 right-2 text-[8px] font-orbitron text-cyber-green opacity-40 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <Check className="w-2.5 h-2.5 text-cyber-green" />
                VERIFIED
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
