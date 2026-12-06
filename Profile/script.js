(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  /* ---------- Text ---------- */
  const text = {
    ar: {
      title: 'غنى العتيبي | مطوّرة ويب وألعاب',
      skip: 'تخطَّ إلى المحتوى', name: 'غنى العتيبي', theme: 'تبديل المظهر', menu: 'القائمة',
      nav_experience: 'الخبرة', nav_games: 'الألعاب', nav_web: 'مواقع الويب', nav_skills: 'المهارات',
      nav_education: 'التعليم', nav_contact: 'تواصل',

      status: 'متاحة للعمل بدوام كامل — الرياض',
      role: 'مطوّرة ويب وألعاب',
      lede: 'أنهيت التدريب التعاوني في Shafra Games، حيث عملت على ألعاب Unity من الفكرة إلى النسخة القابلة للتشغيل على الجوال والكمبيوتر. قبلها بنيت مواقع ويب كاملة بـ PHP وMySQL وJavaScript. أبحث الآن عن وظيفة أطوّر فيها منتجات حقيقية ضمن فريق.',
      cta_email: 'راسليني على البريد',
      f_training: 'التدريب التعاوني', f_done: '— مكتمل', f_diploma: 'الدبلوم', f_diploma_v: 'البرمجة وتطوير الويب',
      f_gpa: 'المعدل التراكمي', f_focus: 'أعمل على', f_focus_v: 'Unity و C# · الويب الكامل',

      exp_title: 'الخبرة',
      exp_role: 'متدرّبة تطوير ألعاب (تدريب تعاوني)', exp_place: 'الرياض',
      exp_p1: 'طوّرت لعبة The Game Knows، لعبة رعب نفسي ثلاثية الأبعاد للجوال من 20 طابقًا، وهي اللعبة الفائزة في هاكاثون التدريب: صمّمت الطوابق وبرمجت ألغازها وأبوابها وأهدافها.',
      exp_p2: 'جهّزت نماذج ثلاثية الأبعاد للجوال بـ Blender وMixamo، ومنها شخصية «الشاهد».',
      exp_p3: 'حسّنت الأداء على الجوال، وأضفت دعم العربية والإنجليزية والأصوات، وأخرجت نسخًا لـ iOS وأندرويد وويندوز.',
      exp_p4: 'عملت ضمن فريق على لعبة WICK: كل عضو على فرعه في Git، ثم ندمج التعديلات مع الفرع الرئيسي.',

      games_title: 'الألعاب', games_sub: 'لعبتان من Unity عملت عليهما خلال التدريب في Shafra Games.',
      g_tgk: 'رعب نفسي ثلاثي الأبعاد بمنظور الشخص الأول للجوال. اللعبة تتذكّر ما يفعله اللاعب وتبني ألغازها عليه، عبر 20 طابقًا وثلاث نهايات.',
      g_tgk_meta: 'الفائزة في الهاكاثون · iOS وأندرويد وويندوز',
      g_twb: 'لعبة ثلاثية الأبعاد طوّرناها كفريق ضمن التدريب، بنسخة جاهزة للتشغيل على ويندوز.',
      g_wick: 'لعبة مغامرات في عالم مرسوم يدويًا تحكمه الشموع. طوّرناها كفريق في Unity، وأعمل فيها على فرعي الخاص في Git وأدمج مع الفرع الرئيسي.',
      g_runner: 'لعبة جري لا نهائي ثنائية الأبعاد: قفز فوق العوائق، خلفيات متحركة، ونقاط تزيد مع الوقت.',
      g_team: 'مشروع فريق', g_solo: 'مشروع فردي',
      alt_tgk: 'الشاشة الرئيسية للعبة The Game Knows',
      alt_wick: 'الشاشة الرئيسية للعبة WICK',

      web_title: 'مواقع الويب', web_sub: 'أنظمة ويب بنيتها خلال الدراسة، من الواجهة إلى قاعدة البيانات.',
      w_usra_name: 'أُسَر',
      w_usra: 'منصة تجمع الأسر المنتجة في مكان واحد: العميل يتصفح منتجات الأسر ويطلب منها، وكل أسرة لها لوحة تحكم تدير منها شغلها كاملًا.',
      w_usra_f1: 'لوحة تحكم بإجمالي المبيعات والطلبات ورسم للمبيعات اليومية', w_usra_f2: 'إدارة المنتجات والمخزون مع تنبيه عند انخفاض الكمية',
      w_usra_f3: 'سلة مشتريات للعملاء، وطلبات وفواتير تُحفظ في قاعدة البيانات', w_usra_f4: 'مساعد ذكي يقترح كميات الإنتاج ويتوقع الطلب', w_live: 'منشور على الإنترنت',
      w_lib_name: 'نظام إدارة مكتبة',
      w_lib: 'إضافة الكتب والبحث فيها وتبديل حالتها بين متاح ومُعار، مع عدّاد للإجمالي. يعمل في المتصفح بـ JavaScript فقط بدون قاعدة بيانات.',
      w_rate: 'موقع لتقييم ألعاب الفيديو: يقرأ الزائر آراء اللاعبين قبل ما يجرب اللعبة، ويضيف مراجعته وتقييمه، ويُحسب متوسط التقييم مباشرة من قاعدة بيانات MySQL.',
      w_rate_f1: 'صفحة رئيسية تعرض كل الألعاب مع متوسط تقييمها وعدد المراجعات', w_rate_f2: 'صفحة لكل لعبة فيها المراجعات السابقة ونموذج لإضافة مراجعة من 1 إلى 5 نجوم',
      w_rate_f3: 'إضافة الألعاب وحذفها، وتصنيفات بألوان مميزة',
      w_sms_name: 'نظام إدارة بيانات الطلاب',
      w_sms: 'إضافة سجلات الطلاب وتعديلها وحذفها (CRUD) مع حفظها في قاعدة بيانات MySQL.',
      visit: 'زيارة الموقع', code: 'الكود على GitHub',
      alt_usra: 'لوحة تحكم الأسرة في موقع أُسَر', alt_lib: 'واجهة نظام إدارة المكتبة',
      alt_rate: 'واجهة موقع Rategames', alt_sms: 'واجهة نظام إدارة بيانات الطلاب',

      skills_title: 'المهارات', s_games: 'تطوير الألعاب', s_3d: 'النمذجة والتحريك', s_web: 'الويب',
      s_db: 'قواعد البيانات', s_tools: 'الأدوات', s_lang: 'اللغات', s_lang_v: 'العربية (الأم)، الإنجليزية',

      edu_title: 'التعليم', edu_degree: 'دبلوم البرمجة وتطوير الويب', edu_college: 'الكلية التقنية الرقمية للبنات، الرياض',
      certs_title: 'الشهادات', view: 'عرض',
      c_gdg: 'معسكر محاكاة الروبوتات في Unity', c_gdg_by: 'Google Developer Groups on Campus — القصيم',
      c_satr: 'C# و Unity (4 دورات)', c_satr_by: 'سطر — أكاديمية طويق', c_cisco_by: 'أكاديمية سيسكو للشبكات',

      contact_title: 'تواصل معي', contact_sub: 'أبحث عن وظيفة في تطوير الألعاب أو الويب. يسعدني أن أسمع منك.',
      copy: 'نسخ البريد', copied: 'تم نسخ البريد', top: 'العودة للأعلى'
    },
    en: {
      title: 'Gena Alotaibi | Web & Game Developer',
      skip: 'Skip to content', name: 'Gena Alotaibi', theme: 'Toggle theme', menu: 'Menu',
      nav_experience: 'Experience', nav_games: 'Games', nav_web: 'Web', nav_skills: 'Skills',
      nav_education: 'Education', nav_contact: 'Contact',

      status: 'Open to full-time roles — Riyadh',
      role: 'Web & Game Developer',
      lede: 'I completed my cooperative training at Shafra Games, where I worked on Unity games from first idea to playable builds for mobile and PC. Before that I built full web applications with PHP, MySQL and JavaScript. I’m now looking for a role where I can build real products with a team.',
      cta_email: 'Email me',
      f_training: 'Cooperative training', f_done: '— completed', f_diploma: 'Diploma', f_diploma_v: 'Programming & Web Development',
      f_gpa: 'GPA', f_focus: 'Working with', f_focus_v: 'Unity & C# · Full-stack web',

      exp_title: 'Experience',
      exp_role: 'Game Development Trainee (co-op)', exp_place: 'Riyadh',
      exp_p1: 'Developed The Game Knows, a 20-floor 3D psychological horror game for mobile and the winning game of the training hackathon. Designed the floors and programmed their puzzles, doors and objectives.',
      exp_p2: 'Prepared mobile-ready 3D models in Blender and Mixamo, including the main character, “The Witness”.',
      exp_p3: 'Optimised mobile performance, added Arabic/English support and audio, and shipped iOS, Android and Windows builds.',
      exp_p4: 'Worked in a team on WICK: each member on their own Git branch, merging changes into main.',

      games_title: 'Games', games_sub: 'Two Unity games I worked on during my training at Shafra Games.',
      g_tgk: 'First-person 3D psychological horror for mobile. The game remembers what the player does and builds its puzzles around it, across 20 floors and three endings.',
      g_tgk_meta: 'Hackathon winner · iOS, Android, Windows',
      g_twb: 'A 3D game we built as a team during training, with a playable Windows build.',
      g_wick: 'An adventure set in a hand-drawn world ruled by candles. Built as a team in Unity; I work on my own Git branch and merge into main.',
      g_runner: 'A 2D endless runner: jump over obstacles, scrolling backgrounds, and a score that grows over time.',
      g_team: 'Team project', g_solo: 'Solo project',
      alt_tgk: 'Main menu of The Game Knows',
      alt_wick: 'Main menu of WICK',

      web_title: 'Web projects', web_sub: 'Web systems I built during my studies, from interface to database.',
      w_usra_name: 'Usra',
      w_usra: 'A marketplace for home-based businesses: customers browse and order their products, and each business runs everything from its own dashboard.',
      w_usra_f1: 'Dashboard with total sales, orders and a daily sales chart', w_usra_f2: 'Product and inventory management with low-stock alerts',
      w_usra_f3: 'Customer cart, with orders and invoices stored in the database', w_usra_f4: 'Smart assistant that suggests production quantities and forecasts demand', w_live: 'Live online',
      w_lib_name: 'Library Management System',
      w_lib: 'Add, search and delete books and switch them between available and borrowed, with live totals. Runs in the browser with plain JavaScript and no database.',
      w_rate: 'A video game review site: visitors read what players think before trying a game, post their own review and rating, and the average updates straight from MySQL.',
      w_rate_f1: 'Home page listing every game with its average rating and review count', w_rate_f2: 'A page per game with past reviews and a 1–5 star review form',
      w_rate_f3: 'Add and delete games, with colour-coded categories',
      w_sms_name: 'Student Management System',
      w_sms: 'Create, edit and delete student records (CRUD), stored in a MySQL database.',
      visit: 'Visit site', code: 'Code on GitHub',
      alt_usra: 'Business dashboard in the Usra platform', alt_lib: 'Library Management System interface',
      alt_rate: 'Rategames interface', alt_sms: 'Student Management System interface',

      skills_title: 'Skills', s_games: 'Game development', s_3d: 'Modelling & animation', s_web: 'Web',
      s_db: 'Databases', s_tools: 'Tools', s_lang: 'Languages', s_lang_v: 'Arabic (native), English',

      edu_title: 'Education', edu_degree: 'Diploma in Programming & Web Development', edu_college: 'Digital Technical College for Girls, Riyadh',
      certs_title: 'Certificates', view: 'View',
      c_gdg: 'Unity Robotics Simulation Camp', c_gdg_by: 'Google Developer Groups on Campus — Qassim',
      c_satr: 'C# & Unity (4 courses)', c_satr_by: 'Satr — Tuwaiq Academy', c_cisco_by: 'Cisco Networking Academy',

      contact_title: 'Get in touch', contact_sub: 'I’m looking for a game or web development role. I’d be glad to hear from you.',
      copy: 'Copy email', copied: 'Email copied', top: 'Back to top'
    }
  };

  /* ---------- Language ---------- */
  const langBtn = $('#langToggle');
  function setLang(lang) {
    const t = text[lang];
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.lang = lang;
    $$('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v !== undefined) el.textContent = v; });
    $$('[data-i18n-alt]').forEach(el => { const v = t[el.dataset.i18nAlt]; if (v !== undefined) el.alt = v; });
    document.title = t.title;
    langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    langBtn.lang = lang === 'ar' ? 'en' : 'ar';
    store.set('lang', lang);
  }
  langBtn.addEventListener('click', () => setLang(root.dataset.lang === 'ar' ? 'en' : 'ar'));
  const saved = store.get('lang');
  setLang(saved === 'en' || saved === 'ar' ? saved : ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en'));

  /* ---------- Theme ---------- */
  const themeBtn = $('#themeToggle');
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme || (dark.matches ? 'dark' : 'light')) === 'dark';
  const paintTheme = () => themeBtn.setAttribute('aria-pressed', String(isDark()));
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
    paintTheme();
  });
  dark.addEventListener('change', paintTheme);
  paintTheme();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Current section in nav ---------- */
  const links = $$('#nav a');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => a.setAttribute('aria-current', a.hash === '#' + en.target.id ? 'true' : 'false'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(s => spy.observe(s));

  /* ---------- Screenshots: game title card until an image exists; hide missing web shots ---------- */
  $$('.shot img').forEach(img => {
    const fig = img.closest('.shot');
    const fail = () => {
      if (fig.classList.contains('shot-game')) fig.classList.add('is-empty');
      else fig.hidden = true;
    };
    const ok = () => { fig.hidden = false; fig.classList.remove('is-empty'); };
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
    img.addEventListener('error', fail);
    img.addEventListener('load', ok);
  });

  /* ---------- Copy email ---------- */
  const toast = $('#toast');
  let timer;
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2000);
  };
  $('#copyEmail').addEventListener('click', async () => {
    const email = 'Genaaldajani@gmail.com';
    try { await navigator.clipboard.writeText(email); showToast(text[root.dataset.lang].copied); }
    catch { showToast(email); }
  });

  $('#year').textContent = new Date().getFullYear();
})();
