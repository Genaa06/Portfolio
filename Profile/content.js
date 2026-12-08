/* =========================================================================
   Site content — the only place to edit text.
   Every string is { ar, en }. Facts come from Ghina's co-op final report,
   her GitHub repositories and her certificates.
   ========================================================================= */
window.SITE = {
  person: {
    email: 'Genaaldajani@gmail.com',
    github: 'https://github.com/Genaa06',
    githubLabel: 'github.com/Genaa06',
    linkedin: 'https://www.linkedin.com/in/ghina-alotaibi-270059402',
    linkedinLabel: 'linkedin.com/in/ghina-alotaibi-270059402',
    cv: { ar: 'CV-Ghina-Alotaibi-AR.pdf', en: 'CV-Ghina-Alotaibi-EN.pdf' }
  },

  ui: {
    ar: {
      title: 'غنى العتيبي — مطوّرة ويب',
      skip: 'تخطَّ إلى المحتوى',
      nav: { about: 'نبذة', experience: 'الخبرة', work: 'الأعمال', skills: 'المهارات', education: 'التعليم', contact: 'تواصل' },
      menu: 'القائمة', close: 'إغلاق', langSwitch: 'English',
      status: 'حديثة تخرج · متاحة لفرص عمل جديدة',
      fullName: 'غنى العتيبي',
      role: 'مطوّرة ويب',
      tagline: 'أبني تطبيقات ويب متكاملة من الواجهة إلى قاعدة البيانات، مع خبرة في تطوير الألعاب بمحرك Unity.',
      ctaWork: 'استكشف أعمالي', ctaContact: 'تواصل معي', cv: 'السيرة الذاتية', cvGroup: 'تحميل السيرة الذاتية، اختر اللغة', cvAriaAr: 'تحميل السيرة الذاتية بالعربية، ملف PDF', cvAriaEn: 'تحميل السيرة الذاتية بالإنجليزية، ملف PDF',
      heroFacts: [
        { k: 'التدريب التعاوني', v: 'Shafra Games' },
        { k: 'المعدل التراكمي', v: '4.89 / 5' },
        { k: 'المدينة', v: 'الرياض' }
      ],
      scroll: 'مرّر للأسفل',
      coreLabel: 'مجسّم تفاعلي: كرة من النقاط تدور حولها أدواتي الأساسية',

      aboutTitle: 'نبذة عني',
      aboutLead: 'خريجة حديثة ومطوّرة ويب أركّز على بناء أنظمة عملية مرتبطة بقواعد البيانات، بواجهات واضحة تعمل على كل الشاشات.',
      aboutBody: [
        'تخرجت من دبلوم البرمجة وتطوير الويب في الكلية التقنية الرقمية للبنات بالرياض بمعدل 4.89 من 5، ولديّ خبرة في تطوير أنظمة الويب باستخدام PHP وMySQL وJavaScript وبناء واجهات متجاوبة.',
        'أكملت التدريب التعاوني في شركة شفرة للألعاب، وشاركت فيه في تطوير منصة ويب منشورة وأنظمة مرتبطة بقواعد البيانات، إلى جانب تطوير ألعاب بمحرك Unity ولغة C#.',
        'أسعى إلى الانضمام إلى فريق تطوير ويب احترافي أسهم فيه بمهاراتي التقنية وأواصل تطويرها.'
      ],
      aboutFacts: [
        { k: 'التخصص', v: 'تطوير الويب، مع خبرة في تطوير الألعاب' },
        { k: 'أدواتي الأساسية', v: 'PHP · MySQL · JavaScript · HTML · CSS' },
        { k: 'اللغات', v: 'العربية · الإنجليزية' },
        { k: 'التوفر', v: 'متاحة للعمل فورًا' }
      ],

      expTitle: 'الخبرة العملية',
      expIntro: 'تدريب تعاوني في قسم تطوير الألعاب.',
      duration: n => `${n} أشهر`,
      present: 'حتى الآن',
      respTitle: 'ما كنت أعمل عليه',
      toolsTitle: 'الأدوات',

      workTitle: 'أعمال مختارة',
      workIntro: 'أنظمة ويب بنيتها في التدريب والدراسة، إلى جانب ألعاب طوّرتها بمحرك Unity. اضغط على أي مشروع لتفاصيله.',
      filters: { all: 'الكل', game: 'ألعاب', web: 'ويب' },
      details: 'التفاصيل', live: 'زيارة الموقع', code: 'الكود', noLinks: 'الكود خاص بجهة التدريب',
      type: 'النوع', myRole: 'ما قمت به', highlights: 'أبرز المزايا', stack: 'التقنيات', statusLabel: 'الحالة', problem: 'المشكلة التي يحلها', tech: 'تفاصيل تقنية', overview: 'نظرة عامة',
      prev: 'المشروع السابق', next: 'المشروع التالي',

      skillsTitle: 'المهارات التقنية',
      skillsIntro: 'التقنيات والأدوات التي أعمل بها، مقسّمة حسب المجال.',

      eduTitle: 'التعليم والشهادات',
      degree: 'دبلوم البرمجة وتطوير الويب',
      college: 'الكلية التقنية الرقمية للبنات — الرياض',
      gpaLabel: 'المعدل التراكمي',
      gpaAria: 'المعدل التراكمي 4.89 من 5',
      eduNote: 'تخرجت عام 2026 بعد إكمال التدريب التعاوني في شركة شفرة للألعاب.',
      certsTitle: 'الشهادات',
      view: 'عرض الشهادة',

      contactTitle: 'عندك فرصة أو مشروع؟',
      contactBody: 'يسعدني التواصل مع الشركات وفرق التطوير بخصوص الوظائف والتعاون في الويب أو الألعاب.',
      copy: 'نسخ البريد', copied: 'تم نسخ البريد', copyFail: 'انسخ البريد يدويًا', cvAr: 'السيرة الذاتية بالعربية (PDF)', cvEn: 'السيرة الذاتية بالإنجليزية (PDF)',
      location: 'الرياض، المملكة العربية السعودية',
      top: 'العودة للأعلى',
      footerNote: 'صُمّم وبُني يدويًا بـ HTML وCSS وJavaScript.'
    },
    en: {
      title: 'Ghina Alotaibi — Web Developer',
      skip: 'Skip to content',
      nav: { about: 'About', experience: 'Experience', work: 'Work', skills: 'Skills', education: 'Education', contact: 'Contact' },
      menu: 'Menu', close: 'Close', langSwitch: 'العربية',
      status: 'Recent graduate · open to new opportunities',
      fullName: 'Ghina Alotaibi',
      role: 'Web Developer',
      tagline: 'I build complete web applications, from the interface to the database, with hands-on game development experience in Unity.',
      ctaWork: 'Explore my work', ctaContact: 'Get in touch', cv: 'Download CV', cvGroup: 'Download CV, choose a language', cvAriaAr: 'Download CV in Arabic, PDF', cvAriaEn: 'Download CV in English, PDF',
      heroFacts: [
        { k: 'Co-op training', v: 'Shafra Games' },
        { k: 'GPA', v: '4.89 / 5' },
        { k: 'Based in', v: 'Riyadh' }
      ],
      scroll: 'Scroll',
      coreLabel: 'Interactive object: a point sphere with my core tools orbiting it',

      aboutTitle: 'About',
      aboutLead: 'A recent graduate and web developer focused on practical, database-driven systems with clear interfaces that work on every screen.',
      aboutBody: [
        'I graduated with a Diploma in Programming and Web Development from the Digital Technical College for Girls in Riyadh with a GPA of 4.89/5, and have experience developing web systems in PHP, MySQL and JavaScript and building responsive interfaces.',
        'I completed my cooperative training at Shafra Games, where I contributed to a live web platform and database-driven systems, alongside game development in Unity and C#.',
        'I am seeking to join a professional web development team where I can contribute my technical skills and continue to develop them.'
      ],
      aboutFacts: [
        { k: 'Focus', v: 'Web development, with game development experience' },
        { k: 'Core tools', v: 'PHP · MySQL · JavaScript · HTML · CSS' },
        { k: 'Languages', v: 'Arabic · English' },
        { k: 'Availability', v: 'Available to start now' }
      ],

      expTitle: 'Experience',
      expIntro: 'Cooperative training in the game development department.',
      duration: n => `${n} months`,
      present: 'Present',
      respTitle: 'What I worked on',
      toolsTitle: 'Tools',

      workTitle: 'Selected work',
      workIntro: 'Web systems I built during training and study, alongside games developed in Unity. Open any project for the details.',
      filters: { all: 'All', game: 'Games', web: 'Web' },
      details: 'Details', live: 'Visit site', code: 'Code', noLinks: 'Code belongs to the training company',
      type: 'Type', myRole: 'What I did', highlights: 'Key features', stack: 'Stack', statusLabel: 'Status', problem: 'The problem', tech: 'Technical details', overview: 'Overview',
      prev: 'Previous project', next: 'Next project',

      skillsTitle: 'Skills',
      skillsIntro: 'Technologies and tools I work with, grouped by area.',

      eduTitle: 'Education & certificates',
      degree: 'Diploma in Programming & Web Development',
      college: 'Digital Technical College for Girls — Riyadh',
      gpaLabel: 'GPA',
      gpaAria: 'GPA 4.89 out of 5',
      eduNote: 'Graduated in 2026 after completing cooperative training at Shafra Games.',
      certsTitle: 'Certificates',
      view: 'View certificate',

      contactTitle: 'Have a role or a project in mind?',
      contactBody: 'I’d be glad to hear from companies and teams about roles and collaboration in web or game development.',
      copy: 'Copy email', copied: 'Email copied', copyFail: 'Copy the email manually', cvAr: 'CV in Arabic (PDF)', cvEn: 'CV in English (PDF)',
      location: 'Riyadh, Saudi Arabia',
      top: 'Back to top',
      footerNote: 'Designed and hand-built with HTML, CSS and JavaScript.'
    }
  },

  experience: {
    company: { ar: 'شفرة للألعاب (Shafra Games)', en: 'Shafra Games' },
    title: { ar: 'متدرّبة تطوير مواقع ويب وألعاب — تدريب تعاوني', en: 'Web and Game Development Trainee — Cooperative Training' },
    dept: { ar: 'قسم تطوير الألعاب', en: 'Game Development Department' },
    mode: { ar: 'عن بُعد وحضوري', en: 'Remote & on-site' },
    start: '2026-09-01',
    end: '2026-11-30',
    summary: {
      ar: 'طوّرت تطبيقات ويب مرتبطة بقواعد البيانات، منها منصة منشورة على الإنترنت، ثم طوّرت ألعابًا ثلاثية الأبعاد بمحرك Unity.',
      en: 'I developed database-driven web applications, including a live platform, then developed 3D games in Unity.'
    },
    highlight: { ar: 'المركز الثالث في هاكاثون الشركة الداخلي', en: '3rd place in the company’s internal hackathon' },
    responsibilities: [
      { ar: 'تطوير تطبيقات ويب مرتبطة بقواعد بيانات MySQL باستخدام PHP وJavaScript ونشرها.', en: 'Developed and deployed database-driven web applications with PHP, MySQL and JavaScript.' },
      { ar: 'العمل ضمن فرق التطوير باستخدام Git وGitHub: الفروع والدمج وحل التعارضات.', en: 'Collaborated in teams using Git and GitHub: branching, merging and resolving conflicts.' },
      { ar: 'تطوير ألعاب ثنائية وثلاثية الأبعاد بمحرك Unity ولغة C# لأجهزة Android وWindows.', en: 'Developed 2D and 3D games in Unity and C# for Android and Windows.' },
      { ar: 'اختبار الأعمال وإصلاح الأخطاء قبل التسليم، وإعداد تقارير أسبوعية.', en: 'Tested work, fixed bugs before delivery and prepared weekly progress reports.' }
    ],
    tools: ['PHP', 'MySQL', 'JavaScript', 'XAMPP', 'GitHub', 'Unity 6', 'C#', 'Visual Studio', 'Blender', 'Android Studio']
  },

  /* featured: true → large split card.  kind: 'web' | 'game'
     problem / tech are optional and show in the details dialog. */
  projects: [
    {
      id: 'usra', kind: 'web', featured: true,
      name: { ar: 'منصة أُسَر', en: 'Usra Platform' },
      image: 'assets/web/usra-dashboard.webp', imageW: 792, imageH: 475,
      alt: { ar: 'لوحة تحكم الأسرة المنتجة في منصة أُسَر', en: 'Business dashboard in the Usra platform' },
      type: { ar: 'منصة ويب', en: 'Web platform' },
      badge: { ar: 'منشورة على الإنترنت', en: 'Live online' }, badgeIcon: 'live',
      short: {
        ar: 'منصة تجمع الأسر المنتجة في مكان واحد: لكل أسرة متجر ولوحة تحكم تدير منها منتجاتها وطلباتها، والعميل يتصفح ويطلب ويتابع طلبه.',
        en: 'A marketplace that brings home-based businesses together: each family gets a store and a dashboard to run its products and orders, while customers browse, order and track them.'
      },
      problem: {
        ar: 'كثير من الأسر المنتجة تبيع عبر الواتساب ومواقع التواصل بدون تنظيم للطلبات أو المخزون أو الفواتير، ويصعب على العميل الوصول إليها ومقارنة منتجاتها.',
        en: 'Many home-based businesses sell over WhatsApp and social media with no way to organise orders, stock or invoices, and customers struggle to find and compare them.'
      },
      role: [
        { ar: 'برمجة قسم التاجر كاملًا: لوحة التحكم والمنتجات والمخزون والطلبات والفواتير.', en: 'Built the full merchant section: dashboard, products, inventory, orders and invoices.' },
        { ar: 'تصميم تذييل الموقع وتنفيذه.', en: 'Designed and built the site footer.' },
        { ar: 'رفع المنصة على الاستضافة.', en: 'Deployed the platform to hosting.' }
      ],
      highlights: [
        { ar: 'لوحة بإجمالي المبيعات والطلبات ورسم بياني للمبيعات اليومية', en: 'Dashboard with total sales, orders and a daily sales chart' },
        { ar: 'تنبيه عند انخفاض المخزون', en: 'Low-stock alerts' },
        { ar: 'سلة مشتريات وإتمام طلب وفاتورة لكل طلب', en: 'Cart, checkout and an invoice for every order' },
        { ar: 'مساعد ذكي يقترح كمية الإنتاج ويتوقّع الطلب', en: 'Smart assistant that suggests production quantities and forecasts demand' }
      ],
      tech: [
        { ar: 'PHP بدون إطار عمل، وقاعدة بيانات MySQL من 13 جدولًا مترابطًا', en: 'Plain PHP with no framework, and a MySQL database of 13 related tables' },
        { ar: 'الاتصال بقاعدة البيانات عبر PDO وPrepared Statements للحماية من حقن SQL', en: 'Database access through PDO prepared statements to prevent SQL injection' },
        { ar: 'ثلاثة أدوار بصلاحيات مختلفة: المدير والتاجر والعميل', en: 'Three roles with separate permissions: admin, merchant and customer' },
        { ar: 'واجهة عربية متجاوبة بـ Bootstrap، ورسوم بيانية بـ Chart.js', en: 'Responsive Arabic interface with Bootstrap, and charts with Chart.js' }
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Chart.js', 'HTML', 'CSS'],
      status: { ar: 'منشورة ويمكن تجربتها', en: 'Live and usable' },
      links: [
        { kind: 'live', href: 'https://usra.cu.ma/' },
        { kind: 'code', href: 'https://github.com/Genaa06/usar' }
      ]
    },
    {
      id: 'rategames', kind: 'web', featured: true,
      name: { ar: 'RateGames', en: 'RateGames' },
      image: 'assets/web/rategames.webp', imageW: 1200, imageH: 750,
      alt: { ar: 'الصفحة الرئيسية لموقع RateGames', en: 'RateGames home page' },
      type: { ar: 'موقع ويب', en: 'Website' },
      short: {
        ar: 'موقع لتقييم ألعاب الفيديو ومراجعتها: يعرض كل لعبة مع متوسط تقييمها وعدد مراجعاتها، ويتيح كتابة مراجعة بالنجوم وإضافة ألعاب جديدة.',
        en: 'A video game review site: every game shows its average rating and review count, and visitors can post star reviews and add new games.'
      },
      problem: {
        ar: 'آراء اللاعبين متفرقة بين مواقع وحسابات كثيرة، ويصعب معرفة التقييم العام للعبة بسرعة قبل تجربتها.',
        en: 'Player opinions are scattered across many sites and accounts, so it is hard to see a game’s overall rating quickly before trying it.'
      },
      role: [
        { ar: 'بناء قاعدة البيانات وربطها بصفحات PHP لعرض الألعاب وإضافتها وحذفها.', en: 'Built the database and connected it to PHP pages that list, add and delete games.' },
        { ar: 'تصميم واجهات الموقع وصفحاته بـ HTML وCSS.', en: 'Designed the site’s interface and pages in HTML and CSS.' },
        { ar: 'برمجة نظام المراجعات وحساب متوسط التقييم لكل لعبة.', en: 'Programmed the review system and the average rating for each game.' }
      ],
      highlights: [
        { ar: 'شريط إحصائيات: عدد الألعاب والمراجعات ومتوسط التقييم العام', en: 'Stats bar: number of games, reviews and the overall average' },
        { ar: 'صفحة لكل لعبة بمراجعاتها ونموذج تقييم من 1 إلى 5 نجوم', en: 'A page per game with its reviews and a 1–5 star form' },
        { ar: 'إضافة ألعاب بتصنيفات ملوّنة، وحذفها مع مراجعاتها', en: 'Add games with colour-coded categories, and delete them with their reviews' }
      ],
      tech: [
        { ar: 'قاعدة بيانات من جدولين مترابطين (الألعاب والمراجعات)', en: 'Two related tables: games and reviews' },
        { ar: 'استعلام LEFT JOIN مع AVG وCOUNT لحساب متوسط التقييم وعدد المراجعات', en: 'A LEFT JOIN query with AVG and COUNT for each game’s rating and review count' },
        { ar: 'Prepared Statements للحماية من حقن SQL، وترميز utf8mb4 لدعم العربية', en: 'Prepared statements against SQL injection, and utf8mb4 encoding for Arabic' }
      ],
      stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XAMPP'],
      status: { ar: 'مكتمل · يعمل محليًا عبر XAMPP', en: 'Complete · runs locally with XAMPP' },
      links: [{ kind: 'code', href: 'https://github.com/Genaa06/rategames' }]
    },
    {
      id: 'library', kind: 'web',
      name: { ar: 'نظام إدارة مكتبة', en: 'Library Management System' },
      image: 'assets/web/library.webp', imageW: 1200, imageH: 750,
      alt: { ar: 'واجهة نظام إدارة المكتبة', en: 'Library Management System interface' },
      type: { ar: 'تطبيق ويب', en: 'Web app' },
      short: {
        ar: 'تطبيق لإدارة كتب مكتبة صغيرة: إضافة الكتب والبحث الفوري فيها وتبديل حالتها بين متاح ومُعار، مع إحصائيات مباشرة.',
        en: 'An app for managing a small library: add books, search them instantly and switch them between available and borrowed, with live totals.'
      },
      problem: {
        ar: 'المكتبات الصغيرة تتابع الكتب غالبًا على الورق، فيصعب معرفة الكتب المعارة أو الوصول لكتاب معيّن بسرعة.',
        en: 'Small libraries often track books on paper, which makes it hard to know what is borrowed or to find a specific book quickly.'
      },
      role: [
        { ar: 'التصميم والبرمجة والنشر على Netlify.', en: 'Design, development and deployment to Netlify.' },
        { ar: 'توثيق مراحل تطوير البرمجيات (SDLC) ومخطط حالات الاستخدام.', en: 'Documented the software development stages (SDLC) and a use-case diagram.' }
      ],
      highlights: [
        { ar: 'بحث فوري بالعنوان أو المؤلف أو التصنيف أثناء الكتابة', en: 'Instant search by title, author or category as you type' },
        { ar: 'تبديل حالة الكتاب بضغطة زر، وإحصائيات للمتاح والمُعار', en: 'One-click status toggle, with live available and borrowed counts' }
      ],
      tech: [
        { ar: 'JavaScript خام بدون مكتبات، والبيانات في مصفوفة داخل المتصفح', en: 'Vanilla JavaScript with no libraries; data held in an array in the browser' },
        { ar: 'تصميم متجاوب بـ CSS Variables وFlexbox وMedia Queries', en: 'Responsive layout with CSS variables, Flexbox and media queries' },
        { ar: 'مخطط حالات الاستخدام مرسوم بـ SVG داخل الصفحة', en: 'Use-case diagram drawn in SVG inside the page' }
      ],
      stack: ['JavaScript', 'HTML', 'CSS', 'SVG', 'Netlify'],
      status: { ar: 'منشور ويمكن تجربته', en: 'Live and usable' },
      links: [
        { kind: 'live', href: 'https://rad-kheer-d35a02.netlify.app/' },
        { kind: 'code', href: 'https://github.com/Genaa06/Library-Management-System' }
      ]
    },
    {
      id: 'student-management', kind: 'web',
      name: { ar: 'نظام إدارة بيانات الطلاب', en: 'Student Management System' },
      image: 'assets/web/student-management.webp', imageW: 1200, imageH: 750,
      alt: { ar: 'جدول بيانات الطلاب مع أزرار التعديل والحذف', en: 'Student records table with edit and delete buttons' },
      type: { ar: 'تطبيق ويب · مشروع دراسي', en: 'Web app · College project' },
      short: {
        ar: 'نظام لإدارة سجلات الطلاب بعد تسجيل الدخول: إضافة وعرض وتعديل وحذف، مع حفظ البيانات في قاعدة بيانات MySQL.',
        en: 'A student records system behind a login: add, view, edit and delete, with data stored in a MySQL database.'
      },
      problem: {
        ar: 'متابعة بيانات الطلاب في ملفات وجداول متفرقة بطيئة ومعرّضة للأخطاء، ولا تحمي البيانات من الوصول غير المصرّح به.',
        en: 'Keeping student records in scattered files and spreadsheets is slow, error-prone and leaves the data open to anyone.'
      },
      role: [
        { ar: 'برمجة صفحة تسجيل الدخول وحماية صفحات النظام.', en: 'Built the login page and protected the system’s pages behind it.' },
        { ar: 'برمجة صفحات الإضافة والعرض والتعديل والحذف وربطها بقاعدة MySQL.', en: 'Built the add, view, edit and delete pages and connected them to MySQL.' }
      ],
      highlights: [
        { ar: 'تسجيل دخول قبل الوصول إلى البيانات', en: 'Login before accessing the records' },
        { ar: 'عمليات CRUD كاملة على قاعدة البيانات', en: 'Full CRUD operations on the database' }
      ],
      tech: [
        { ar: 'صفحات PHP منفصلة لكل عملية متصلة بقاعدة MySQL', en: 'Separate PHP pages for each operation, connected to MySQL' }
      ],
      stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
      status: { ar: 'مكتمل · يعمل محليًا عبر XAMPP', en: 'Complete · runs locally with XAMPP' },
      links: [{ kind: 'code', href: 'https://github.com/Genaa06/Student-Management-System' }]
    },
    {
      id: 'the-game-knows', kind: 'game', featured: true,
      name: { ar: 'The Game Knows', en: 'The Game Knows' },
      image: 'assets/games/the-game-knows.webp', imageW: 1268, imageH: 521,
      alt: { ar: 'القائمة الرئيسية للعبة The Game Knows', en: 'Main menu of The Game Knows' },
      type: { ar: 'لعبة جوال ثلاثية الأبعاد', en: '3D mobile game' },
      badge: { ar: 'المركز الثالث في الهاكاثون', en: '3rd place, hackathon' }, badgeIcon: 'trophy',
      short: {
        ar: 'لعبة رعب نفسي وألغاز من 20 طابقًا داخل منشأة غامضة. اللعبة تتذكّر ما يفعله اللاعب وتبني ألغازها عليه، وتحدد نهايته من بين ثلاث نهايات.',
        en: 'A psychological horror puzzle game across 20 floors of a mysterious facility. It remembers what the player does, builds puzzles around it and picks one of three endings.'
      },
      role: [
        { ar: 'فكرة اللعبة وقصتها وتصميم طوابقها وألغازها، وبرمجتها في Unity بلغة C#.', en: 'Came up with the concept and story, designed the floors and puzzles, and programmed it in Unity with C#.' },
        { ar: 'طوّرتها بعد الهاكاثون للجوال: التحكم باللمس واللغة الإنجليزية وتحسين الأداء.', en: 'After the hackathon, adapted it for mobile: touch controls, English support and performance work.' },
        { ar: 'بنيت نسختي Windows وAndroid، وفحصت ملف APK في Android Studio قبل تسليمه.', en: 'Built Windows and Android versions and checked the APK in Android Studio before handing it over.' }
      ],
      highlights: [
        { ar: 'المركز الثالث في هاكاثون شفرة للألعاب الداخلي', en: '3rd place in Shafra Games’ internal hackathon' },
        { ar: 'ألغاز مبنية على تصرفات اللاعب نفسه', en: 'Puzzles built on the player’s own behaviour' },
        { ar: 'عربية أولًا مع دعم الإنجليزية', en: 'Arabic-first, with English support' }
      ],
      tech: [
        { ar: 'الطوابق العشرون تُبنى برمجيًا بـ C# بدل بنائها يدويًا في المشهد', en: 'All twenty floors are generated in C# code rather than built by hand' },
        { ar: 'نظام حفظ مع نسخة احتياطية', en: 'A save system with a backup copy' },
        { ar: 'إخفاء كل ما ليس في طابق اللاعب لتحسين الأداء على الجوال', en: 'Everything outside the player’s floor is switched off to keep mobile performance smooth' }
      ],
      stack: ['Unity 6', 'C#', 'URP', 'Blender', 'Meshy', 'Mixamo', 'Android Studio'],
      status: { ar: 'مكتملة · نسختا Android وWindows سُلّمتا لجهة التدريب', en: 'Complete · Android and Windows builds delivered to the company' },
      links: []
    },
    {
      id: 'wick', kind: 'game',
      name: { ar: 'WICK', en: 'WICK' },
      image: 'assets/games/wick.webp', imageW: 1268, imageH: 668,
      alt: { ar: 'القائمة الرئيسية للعبة WICK', en: 'Main menu of WICK' },
      type: { ar: 'لعبة جوال ثلاثية الأبعاد', en: '3D mobile game' },
      short: {
        ar: 'لعبة مغامرات ومنصات بطلها شعلة شمعة صغيرة تستكشف عالمًا عملاقًا بالقفز والباركور، وتستخدم ذوبان الشمع وتصلّبه لفتح طرق جديدة.',
        en: 'An adventure platformer starring a small candle flame that explores a giant world through jumps and parkour, melting and hardening wax to open new paths.'
      },
      role: [
        { ar: 'تصميم المراحل 29 إلى 36 وبناؤها في عالمين: الساعة الكبرى والعالم المتجمد.', en: 'Designed and built levels 29–36 across two worlds: the Great Clock and the Frozen World.' },
        { ar: 'المشهد الافتتاحي وربط الأصوات وتوحيد الواجهة.', en: 'The opening cutscene, sound hookup and UI consistency.' },
        { ar: 'اختبار مراحلي على النسخة المدموجة من اللعبة وتسليمها.', en: 'Tested my levels on the merged build of the game and delivered them.' }
      ],
      highlights: [
        { ar: 'ثماني مراحل كاملة من تصميمي', en: 'Eight complete levels of my own design' },
        { ar: 'مسارات باركور وألغاز وبلورات ذاكرة ونقطة خروج لكل مرحلة', en: 'Parkour paths, puzzles, memory crystals and an exit for every level' }
      ],
      tech: [
        { ar: 'العمل عبر فروع GitHub ودمج التعديلات وحل تعارض الملفات', en: 'Working with GitHub branches, merging changes and resolving file conflicts' }
      ],
      stack: ['Unity', 'C#', 'GitHub Desktop'],
      status: { ar: 'سلّمت مراحلي، واللعبة ما زالت قيد التطوير', en: 'My levels delivered; the game is still in development' },
      links: []
    }
  ],

  /* uses: kept for reference (not shown) */
  skills: [
    { id: 'web', icon: 'server', name: { ar: 'تطوير الويب وقواعد البيانات', en: 'Web & databases' }, items: [
      { n: 'MySQL', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'phpMyAdmin', uses: ['rategames', 'student-management'] },
      { n: 'XAMPP', uses: ['rategames', 'student-management', 'usra'] },
      { n: 'Netlify', uses: ['library'] },
      { n: { ar: 'نشر على استضافة', en: 'Hosting deployment' }, uses: ['usra', 'library'] }
    ]},
    { id: 'frontend', icon: 'layout', name: { ar: 'تطوير الواجهات', en: 'Frontend' }, items: [
      { n: 'HTML5', uses: ['usra', 'rategames', 'library', 'student-management'] },
      { n: 'CSS3', uses: ['usra', 'rategames', 'library', 'student-management'] },
      { n: 'Bootstrap', uses: ['usra'] },
      { n: { ar: 'تصميم متجاوب', en: 'Responsive layouts' }, uses: ['usra', 'library'] },
      { n: { ar: 'واجهات عربية RTL', en: 'Arabic RTL interfaces' }, uses: ['usra', 'rategames', 'the-game-knows'] }
    ]},
    { id: 'programming', icon: 'code', name: { ar: 'البرمجة', en: 'Programming' }, items: [
      { n: 'PHP', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'JavaScript', uses: ['library', 'usra', 'rategames'] },
      { n: 'SQL', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'C#', uses: ['the-game-knows', 'wick'] },
      { n: 'PL/SQL', uses: [] }
    ]},
    { id: 'uiux', icon: 'pen', name: { ar: 'واجهات وتجربة المستخدم', en: 'UI / UX' }, items: [
      { n: { ar: 'قوائم وواجهات الألعاب', en: 'Game menus & in-game UI' }, uses: ['the-game-knows', 'wick'] },
      { n: { ar: 'لوحات التحكم', en: 'Dashboard interfaces' }, uses: ['usra'] },
      { n: { ar: 'واجهات بلغتين', en: 'Bilingual interfaces' }, uses: ['the-game-knows'] },
      { n: { ar: 'مخططات حالات الاستخدام', en: 'Use-case diagrams' }, uses: ['library'] }
    ]},
    { id: 'games', icon: 'gamepad', name: { ar: 'تطوير الألعاب', en: 'Game development' }, items: [
      { n: 'Unity 6', uses: ['the-game-knows', 'wick'] },
      { n: 'URP', uses: ['the-game-knows'] },
      { n: { ar: 'تصميم المراحل', en: 'Level design' }, uses: ['the-game-knows', 'wick'] },
      { n: 'Blender', uses: ['the-game-knows'] },
      { n: 'Meshy', uses: ['the-game-knows'] },
      { n: 'Mixamo', uses: ['the-game-knows'] },
      { n: { ar: 'بناء Android', en: 'Android builds' }, uses: ['the-game-knows'] }
    ]},
    { id: 'tools', icon: 'tool', name: { ar: 'الأدوات', en: 'Tools' }, items: [
      { n: 'Git', uses: ['wick'] },
      { n: 'GitHub', uses: ['wick', 'usra', 'rategames', 'library', 'student-management'] },
      { n: 'GitHub Desktop', uses: ['wick'] },
      { n: 'Visual Studio', uses: ['the-game-knows', 'wick'] },
      { n: 'VS Code', uses: [] },
      { n: 'Android Studio', uses: ['the-game-knows'] }
    ]}
  ],

  certificates: [
    { year: 2026, date: '2026-09-16', file: 'unity-robotics-camp.pdf',
      name: { ar: 'معسكر محاكاة الروبوتات في Unity', en: 'Unity Robotics Simulation Camp' },
      by: { ar: 'Google Developer Groups on Campus — القصيم', en: 'Google Developer Groups on Campus — Qassim' } },
    { year: 2026, date: '2026-09-13', file: 'satr-csharp-unity-certificates.pdf',
      name: { ar: 'مسار تطوير الألعاب: دورات C# وUnity بمستوييها 101 و102', en: 'Game development track: C# 101 & 102, Unity 101 & 102' },
      by: { ar: 'سطر — أكاديمية طويق', en: 'Satr — Tuwaiq Academy' } },
    { year: 2025, date: '2025-12-11', file: 'oracle-plsql-certificate.pdf',
      name: { ar: 'Database Programming with PL/SQL', en: 'Database Programming with PL/SQL' },
      by: { ar: 'Oracle Academy', en: 'Oracle Academy' } },
    { year: 2025, date: '2025-01-01', file: 'cisco-certificate.pdf',
      name: { ar: 'IT Essentials', en: 'IT Essentials' },
      by: { ar: 'أكاديمية سيسكو للشبكات', en: 'Cisco Networking Academy' } }
  ]
};
