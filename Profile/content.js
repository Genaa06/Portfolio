/* =========================================================================
   Site content — the only place to edit text.
   Every string is { ar, en }. Facts come from Ghina's co-op final report,
   her GitHub repositories and her certificates.
   ========================================================================= */
window.SITE = {
  person: {
    email: 'Genaaldajani@gmail.com',
    github: 'https://github.com/Genaa06',
    githubLabel: 'github.com/Genaa06'
  },

  ui: {
    ar: {
      title: 'غنى العتيبي — مطوّرة برمجيات وألعاب',
      skip: 'تخطَّ إلى المحتوى',
      nav: { about: 'نبذة', experience: 'الخبرة', work: 'الأعمال', skills: 'المهارات', education: 'التعليم', contact: 'تواصل' },
      menu: 'القائمة', close: 'إغلاق', langSwitch: 'English',
      status: 'متاحة لفرص عمل جديدة',
      fullName: 'غنى العتيبي',
      role: 'مطوّرة برمجيات وألعاب',
      tagline: 'أحوّل الأفكار إلى أنظمة ويب تعمل وعوالم يمكن اللعب فيها.',
      ctaWork: 'استكشف أعمالي', ctaContact: 'تواصل معي',
      heroFacts: [
        { k: 'التدريب التعاوني', v: 'Shafra Games' },
        { k: 'المعدل التراكمي', v: '4.89 / 5' },
        { k: 'المدينة', v: 'الرياض' }
      ],
      scroll: 'مرّر للأسفل',
      coreLabel: 'مجسّم تفاعلي: كرة من النقاط تدور حولها أدواتي الأساسية',

      aboutTitle: 'نبذة عني',
      aboutLead: 'أبني للويب وللألعاب، وأحب المشكلة التي تنتهي بشيء يستخدمه الناس أو يلعبونه.',
      aboutBody: [
        'درست البرمجة وتطوير الويب في الكلية التقنية الرقمية بالرياض، وبنيت أنظمة ويب بـ PHP وMySQL وواجهات تعمل على كل الشاشات.',
        'في تدريبي التعاوني بشركة شفرة للألعاب دخلت عالم Unity وC# لأول مرة، وانتهيت بلعبة جوال كاملة بنيتها وحدي ومراحل في لعبة فريق كبيرة.',
        'أتعلم بسرعة، وأختبر قبل التسليم، وأبحث الآن عن بيئة عمل احترافية أطوّر فيها مهاراتي مع فريق.'
      ],
      aboutFacts: [
        { k: 'أعمل على', v: 'تطوير الويب · تطوير الألعاب' },
        { k: 'أدواتي الأساسية', v: 'Unity · C# · PHP · MySQL · JavaScript' },
        { k: 'اللغات', v: 'العربية · الإنجليزية' }
      ],

      expTitle: 'الخبرة العملية',
      expIntro: 'تدريب تعاوني في قسم تطوير الألعاب.',
      duration: n => `${n} أسبوعًا`,
      present: 'حتى الآن',
      respTitle: 'ما كنت أعمل عليه',
      toolsTitle: 'الأدوات',

      workTitle: 'أعمال مختارة',
      workIntro: 'ألعاب وأنظمة ويب بنيتها في التدريب والدراسة. اضغط على أي مشروع لتفاصيله.',
      filters: { all: 'الكل', game: 'ألعاب', web: 'ويب' },
      details: 'التفاصيل', live: 'زيارة الموقع', code: 'الكود', noLinks: 'الكود خاص بجهة التدريب',
      type: 'النوع', myRole: 'دوري', highlights: 'أبرز ما فيه', stack: 'التقنيات', statusLabel: 'الحالة',
      prev: 'المشروع السابق', next: 'المشروع التالي',

      skillsTitle: 'المهارات التقنية',
      skillsIntro: 'مرّر أو اضغط على أي مهارة لترى أين استخدمتها.',
      usedIn: 'استخدمتها في',
      usedNone: 'مهارة عامة أستخدمها في أكثر من عمل.',
      usedPrompt: 'اختر مهارة.',

      eduTitle: 'التعليم والشهادات',
      degree: 'دبلوم البرمجة وتطوير الويب',
      college: 'الكلية التقنية الرقمية للبنات — الرياض',
      gpaLabel: 'المعدل التراكمي',
      gpaAria: 'المعدل التراكمي 4.89 من 5',
      eduNote: 'أنهيت التدريب التعاوني في ديسمبر 2026.',
      certsTitle: 'الشهادات',
      view: 'عرض الشهادة',

      contactTitle: 'عندك فرصة أو مشروع؟',
      contactBody: 'يسعدني التواصل مع الشركات وفرق التطوير بخصوص الوظائف والتعاون في الويب أو الألعاب.',
      copy: 'نسخ البريد', copied: 'تم نسخ البريد', copyFail: 'انسخ البريد يدويًا',
      location: 'الرياض، المملكة العربية السعودية',
      top: 'العودة للأعلى',
      footerNote: 'صُمّم وبُني يدويًا بـ HTML وCSS وJavaScript.'
    },
    en: {
      title: 'Ghina Alotaibi — Software & Game Developer',
      skip: 'Skip to content',
      nav: { about: 'About', experience: 'Experience', work: 'Work', skills: 'Skills', education: 'Education', contact: 'Contact' },
      menu: 'Menu', close: 'Close', langSwitch: 'العربية',
      status: 'Open to new opportunities',
      fullName: 'Ghina Alotaibi',
      role: 'Software & Game Developer',
      tagline: 'Turning ideas into working web systems and worlds you can play.',
      ctaWork: 'Explore my work', ctaContact: 'Get in touch',
      heroFacts: [
        { k: 'Co-op training', v: 'Shafra Games' },
        { k: 'GPA', v: '4.89 / 5' },
        { k: 'Based in', v: 'Riyadh' }
      ],
      scroll: 'Scroll',
      coreLabel: 'Interactive object: a point sphere with my core tools orbiting it',

      aboutTitle: 'About',
      aboutLead: 'I build for the web and for games, and I like problems that end in something people can use or play.',
      aboutBody: [
        'I studied Programming & Web Development at the Digital Technical College in Riyadh, building PHP and MySQL web systems and interfaces that work on any screen.',
        'During my co-op at Shafra Games I picked up Unity and C# for the first time and finished with a complete mobile game I built solo, plus levels for a large team game.',
        'I learn fast, test before I ship, and I’m looking for a professional team where I can keep growing.'
      ],
      aboutFacts: [
        { k: 'I work on', v: 'Web development · Game development' },
        { k: 'Core tools', v: 'Unity · C# · PHP · MySQL · JavaScript' },
        { k: 'Languages', v: 'Arabic · English' }
      ],

      expTitle: 'Experience',
      expIntro: 'Cooperative training in the game development department.',
      duration: n => `${n} weeks`,
      present: 'Present',
      respTitle: 'What I worked on',
      toolsTitle: 'Tools',

      workTitle: 'Selected work',
      workIntro: 'Games and web systems I built during training and study. Open any project for the details.',
      filters: { all: 'All', game: 'Games', web: 'Web' },
      details: 'Details', live: 'Visit site', code: 'Code', noLinks: 'Code belongs to the training company',
      type: 'Type', myRole: 'My role', highlights: 'Highlights', stack: 'Stack', statusLabel: 'Status',
      prev: 'Previous project', next: 'Next project',

      skillsTitle: 'Skills',
      skillsIntro: 'Hover or tap a skill to see where I used it.',
      usedIn: 'Used in',
      usedNone: 'A general skill I use across my work.',
      usedPrompt: 'Pick a skill.',

      eduTitle: 'Education & certificates',
      degree: 'Diploma in Programming & Web Development',
      college: 'Digital Technical College for Girls — Riyadh',
      gpaLabel: 'GPA',
      gpaAria: 'GPA 4.89 out of 5',
      eduNote: 'Completed cooperative training in December 2026.',
      certsTitle: 'Certificates',
      view: 'View certificate',

      contactTitle: 'Have a role or a project in mind?',
      contactBody: 'I’d be glad to hear from companies and teams about roles and collaboration in web or game development.',
      copy: 'Copy email', copied: 'Email copied', copyFail: 'Copy the email manually',
      location: 'Riyadh, Saudi Arabia',
      top: 'Back to top',
      footerNote: 'Designed and hand-built with HTML, CSS and JavaScript.'
    }
  },

  experience: {
    company: { ar: 'شفرة للألعاب (Shafra Games)', en: 'Shafra Games' },
    title: { ar: 'متدرّبة تطوير ألعاب — تدريب تعاوني', en: 'Game Development Trainee — Cooperative Training' },
    dept: { ar: 'قسم تطوير الألعاب', en: 'Game Development Department' },
    mode: { ar: 'عن بُعد وحضوري', en: 'Remote & on-site' },
    start: '2026-08-30',
    end: '2026-12-06',
    summary: {
      ar: 'عملت ضمن قسم تطوير الألعاب على ألعاب Unity فردية وجماعية، وبدأت التدريب بتطوير مواقع ويب وقواعد بيانات.',
      en: 'I worked in the game development department on solo and team Unity games, after starting the training on web systems and databases.'
    },
    highlight: { ar: 'المركز الثالث في هاكاثون الشركة الداخلي', en: '3rd place in the company’s internal hackathon' },
    responsibilities: [
      { ar: 'برمجة أنظمة الألعاب بـ C# في Unity: الحركة والحفظ والمراحل والواجهات.', en: 'Programmed game systems in C# with Unity: movement, saving, levels and in-game UI.' },
      { ar: 'تصميم المراحل وبناؤها وتطوير تجربة اللعب داخلها.', en: 'Designed and built levels, and refined the gameplay inside them.' },
      { ar: 'تجهيز لعبة للجوال: التحكم باللمس وتحسين الأداء وبناء نسخة Android وفحصها.', en: 'Prepared a game for mobile: touch controls, performance work, and an Android build checked before hand-off.' },
      { ar: 'العمل في فريق عبر فروع GitHub ودمج الأعمال وحل تعارض الملفات.', en: 'Worked in a team through GitHub branches: merging work and resolving file conflicts.' },
      { ar: 'اختبار المراحل وإصلاح الأخطاء قبل التسليم.', en: 'Tested levels and fixed bugs before each delivery.' },
      { ar: 'تجهيز مجسّمات ثلاثية الأبعاد وتحريكها وإدخالها إلى Unity.', en: 'Prepared and animated 3D models and brought them into Unity.' },
      { ar: 'تطوير مواقع ويب بـ PHP وMySQL في أسابيع التدريب الأولى.', en: 'Built web systems with PHP and MySQL in the first weeks.' },
      { ar: 'تقارير أسبوعية وعرض العمل على المشرفة وتطبيق ملاحظاتها.', en: 'Wrote weekly reports, presented work to my supervisor and applied her feedback.' }
    ],
    tools: ['Unity 6', 'C#', 'Visual Studio', 'Blender', 'Meshy', 'Mixamo', 'Android Studio', 'GitHub Desktop', 'PHP', 'MySQL']
  },

  /* featured: true → large split card.  kind: 'game' | 'web' */
  projects: [
    {
      id: 'the-game-knows', kind: 'game', featured: true,
      name: { ar: 'The Game Knows', en: 'The Game Knows' },
      image: 'assets/games/the-game-knows.webp', imageW: 1268, imageH: 521,
      alt: { ar: 'القائمة الرئيسية للعبة The Game Knows', en: 'Main menu of The Game Knows' },
      type: { ar: 'لعبة جوال ثلاثية الأبعاد · مشروع فردي', en: '3D mobile game · Solo project' },
      badge: { ar: 'المركز الثالث في الهاكاثون', en: '3rd place, hackathon' }, badgeIcon: 'trophy',
      short: {
        ar: 'لعبة رعب نفسي وألغاز من 20 طابقًا داخل منشأة غامضة. اللعبة تتذكّر ما يفعله اللاعب وتحدد نهايته من بين ثلاث نهايات.',
        en: 'A psychological horror puzzle game across 20 floors of a mysterious facility. It remembers what the player does and picks one of three endings.'
      },
      role: [
        { ar: 'صمّمت اللعبة وطوّرتها كاملة وحدي في Unity.', en: 'Designed and built the whole game solo in Unity.' },
        { ar: 'عشرون طابقًا تُبنى برمجيًا، وثلاث نهايات، ونظام حفظ مع نسخة احتياطية.', en: 'Twenty floors generated in code, three endings, and a save system with a backup.' },
        { ar: 'بعد الهاكاثون: أضفت الإنجليزية والإعلانات والتحكم باللمس، وجهّزتها للجوال.', en: 'After the hackathon: added English, ads and touch controls, and prepared it for mobile.' },
        { ar: 'بنيت نسختي Windows وAndroid، وسلّمت ملف APK جاهزًا للنشر بعد فحصه في Android Studio.', en: 'Built Windows and Android versions and handed over a publish-ready APK checked in Android Studio.' }
      ],
      highlights: [
        { ar: 'المركز الثالث في هاكاثون شفرة للألعاب الداخلي', en: '3rd place in Shafra Games’ internal hackathon' },
        { ar: 'ألغاز مبنية على تصرفات اللاعب نفسه', en: 'Puzzles built on the player’s own behaviour' },
        { ar: 'عربية أولًا مع دعم الإنجليزية', en: 'Arabic-first, with English support' }
      ],
      stack: ['Unity 6', 'C#', 'URP', 'Blender', 'Meshy', 'Mixamo', 'Android Studio'],
      status: { ar: 'نسخة Android جاهزة للنشر سُلّمت لجهة التدريب', en: 'Publish-ready Android build delivered to the company' },
      links: []
    },
    {
      id: 'usra', kind: 'web', featured: true,
      name: { ar: 'أُسَر', en: 'Usra' },
      image: 'assets/web/usra-dashboard.webp', imageW: 792, imageH: 475,
      alt: { ar: 'لوحة تحكم الأسرة المنتجة في منصة أُسَر', en: 'Business dashboard in the Usra platform' },
      type: { ar: 'منصة ويب · مشروع فريق', en: 'Web platform · Team project' },
      badge: { ar: 'منشورة على الإنترنت', en: 'Live online' }, badgeIcon: 'live',
      short: {
        ar: 'منصة تجمع الأسر المنتجة في مكان واحد: لكل أسرة متجر ولوحة تحكم، ويشتري العميل منها مباشرة.',
        en: 'A marketplace for home-based businesses: each family gets a store and a dashboard, and customers buy from them directly.'
      },
      role: [
        { ar: 'برمجة قسم التاجر: لوحة التحكم والمنتجات والمخزون والطلبات والفواتير.', en: 'Built the merchant side: dashboard, products, inventory, orders and invoices.' },
        { ar: 'تصميم تذييل الموقع وتنفيذه.', en: 'Designed and built the site footer.' },
        { ar: 'رفع المنصة على الاستضافة.', en: 'Deployed the platform to hosting.' }
      ],
      highlights: [
        { ar: 'لوحة بإجمالي المبيعات والطلبات ورسم للمبيعات اليومية', en: 'Dashboard with total sales, orders and a daily sales chart' },
        { ar: 'تنبيه عند انخفاض المخزون', en: 'Low-stock alerts' },
        { ar: 'مساعد يقترح كميات الإنتاج ويتوقّع الطلب', en: 'Assistant that suggests production quantities and forecasts demand' }
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
      status: { ar: 'منشورة ويمكن تجربتها', en: 'Live and usable' },
      links: [
        { kind: 'live', href: 'https://usra.cu.ma/' },
        { kind: 'code', href: 'https://github.com/Genaa06/usar' }
      ]
    },
    {
      id: 'wick', kind: 'game',
      name: { ar: 'WICK', en: 'WICK' },
      image: 'assets/games/wick.webp', imageW: 1268, imageH: 668,
      alt: { ar: 'القائمة الرئيسية للعبة WICK', en: 'Main menu of WICK' },
      type: { ar: 'لعبة جوال ثلاثية الأبعاد · مشروع فريق', en: '3D mobile game · Team project' },
      short: {
        ar: 'لعبة مغامرات ومنصات بطلها شعلة شمعة صغيرة تستكشف عالمًا عملاقًا بالقفز والباركور، وتستخدم ذوبان الشمع وتصلّبه لفتح طرق جديدة.',
        en: 'An adventure platformer starring a small candle flame that explores a giant world through jumps and parkour, melting and hardening wax to open new paths.'
      },
      role: [
        { ar: 'تصميم المراحل 29 إلى 36 وبناؤها في عالمين: الساعة الكبرى والعالم المتجمد.', en: 'Designed and built levels 29–36 across two worlds: the Great Clock and the Frozen World.' },
        { ar: 'مسارات الباركور والألغاز وبلورات الذاكرة ونقطة خروج لكل مرحلة، ومشهد نهاية العالم الثالث.', en: 'Parkour paths, puzzles, memory crystals and an exit for every level, plus the world-three ending scene.' },
        { ar: 'المشهد الافتتاحي وربط الأصوات وتوحيد الواجهة.', en: 'The opening cutscene, sound hookup and UI consistency.' },
        { ar: 'اختبار مراحلي على نسخة الفريق المدموجة وتسليمها.', en: 'Tested my levels on the merged team build and delivered them.' }
      ],
      highlights: [
        { ar: 'ثماني مراحل كاملة من تصميمي داخل لعبة فريق', en: 'Eight complete levels of my own inside a team game' },
        { ar: 'عمل جماعي عبر فروع GitHub', en: 'Teamwork through GitHub branches' }
      ],
      stack: ['Unity', 'C#', 'GitHub Desktop'],
      status: { ar: 'سلّمت مراحلي؛ اللعبة مشروع فريق مستمر', en: 'My levels delivered; the game is an ongoing team project' },
      links: []
    },
    {
      id: 'rategames', kind: 'web',
      name: { ar: 'RateGames', en: 'RateGames' },
      image: 'assets/web/rategames.webp', imageW: 1200, imageH: 750,
      alt: { ar: 'الصفحة الرئيسية لموقع RateGames', en: 'RateGames home page' },
      type: { ar: 'موقع ويب · مشروع فردي', en: 'Website · Solo project' },
      short: {
        ar: 'موقع لتقييم ألعاب الفيديو: يعرض كل لعبة مع متوسط تقييمها وعدد مراجعاتها، ويتيح كتابة مراجعة بالنجوم وإضافة ألعاب.',
        en: 'A video game review site: every game shows its average rating and review count, and visitors can post star reviews and add games.'
      },
      role: [
        { ar: 'صمّمت الموقع وبرمجته وقاعدة بياناته كاملة وحدي.', en: 'Designed and built the site and its database on my own.' },
        { ar: 'قاعدة بيانات من جدولين مرتبطين، واستعلام يحسب متوسط التقييم لكل لعبة.', en: 'A two-table relational database and a query that averages each game’s rating.' }
      ],
      highlights: [
        { ar: 'صفحة لكل لعبة بمراجعاتها ونموذج تقييم من 1 إلى 5', en: 'A page per game with its reviews and a 1–5 star form' },
        { ar: 'تصنيفات ملوّنة وحذف الألعاب', en: 'Colour-coded categories and game deletion' }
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
      type: { ar: 'تطبيق ويب · مشروع فردي', en: 'Web app · Solo project' },
      short: {
        ar: 'إضافة الكتب والبحث فيها وتبديل حالتها بين متاح ومُعار وحذفها، مع عدّاد للإجمالي. يعمل بـ JavaScript فقط بدون قاعدة بيانات.',
        en: 'Add, search and delete books and switch them between available and borrowed, with live totals. Plain JavaScript, no database.'
      },
      role: [
        { ar: 'التصميم والبرمجة والنشر على Netlify.', en: 'Design, development and deployment to Netlify.' },
        { ar: 'توثيق مراحل التطوير ومخطط حالات الاستخدام.', en: 'Documented the development stages and a use-case diagram.' }
      ],
      highlights: [
        { ar: 'تحديث فوري للواجهة بدون إعادة تحميل', en: 'Instant UI updates with no reload' }
      ],
      stack: ['JavaScript', 'HTML', 'CSS', 'Netlify'],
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
        ar: 'نظام لإدارة سجلات الطلاب بعد تسجيل الدخول: إضافة وعرض وتعديل وحذف، مع حفظ البيانات في MySQL.',
        en: 'A student records system behind a login: add, view, edit and delete, with data stored in MySQL.'
      },
      role: [],
      highlights: [
        { ar: 'عمليات CRUD كاملة على قاعدة البيانات', en: 'Full CRUD operations on the database' }
      ],
      stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
      status: { ar: 'مكتمل · يعمل محليًا عبر XAMPP', en: 'Complete · runs locally with XAMPP' },
      links: [{ kind: 'code', href: 'https://github.com/Genaa06/Student-Management-System' }]
    }
  ],

  /* uses: project ids that used the skill (empty = general) */
  skills: [
    { id: 'programming', icon: 'code', name: { ar: 'البرمجة', en: 'Programming' }, items: [
      { n: 'C#', uses: ['the-game-knows', 'wick'] },
      { n: 'JavaScript', uses: ['library', 'usra', 'rategames'] },
      { n: 'PHP', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'SQL', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'PL/SQL', uses: [] }
    ]},
    { id: 'frontend', icon: 'layout', name: { ar: 'تطوير الواجهات', en: 'Frontend' }, items: [
      { n: 'HTML5', uses: ['usra', 'rategames', 'library', 'student-management'] },
      { n: 'CSS3', uses: ['usra', 'rategames', 'library', 'student-management'] },
      { n: { ar: 'تصميم متجاوب', en: 'Responsive layouts' }, uses: ['usra', 'library'] },
      { n: { ar: 'واجهات عربية RTL', en: 'Arabic RTL interfaces' }, uses: ['usra', 'rategames', 'the-game-knows'] }
    ]},
    { id: 'web', icon: 'server', name: { ar: 'تطوير الويب وقواعد البيانات', en: 'Web & databases' }, items: [
      { n: 'MySQL', uses: ['usra', 'rategames', 'student-management'] },
      { n: 'phpMyAdmin', uses: ['rategames', 'student-management'] },
      { n: 'XAMPP', uses: ['rategames', 'student-management', 'usra'] },
      { n: 'Netlify', uses: ['library'] },
      { n: { ar: 'نشر على استضافة', en: 'Hosting deployment' }, uses: ['usra', 'library'] }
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
    { id: 'uiux', icon: 'pen', name: { ar: 'واجهات وتجربة المستخدم', en: 'UI / UX' }, items: [
      { n: { ar: 'قوائم وواجهات الألعاب', en: 'Game menus & in-game UI' }, uses: ['the-game-knows', 'wick'] },
      { n: { ar: 'لوحات التحكم', en: 'Dashboard interfaces' }, uses: ['usra'] },
      { n: { ar: 'واجهات بلغتين', en: 'Bilingual interfaces' }, uses: ['the-game-knows'] },
      { n: { ar: 'مخططات حالات الاستخدام', en: 'Use-case diagrams' }, uses: ['library'] }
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
    { year: 2026, file: 'unity-robotics-camp.pdf',
      name: { ar: 'معسكر محاكاة الروبوتات في Unity', en: 'Unity Robotics Simulation Camp' },
      by: { ar: 'Google Developer Groups on Campus — القصيم', en: 'Google Developer Groups on Campus — Qassim' } },
    { year: 2026, file: 'satr-csharp-unity-certificates.pdf',
      name: { ar: 'مسار تطوير الألعاب: C# 101 و102 وUnity 101 و102', en: 'Game development track: C# 101 & 102, Unity 101 & 102' },
      by: { ar: 'سطر — أكاديمية طويق', en: 'Satr — Tuwaiq Academy' } },
    { year: 2025, file: 'oracle-plsql-certificate.pdf',
      name: { ar: 'Database Programming with PL/SQL', en: 'Database Programming with PL/SQL' },
      by: { ar: 'Oracle Academy', en: 'Oracle Academy' } },
    { year: 2025, file: 'cisco-certificate.pdf',
      name: { ar: 'IT Essentials', en: 'IT Essentials' },
      by: { ar: 'أكاديمية سيسكو للشبكات', en: 'Cisco Networking Academy' } }
  ]
};
