import { Project, Skill, Service, Reason, LocalizedString } from './types';

export const LANGUAGES = [
  { code: 'uz', name: "O'zbek", flag: "🇺🇿" },
  { code: 'en', name: "English", flag: "🇬🇧" },
  { code: 'ru', name: "Русский", flag: "🇷🇺" }
];

export const TRANSLATIONS = {
  uz: {
    nav: {
      home: "Bosh Sahifa",
      about: "Men Haqimda",
      services: "Xizmatlar",
      skills: "Ko'nikmalar",
      projects: "Loyihalar",
      contact: "Bog'lanish",
      hire: "Ishga Yollash"
    },
    hero: {
      greeting: "Salom, men",
      role: "Web & Python Dasturchi",
      description: "Men toza arxitektura va real funksionallikka ega zamonaviy, tezkor va foydalanuvchiga yo'naltirilgan web-ilovalarni yarataman.",
      ctaPrimary: "Ishlarimni Ko'rish",
      ctaSecondary: "Bog'lanish",
      status: "Yangi loyihalar uchun ochiqman"
    },
    about: {
      title: "Men Haqimda",
      role: "Dasturchi",
      description: "Men murakkab muammolarni texnologiya orqali hal qilishga ishtiyoqmand Web va Python dasturchisiman. Tajribam web-ilovalar, Telegram botlar va avtomatlashtirish tizimlarini qamrab oladi. Kod sifati va foydalanuvchi tajribasi men uchun birinchi o'rinda.",
      stats: {
        experience: "Yillik Tajriba",
        projects: "Bitgan Loyihalar"
      },
      stack: "Texnologiyalar"
    },
    services: {
      title: "Xizmatlarim",
      subtitle: "Biznesingiz uchun raqamli yechimlar"
    },
    skills: {
      title: "Texnik Arsenal",
      subtitle: "Raqamli muammolarni hal qilish qurollarim"
    },
    projects: {
      title: "Tanlangan Ishlar",
      subtitle: "Dizayn va muhandislik chorrahasi",
      viewCode: "Kodini Ko'rish",
      liveDemo: "Jonli Demo"
    },
    whyMe: {
      title: "Nega Men?",
      description: "Men shunchaki kod yozmayman; men yechim taklif qilaman. Mening yondashuvim texnik tajribani mahsulot talablarini chuqur tushunish bilan birlashtiradi.",
      cta: "Suhbatni Boshlash"
    },
    contact: {
      title: "Hamkorlik Qilamiz",
      description: "Loyihangiz bormi yoki yangi g'oyani muhokama qilmoqchimisiz? Men yangi imkoniyatlar uchun ochiqman.",
      form: {
        name: "Ismingiz",
        email: "Email Manzil",
        message: "Xabar",
        send: "Yuborish"
      }
    },
    ai: {
      greeting: "Salom! Men Abdulbasirning AI yordamchisiman. Qanday yordam bera olaman?",
      placeholder: "Savol bering...",
      thinking: "O'ylayapman...",
      prompts: [
        "Ko'nikmalaringiz qanday?",
        "Eng yaxshi loyihangiz qaysi?",
        "Siz bilan qanday bog'lanish mumkin?",
        "Python bilan ishlaysizmi?"
      ]
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      hire: "Hire Me"
    },
    hero: {
      greeting: "Hello, I’m",
      role: "Web & Python Developer",
      description: "I design and build modern, scalable, and user-focused web applications with clean architecture and real-world functionality.",
      ctaPrimary: "View My Work",
      ctaSecondary: "Contact Me",
      status: "Available for new projects"
    },
    about: {
      title: "About Me",
      role: "The Developer",
      description: "I am a motivated Web & Python Developer passionate about solving real problems through technology. My expertise covers web apps, Telegram bots, and automation systems. Clean code and user experience are my top priorities.",
      stats: {
        experience: "Years Experience",
        projects: "Projects Done"
      },
      stack: "Core Tech Stack"
    },
    services: {
      title: "What I Do",
      subtitle: "Digital solutions for your business"
    },
    skills: {
      title: "Technical Arsenal",
      subtitle: "Tools I use to conquer digital challenges"
    },
    projects: {
      title: "Selected Works",
      subtitle: "Showcasing the intersection of design and engineering",
      viewCode: "View Code",
      liveDemo: "Live Demo"
    },
    whyMe: {
      title: "Why Work With Me?",
      description: "I don't just write code; I provide solutions. My approach combines technical expertise with a deep understanding of product requirements.",
      cta: "Start a Conversation"
    },
    contact: {
      title: "Let's Work Together",
      description: "Have a project in mind or want to discuss a new idea? I'm available for new opportunities.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message"
      }
    },
    ai: {
      greeting: "Hello! I am Abdulbasir's AI Assistant. How can I help you?",
      placeholder: "Ask me anything...",
      thinking: "Thinking...",
      prompts: [
        "What are your main skills?",
        "Tell me about your best project.",
        "How can I contact you?",
        "Do you work with Python?"
      ]
    }
  },
  ru: {
    nav: {
      home: "Главная",
      about: "Обо мне",
      services: "Услуги",
      skills: "Навыки",
      projects: "Проекты",
      contact: "Контакты",
      hire: "Нанять"
    },
    hero: {
      greeting: "Привет, я",
      role: "Web & Python Разработчик",
      description: "Я создаю современные, масштабируемые и удобные веб-приложения с чистой архитектурой и реальным функционалом.",
      ctaPrimary: "Мои работы",
      ctaSecondary: "Связаться",
      status: "Открыт для предложений"
    },
    about: {
      title: "Обо мне",
      role: "Разработчик",
      description: "Я мотивированный Web и Python разработчик, увлеченный решением реальных задач с помощью технологий. Мой опыт включает веб-приложения, Telegram-ботов и системы автоматизации.",
      stats: {
        experience: "Лет опыта",
        projects: "Проектов завершено"
      },
      stack: "Стек технологий"
    },
    services: {
      title: "Мои услуги",
      subtitle: "Цифровые решения для вашего бизнеса"
    },
    skills: {
      title: "Технический Арсенал",
      subtitle: "Инструменты для решения цифровых задач"
    },
    projects: {
      title: "Избранные работы",
      subtitle: "Пересечение дизайна и инженерии",
      viewCode: "Код",
      liveDemo: "Демо"
    },
    whyMe: {
      title: "Почему я?",
      description: "Я не просто пишу код, я предлагаю решения. Мой подход сочетает техническую экспертизу с глубоким пониманием требований продукта.",
      cta: "Начать обсуждение"
    },
    contact: {
      title: "Давайте сотрудничать",
      description: "Есть проект или хотите обсудить идею? Я открыт для новых возможностей.",
      form: {
        name: "Имя",
        email: "Email",
        message: "Сообщение",
        send: "Отправить"
      }
    },
    ai: {
      greeting: "Привет! Я AI-ассистент Абдулбасира. Чем могу помочь?",
      placeholder: "Спросите что угодно...",
      thinking: "Думаю...",
      prompts: [
        "Какие твои навыки?",
        "Расскажи о лучшем проекте.",
        "Как с тобой связаться?",
        "Ты работаешь с Python?"
      ]
    }
  }
};

export const SERVICES: Service[] = [
  { 
    title: { en: "Web App Development", uz: "Web Ilovalar", ru: "Веб-приложения" },
    description: { en: "Building responsive, high-performance web applications using modern technologies.", uz: "Zamonaviy texnologiyalar yordamida tezkor web ilovalar yaratish.", ru: "Создание адаптивных и высокопроизводительных веб-приложений." },
    icon: "Layout"
  },
  { 
    title: { en: "Backend with Python", uz: "Python Backend", ru: "Backend на Python" },
    description: { en: "Robust server-side logic and APIs using Django and Flask.", uz: "Django va Flask yordamida kuchli server va API tizimlari.", ru: "Надежная серверная логика и API с использованием Django и Flask." },
    icon: "Server"
  },
  { 
    title: { en: "Telegram Bots", uz: "Telegram Botlar", ru: "Telegram Боты" },
    description: { en: "Creating advanced automation bots with payment and API integrations.", uz: "To'lov tizimlari va API integratsiyalashgan murakkab botlar.", ru: "Создание продвинутых ботов автоматизации с интеграцией платежей." },
    icon: "MessageSquareCode"
  },
  { 
    title: { en: "API Integration", uz: "API Integratsiya", ru: "Интеграция API" },
    description: { en: "Connecting disparate systems and automating workflows efficiently.", uz: "Turli tizimlarni bog'lash va ish jarayonlarini avtomatlashtirish.", ru: "Соединение разрозненных систем и автоматизация рабочих процессов." },
    icon: "Workflow"
  },
  { 
    title: { en: "Responsive Design", uz: "Moslashuvchan Dizayn", ru: "Адаптивный дизайн" },
    description: { en: "Ensuring your website looks perfect on mobile, tablet, and desktop devices.", uz: "Saytning barcha qurilmalarda mukammal ko'rinishini ta'minlash.", ru: "Обеспечение идеального отображения на всех устройствах." },
    icon: "Smartphone"
  }
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "Language", icon: "🐍" },
  { name: "JavaScript", category: "Language", icon: "🟨" },
  { name: "HTML5", category: "Language", icon: "🌐" },
  { name: "CSS3", category: "Language", icon: "🎨" },
  { name: "SQL", category: "Language", icon: "🗄️" },
  { name: "Django", category: "Framework", icon: "🟩" },
  { name: "Flask", category: "Framework", icon: "🌶️" },
  { name: "Telegram API", category: "Framework", icon: "🤖" },
  { name: "Git", category: "Tool", icon: "📦" },
  { name: "GitHub", category: "Tool", icon: "🐙" },
  { name: "REST APIs", category: "Tool", icon: "🔌" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "MAKHSUDOV WEB",
    category: { en: "Education", uz: "Ta'lim", ru: "Образование" },
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop",
    description: { 
      en: "An educational YouTube channel resource focused on practical Python tutorials.", 
      uz: "Amaliy Python darslariga yo'naltirilgan ta'limiy YouTube kanali.",
      ru: "Образовательный YouTube-канал с практическими уроками по Python."
    },
    technologies: ["Python", "Video Production", "Education"],
    demoUrl: "https://youtube.com/@MAKHSUDOV_WEB",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "Telegram Bot System",
    category: { en: "Automation", uz: "Avtomatlashtirish", ru: "Автоматизация" },
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    description: {
      en: "Complex automation bots featuring secure login/register systems and API integrations.",
      uz: "Xavfsiz kirish tizimi va API integratsiyasiga ega murakkab botlar.",
      ru: "Сложные боты автоматизации с системами входа и интеграцией API."
    },
    technologies: ["Python", "Aiogram", "SQL", "APIs"],
    demoUrl: "https://t.me/USD_077",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Bo‘yGrow+",
    category: { en: "Mobile Concept", uz: "Mobil Konsept", ru: "Мобильный Концепт" },
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=1000&auto=format&fit=crop",
    description: {
      en: "Android application concept designed for personal growth tracking.",
      uz: "Shaxsiy rivojlanishni kuzatish uchun Android ilova konsepti.",
      ru: "Концепт Android-приложения для отслеживания личностного роста."
    },
    technologies: ["Android", "UI/UX", "Planning"],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 4,
    title: "Kawaii Anime UZ",
    category: { en: "Web Platform", uz: "Web Platforma", ru: "Веб-платформа" },
    image: "https://images.unsplash.com/photo-1626544827763-d516dce335ca?q=80&w=1000&auto=format&fit=crop",
    description: {
      en: "A comprehensive web platform for anime enthusiasts.",
      uz: "Anime ixlosmandlari uchun keng qamrovli web platforma.",
      ru: "Комплексная веб-платформа для любителей аниме."
    },
    technologies: ["Web", "AI Concepts", "Database"],
    demoUrl: "#",
    githubUrl: "#"
  }
];

export const REASONS: Reason[] = [
  { 
    title: { en: "Real Experience", uz: "Haqiqiy Tajriba", ru: "Реальный опыт" }, 
    description: { en: "Proven track record in delivering functional projects.", uz: "Ishlaydigan loyihalarni yetkazib berish bo'yicha tasdiqlangan tajriba.", ru: "Доказанный опыт в реализации функциональных проектов." }
  },
  { 
    title: { en: "Clean Code", uz: "Toza Kod", ru: "Чистый код" }, 
    description: { en: "I write structured, maintainable, and readable code.", uz: "Men tushunarli va tartibli kod yozaman.", ru: "Я пишу структурированный, поддерживаемый и читаемый код." }
  },
  { 
    title: { en: "Problem Solver", uz: "Muammo Yechimi", ru: "Решение проблем" }, 
    description: { en: "I focus on finding efficient solutions to complex logic challenges.", uz: "Murakkab mantiqiy muammolarga samarali yechim topishga e'tibor qarataman.", ru: "Фокусируюсь на поиске эффективных решений сложных задач." }
  },
  { 
    title: { en: "Performance", uz: "Tezlik", ru: "Производительность" }, 
    description: { en: "Optimizing applications for speed and scalability.", uz: "Ilovalarni tezlik va masshtablilik uchun optimallashtirish.", ru: "Оптимизация приложений для скорости и масштабируемости." }
  },
  { 
    title: { en: "Communication", uz: "Aloqa", ru: "Коммуникация" }, 
    description: { en: "Clear and transparent reporting throughout the development cycle.", uz: "Rivojlanish davomida aniq va shaffof hisobot.", ru: "Четкая и прозрачная отчетность на протяжении всего цикла разработки." }
  },
];

export const CONTACT_INFO = {
  telegramWork: "@USD_077",
  telegramPersonal: "@Makhsudov_17",
  youtube: "MAKHSUDOV WEB",
  instagram: "@makhsudov_17_",
  email: "contact@makhsudov.dev",
  links: {
    telegramWork: "https://t.me/USD_077",
    telegramPersonal: "https://t.me/Makhsudov_17",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com/makhsudov_17_"
  }
};

export const HERO_CONTENT = {
  name: "Abdulbasir Maqsudov",
  role: "Web & Python Developer"
};

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];
