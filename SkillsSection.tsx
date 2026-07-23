import { Project, Skill, TimelineItem, StatItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Богдан Лесько',
  title: 'Python & Web Developer • AI Integration Specialist',
  age: 13,
  location: 'смт Новояворівськ, Львівська область, Україна 🇺🇦',
  academy: 'Creator IT Academy',
  hobbies: ['Баскетбол 🏀', 'Геймінг & Капітанство 🎮', 'Розробка ШІ-ботів 🤖'],
  bio: 'Мені 13 років, я проживаю у Новояворівську на Львівщині. Займаюся програмуванням, відвідую Creator IT Academy, а у вільний час граю в баскетбол та керую ігровим кланом із 100+ учасників вже понад 2 роки. Маю великий досвід ефективної співпраці з AI помічниками (Prompt Engineering, AI-assisted Coding) та розробки масштабних систем автоматизації на Python.',
  clanInfo: 'Капітан ігрового клану (100+ людей, 2 роки існування). Створив кастомну екосистему для автоматизації клану.',
  jarvisTotalLines: '3000+ рядків коду Python',
  rfaProjectUrl: 'https://rfa-bogrotykr.vercel.app/',
  socials: {
    discord: 'Lesko#0001',
    telegram: '@bogdan_lesko',
    email: 'lesko6874@gmail.com',
    github: 'https://github.com/',
  }
};

export const STATS: StatItem[] = [
  {
    value: '3,000+',
    label: 'Рядків Python коду',
    sublabel: 'У боті Jarvis',
    iconName: 'Code2'
  },
  {
    value: '3',
    label: 'Версії Jarvis',
    sublabel: 'Discord, Telegram, PC OS',
    iconName: 'Cpu'
  },
  {
    value: '100+',
    label: 'Учасників у клані',
    sublabel: '2 роки капітанства',
    iconName: 'Users'
  },
  {
    value: '13 років',
    label: 'Вік розробника',
    sublabel: 'Creator IT Academy',
    iconName: 'GraduationCap'
  }
];

export const SKILLS: Skill[] = [
  {
    name: 'Python',
    category: 'programming',
    level: 90,
    iconName: 'Terminal',
    description: 'Розробка ботів (discord.py, telebot), скриптів автоматизації ОС, парсинг даних та взаємодія з API.',
    experienceYears: '2+ роки',
    accentColor: 'from-amber-500 to-yellow-400'
  },
  {
    name: 'JavaScript',
    category: 'programming',
    level: 80,
    iconName: 'Code',
    description: 'Інтерактивна логіка для веб-сторінок, робота з DOM, асинхронні запити (fetch/async-await), фронтенд фічі.',
    experienceYears: '1.5 роки',
    accentColor: 'from-yellow-400 to-amber-600'
  },
  {
    name: 'HTML & CSS',
    category: 'programming',
    level: 88,
    iconName: 'Layout',
    description: 'Семантична верстка, сучасно-темні стилі, Tailwind CSS, флексбокс/грід контейнери, адаптив під мобільні пристрої.',
    experienceYears: '2 роки',
    accentColor: 'from-cyan-400 to-blue-600'
  },
  {
    name: 'Співпраця з AI',
    category: 'ai',
    level: 95,
    iconName: 'Sparkles',
    description: 'Промпт-інжиніринг, робота з LLM для прискорення розробки, генерації архітектури, налагодження та кодогенерації.',
    experienceYears: 'Постійно',
    accentColor: 'from-purple-500 to-indigo-500'
  },
  {
    name: 'Голосова Автоматизація ОС',
    category: 'tools',
    level: 85,
    iconName: 'Mic',
    description: 'Створення Jarvis для ноутбука — розпізнавання голосових команд, управління системою та відкриття програм.',
    experienceYears: '1 рік',
    accentColor: 'from-emerald-400 to-teal-600'
  },
  {
    name: 'Лідерство & Менеджмент',
    category: 'soft',
    level: 90,
    iconName: 'ShieldCheck',
    description: 'Управління кланом 100+ людей, координація командних дій, організація ігрових турнірів та дисципліни.',
    experienceYears: '2 роки',
    accentColor: 'from-rose-500 to-red-600'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'rfa-web-app',
    title: 'RFA Web Application',
    category: 'web',
    description: 'Сучасний веб-проєкт розгорнутий на Vercel з адаптивним інтерфейсом та інтерактивними компонентами.',
    longDescription: 'Повноцінний веб-додаток RFA, створений із використанням сучасного стеку технологій. Проєкт підтримує адаптивність для мобільних пристроїв, оптимізований для швидкого завантаження та розгорнутий на платформі Vercel.',
    tags: ['HTML/CSS', 'JavaScript', 'Vercel', 'Web Design', 'Responsive UI'],
    link: 'https://rfa-bogrotykr.vercel.app/',
    highlights: [
      'Деплоймент на Vercel з миттєвим завантаженням',
      'Адаптивна верстка під смартфони та планшети',
      'Сучасні анімації та зручна навігація',
      'Чистий семантичний код контейнерного типу'
    ],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'jarvis-discord',
    title: 'Jarvis Discord Bot (3,000+ Lines)',
    category: 'bot',
    description: 'Потужний Python бот для автоматизації та управління ігровим кланом із 100+ учасників.',
    longDescription: 'Масштабний бот для Discord, що налічує понад 3000 рядків коду на Python. Бот повністю керує внутрішньою екосистемою клану: від автоматичного видання ролей та ведення статистики до ігрової економіки, модерації та оповіщень.',
    tags: ['Python', 'Discord.py', 'Asyncio', 'Clan Management', 'Economy Engine'],
    linesOfCode: '3,000+ рядків',
    highlights: [
      'Обслуговує клан з 100+ активних гравців',
      'Автоматичний рейтинг, роли та модерація',
      'Ігрова економіка та статистика кланових боїв',
      'Гнучка система конфігурацій та кодової бази'
    ],
    image: 'https://images.unsplash.com/photo-1614680376593-902f749f7b2c?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'jarvis-laptop-voice',
    title: 'Jarvis Voice OS Assistant',
    category: 'automation',
    description: 'Персональний голосовий помічник для ноутбука на Python, який керує ОС та виконує команди.',
    longDescription: 'Третя версія Jarvis — голосовий асистент для ноутбука. Реалізовано розпізнавання мови, виконання системних команд (запуск програм, регулювання гучності, відкриття сайтів, моніторинг ресурсів ноутбука) безпосередньо через голосовий інтерфейс.',
    tags: ['Python', 'Speech Recognition', 'OS Control', 'PyTtSx3/gTTS', 'Automation'],
    linesOfCode: '1,200+ рядків',
    highlights: [
      'Слухає голосові команди та виконує дії на ПК',
      'Керування програмами, браузером та налаштуваннями',
      'Озвучення відповідей штучним голосом',
      'Швидкий відгук та автономна робота'
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'jarvis-telegram',
    title: 'Jarvis Telegram Assistant Bot',
    category: 'bot',
    description: 'Швидкий бот для Telegram для миттєвих сповіщень, команд та зв\'язку з розробником.',
    longDescription: 'Друга версія Jarvis — Telegram-бот з інтеграцією штучного інтелекту, органайзером завдань, розсилкою сповіщень та можливістю швидкого керування серверними скриптами прямо з мобільного телефону.',
    tags: ['Python', 'PyTelegramBotAPI', 'AI Integration', 'Telegram API'],
    linesOfCode: '800+ рядків',
    highlights: [
      'Швидкий зв\'язок та сповіщення 24/7',
      'Інтеграція з AI для відповідей на запитання',
      'Керування задачами клану на ходу з телефону'
    ],
    image: 'https://images.unsplash.com/photo-1526374870839-e155464bb9b2?auto=format&fit=crop&w=1200&q=80',
    featured: false
  },
  {
    id: 'clan-management-system',
    title: 'Clan Management System (2 Years)',
    category: 'automation',
    description: 'Комплексна система координації та аналітики для ігрового клану (100+ людей).',
    longDescription: '2 роки успішного капітанства ігровим кланом. Розроблено систему збору статистики гравців, розкладу кланових битв та автоматичного обліку активності учасників.',
    tags: ['Leadership', 'Python Scripts', 'Data Analytics', 'Community'],
    highlights: [
      'Створення та утримання клану понад 2 роки',
      'Понад 100 активних учасників',
      'Автоматизовані рейтинги та таблиці лідерів'
    ],
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    featured: false
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2023 — Теперішній час',
    role: 'Студент розробки',
    organization: 'Creator IT Academy',
    location: 'Львівська область / Онлайн',
    type: 'education',
    description: 'Вивчення основ та поглиблених концепцій програмування, веб-розробки, створення алгоритмів та побудова власних проектів.',
    achievements: [
      'Освоєння HTML/CSS, JavaScript та Python',
      'Розробка веб-додатків та ботів',
      'Командна робота та практичні проєкти'
    ]
  },
  {
    period: '2023 — Теперішній час',
    role: 'Засновник & Головний розробник Jarvis',
    organization: 'Ecosystem of Jarvis Assistants',
    type: 'project',
    description: 'Створення трьох унікальних версій асистента Jarvis для різних платформ (Discord, Telegram, PC OS).',
    achievements: [
      'Написано 3000+ рядків коду Python для Discord бота',
      'Створено голосовий асистент керування ноутбуком',
      'Інтегровано AI-технології в Telegram бота'
    ]
  },
  {
    period: '2022 — Теперішній час',
    role: 'Капітан & Лідер клану',
    organization: 'Gaming Clan Community',
    type: 'leadership',
    description: 'Лідерство та розвиток ігрової спільноти понад 100 активних гравців протягом двох років.',
    achievements: [
      'Зростання спільноти до 100+ учасників',
      'Автоматизація менеджменту через власного Discord-бота',
      'Організація турнірів та тактичних дій'
    ]
  },
  {
    period: 'Постійно',
    role: 'Спортсмен (Баскетбол)',
    organization: 'Спортивна секція, Новояворівськ',
    type: 'leadership',
    description: 'Регулярні тренування з баскетболу, розвиток командного духу, швидкості прийняття рішень та витривалості.',
    achievements: [
      'Розвиток лідерських якостей на майданчику',
      'Дисципліна та вміння працювати в команді'
    ]
  }
];
