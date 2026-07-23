import { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Terminal, Layout, Sparkles, Mic, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

export function SkillsSection() {
  const [filter, setFilter] = useState<'all' | 'programming' | 'ai' | 'tools' | 'soft'>('all');

  const filteredSkills = filter === 'all' ? SKILLS : SKILLS.filter(s => s.category === filter);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Code': return <Code className="w-5 h-5" />;
      case 'Layout': return <Layout className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Mic': return <Mic className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Технічний стек</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Мови та інструменти розробки
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Засновані на практичному досвіді створення ботів, веб-інтерфейсів та автоматизації.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            {[
              { id: 'all', label: 'Усі навички' },
              { id: 'programming', label: 'Програмування (Python, JS, HTML/CSS)' },
              { id: 'ai', label: 'AI Співпраця' },
              { id: 'tools', label: 'Автоматизація ОС' },
              { id: 'soft', label: 'Лідерство' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 shadow-md font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-slate-800/80 text-emerald-400 border border-slate-700/60 group-hover:scale-110 transition-transform">
                      {getIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {skill.name}
                      </h3>
                      {skill.experienceYears && (
                        <span className="text-[11px] text-slate-400 font-medium">
                          Досвід: {skill.experienceYears}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="text-xs font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded-full">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-4 p-0.5 border border-slate-700/40">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.accentColor}`}
                  />
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              {/* Tag Footer */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="capitalize text-slate-500">
                  Категорія: {skill.category}
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlight Banner about AI Collaboration */}
        <div className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-indigo-950/40 border border-purple-500/20 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Співпраця з AI Помічниками (Prompt Engineering)
              </h4>
              <p className="text-xs text-slate-300 max-w-xl">
                «Багато працював з AI помічниками, тому можу легко з ними співпрацювати» — практичний досвід складання чітких системних інструкцій, рефакторингу та побудови швидких прототипів.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <span className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 font-semibold text-xs">
              AI-Augmented Developer
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
