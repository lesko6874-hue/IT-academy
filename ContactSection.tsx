import { motion } from 'motion/react';
import { User, GraduationCap, MapPin, Sparkles, Shield, Cpu, Heart, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function AboutSection() {
  const highlights = [
    {
      title: 'Creator IT Academy',
      description: 'Систематичне навчання сучасним мовам програмування, веб-технологіям та розробці складних алгоритмів.',
      icon: GraduationCap,
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    },
    {
      title: 'Досвід із AI помічниками',
      description: 'Вміння швидко та ефективно ставити задачі штучному інтелекту, прискорюючи написання коду та проектування систем.',
      icon: Sparkles,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
    },
    {
      title: 'Лідерство у Клані (2 роки)',
      description: 'Управління спільнотою з 100+ людей. Організація дій, дисципліна та розробка ботів для авто-управління.',
      icon: Shield,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
    {
      title: 'Баскетбол & Спорт 🏀',
      description: 'Регулярні тренування, розбудова витривалості, дисципліни та справжнього командного духу на майданчику.',
      icon: Heart,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Знайомство</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Про мене та мій підхід
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Розробка сучасних технологічних рішень, спорт та керівництво великою спільнотою.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story Card (8 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm shadow-xl"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-emerald-500/20">
                  БЛ
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Богдан Лесько
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Новояворівськ, Львівська область</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  Привіт! Мені <strong className="text-white">13 років</strong>, і я захоплююся кодуванням та розробкою інтелектуальних систем. Навчаюся у <strong className="text-emerald-400">Creator IT Academy</strong>, де вивчаю фундаментальні та практичні аспекти програмування.
                </p>
                <p>
                  Мій основний напрямок — створення бота-асистента <strong className="text-cyan-400">Jarvis</strong> на Python, який існує вже у трьох різних модифікаціях (Discord, Telegram та голосовий вигляд для ноутбука). Загальний обсяг коду лише для Discord версії перевищує <strong className="text-white">3000 lines of code</strong>.
                </p>
                <p>
                  Також я протягом 2 років є капітаном ігрового клану з понад <strong className="text-amber-400">100+ людей</strong>. Це дало мені колосальний досвід у лідерстві, комунікації та вирішенні складних командних завдань.
                </p>
                <p>
                  Я активно працюю з <strong className="text-purple-400">AI помічниками</strong> (Prompt Engineering & AI Workflows) — це дозволяє мені швидко генерувати та тестувати гіпотези, писати чистий код та створювати потужні інструменти.
                </p>
              </div>
            </div>

            {/* Quick Facts List */}
            <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Вік: 13 років</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Локація: Новояворівськ</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Навчання: Creator IT Academy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Хобі: Баскетбол & Геймінг</span>
              </div>
            </div>
          </motion.div>

          {/* Key Highlights Grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:bg-slate-900/70 transition-all duration-300 flex items-start gap-4"
                >
                  <div className={`p-3 rounded-xl border ${item.color} shrink-0`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
