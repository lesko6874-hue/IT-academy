import { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Terminal, Mic, Send, Cpu, CheckCircle2, Code2, Sparkles, Shield, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function JarvisShowcase() {
  const [activeTab, setActiveTab] = useState<'discord' | 'laptop' | 'telegram'>('discord');

  const versions = [
    {
      id: 'discord',
      title: 'Jarvis Discord Bot',
      subtitle: '3,000+ рядків коду Python',
      icon: Bot,
      color: 'from-indigo-500 to-purple-500',
      tagColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      description: 'Головна частина екосистеми для авто-управління ігровим кланом із 100+ людей.',
      features: [
        'Повна автоматизація кланової ротації та ролей',
        'Економічна система з накопиченням монет та ігровим магазином',
        'Автоматичний облік активності та розклад кланових битв',
        'Модерація, фільтри повідомлень та журналювання подій',
        'Понад 3000 рядків чистого асинхронного Python коду (discord.py)'
      ],
      codeSnippet: `import discord
from discord.ext import commands

class JarvisClanCore(commands.Cog):
    def __init__(self, bot):
        self.bot = bot
        self.clan_members_count = 100
        self.total_loc = 3000

    @commands.command(name="clan_stats")
    async def get_clan_status(self, ctx):
        embed = discord.Embed(
            title="🛡️ Jarvis Clan Command System",
            description=f"Активних бійців у клані: {self.clan_members_count}+",
            color=0x10B981
        )
        await ctx.send(embed=embed)`
    },
    {
      id: 'laptop',
      title: 'Jarvis Laptop Voice OS',
      subtitle: 'Голосовий помічник ноутбука',
      icon: Mic,
      color: 'from-emerald-500 to-teal-400',
      tagColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'Голосовий асистент для ПК, який слухає мікрофон і керує операційною системою.',
      features: [
        'Безперервне слухання голосових команд у фоновому режимі',
        'Відкриття додатків, сайтів, регулювання звуку та системних параметрів',
        'Озвучення відповідей синтезатором мовлення',
        'Виконання Python-скриптів автоматизації за голосом',
        'Пряма інтеграція з операційною системою ноутбука'
      ],
      codeSnippet: `import speech_recognition as sr
import os, sys, pyttsx3

def listen_command():
    recognizer = sr.Recognizer()
    with sr.Microphone() as source:
        print("Jarvis слухає команди...")
        audio = recognizer.listen(source)
        try:
            command = recognizer.recognize_google(audio, language="uk-UA")
            return command.lower()
        except:
            return ""

def execute_jarvis_os(command):
    if "відкрий браузер" in command:
        os.system("start chrome")
    elif "клан статус" in command:
        pyttsx3.speak("Клан працює стабільно, Богдане!")`
    },
    {
      id: 'telegram',
      title: 'Jarvis Telegram Assistant',
      subtitle: 'Мобільний бот з AI інтеграцією',
      icon: Send,
      color: 'from-cyan-500 to-blue-500',
      tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      description: 'Портативний асистент для сповіщень та керування кланом із телефону.',
      features: [
        'Миттєві сповіщення про важливі події в клані',
        'Інтеграція ШІ для відповідей на запитання гравців',
        'Швидкі команди запуску фонових скриптів',
        'Зручне меню та інтерактивні Inline-кнопки'
      ],
      codeSnippet: `import telebot

bot = telebot.TeleBot("JARVIS_TELEGRAM_TOKEN")

@bot.message_handler(commands=['start', 'help'])
def send_welcome(message):
    bot.reply_to(message, "Вітаю! Я Jarvis Telegram Assistant Богдана Лесько.")

@bot.message_handler(commands=['status'])
def clan_info(message):
    bot.send_message(message.chat.id, "📊 Статус клану: 100+ гравців активні!")`
    }
  ];

  const currentVersion = versions.find(v => v.id === activeTab) || versions[0];

  return (
    <section id="jarvis" className="py-24 bg-slate-950 relative border-t border-slate-900 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Флагманська Екосистема</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Jarvis — Потрійний AI & Automation Асистент
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            3 спеціалізовані версії асистента для Discord, голосового керування ноутбуком та Telegram.
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {versions.map((ver) => {
            const IconComp = ver.icon;
            const isActive = activeTab === ver.id;
            return (
              <button
                key={ver.id}
                onClick={() => setActiveTab(ver.id as any)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 ${
                  isActive
                    ? 'bg-slate-900 border-indigo-500/50 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500/30'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className={`p-3 rounded-xl bg-gradient-to-br ${ver.color} text-slate-950 font-bold shrink-0`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-base font-bold text-white">
                      {ver.title}
                    </h3>
                  </div>
                  <p className="text-xs text-emerald-400 font-semibold mb-1">
                    {ver.subtitle}
                  </p>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {ver.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Version Feature Showcase Card */}
        <motion.div
          key={currentVersion.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800/90 shadow-2xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Feature Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${currentVersion.tagColor}`}>
                  {currentVersion.subtitle}
                </span>
                <span className="text-xs text-slate-500">
                  Python • Architecture
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                {currentVersion.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {currentVersion.description}
              </p>

              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Ключові можливості версії:
              </h4>

              <div className="space-y-2.5 mb-6">
                {currentVersion.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Lines Badge */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400">Розробник: Богдан Лесько</span>
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                Jarvis Ecosystem
              </span>
            </div>
          </div>

          {/* Right Code Preview Column (5 cols) */}
          <div className="lg:col-span-5 bg-slate-950 rounded-2xl p-5 border border-slate-800 shadow-inner font-mono text-xs overflow-x-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3 text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-[11px] text-slate-400">
                jarvis_{currentVersion.id}.py
              </span>
            </div>

            <pre className="text-slate-300 leading-relaxed overflow-x-auto">
              <code>{currentVersion.codeSnippet}</code>
            </pre>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
