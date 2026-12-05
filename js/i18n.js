/* All site text lives here, separate from layout (index.html) and logic (main.js).
   Every language must have exactly the same keys. kk = Kazakh, ru = Russian, en = English, zh = Chinese (simplified, optional extra). */
window.I18N = {
  en: {
    meta: {
      title: 'Zarina Ospanova — Information Systems student at KBTU',
      description: 'Personal website of Zarina Ospanova, a third-year Information Systems student at KBTU, Almaty.'
    },
    name: 'Zarina Ospanova',
    skip: 'Skip to main content',
    langLabel: 'Choose language',
    nav: { label: 'Main navigation', menu: 'Menu', about: 'About', education: 'Education', experience: 'Experience', courses: 'Courses', interests: 'Interests', projects: 'Projects', plans: 'Plans', contact: 'Contact' },
    hero: {
      role: 'Information Systems student · KBTU',
      greeting: 'Hi, I’m Zarina Ospanova',
      intro: 'I’m a third-year Information Systems student at KBTU who enjoys turning ideas into working software — from C++ problem solving to web applications and vibe-coded projects. Outside of studies I read, swim, explore new places, and I’m learning Chinese as my fourth language.',
      ctaProjects: 'View projects',
      ctaContact: 'Contact me'
    },
    education: {
      title: 'Education',
      uniPeriod: '2024 – present',
      uniName: 'Kazakh-British Technical University (KBTU)',
      uniSchool: 'School of Information Technology and Engineering',
      uniMajor: 'Major: Information Systems · 3rd year',
      schoolPeriod: 'Graduated in 2024',
      schoolName: 'School-gymnasium No. 152, Almaty'
    },
    photoAlt: 'Portrait of Zarina Ospanova',
    experience: {
      title: 'Work experience',
      items: [
        { period: 'June 2026 – present', role: 'Business Analyst', company: 'YILIANDA International', desc: '' },
        { period: 'August 2024 – May 2026', role: 'Curator-mentor (UNT preparation)', company: 'Akzhol Education', desc: 'Mentored 11th-grade students preparing for the Unified National Testing (UNT) in mathematics and informatics.' }
      ]
    },
    courses: {
      title: 'Completed courses',
      subtitle: 'Selected courses from my studies at KBTU.',
      items: [
        { name: 'Programming Principles I (C++)', desc: 'Solving a wide range of interesting problems in C++.' },
        { name: 'Programming Principles II (Python)', desc: 'Creating different games with Python and Pygame.' },
        { name: 'Databases', desc: 'Relational databases, SQL and MySQL.' },
        { name: 'Algorithms and Data Structures', desc: 'Hard but interesting problems that train critical thinking.' },
        { name: 'Object-Oriented Programming', desc: 'Classes, objects, inheritance and encapsulation.' },
        { name: 'Discrete Mathematics', desc: 'Logic and logical operations.' },
        { name: 'Linear Algebra', desc: 'Matrices and mathematical problem solving.' },
        { name: 'Web Development', desc: 'Building my own web applications.' },
        { name: 'Computer Networks and Cybersecurity', desc: 'Routers, networks and the basics of security.' },
        { name: 'Fundamentals of Business for Information Systems', desc: 'How information systems support business.' },
        { name: 'Introduction to Information Systems', desc: 'Core concepts of information systems.' },
        { name: 'Software Engineering (in progress)', desc: 'Requirements, design, testing and vibe coding — my favourite course.' },
        { name: 'Chinese', desc: 'My fourth language, which I have just started learning.' }
      ]
    },
    interests: {
      title: 'Interests & achievements',
      hobbiesTitle: 'Hobbies',
      hobbies: ['Reading books', 'Exploring new places', 'Listening to music', 'Time with close people'],
      achievementsTitle: 'Achievements',
      achievements: ['3rd place — Republican Mathematics Olympiad (school years)', 'Certificates from essay competitions and olympiads'],
      activitiesTitle: 'Extracurricular',
      activities: ['Swimming', 'Book club']
    },
    projects: {
      title: 'Projects',
      text: 'My university mini-projects and course assignments are on GitHub — from C++ and Python tasks to databases and web development.',
      githubTitle: 'University projects',
      githubDesc: 'Mini-projects and assignments from my KBTU courses.',
      githubBtn: 'Open GitHub',
      siteTitle: 'This website',
      siteDesc: 'A four-language personal site built with AI-assisted (vibe) coding for the Software Engineering course: requirements, design, testing and deployment.'
    },
    plans: {
      title: 'Future plans',
      text: 'I plan to do a Master’s degree in Data Science or Business IT in London, UK, to combine technical skills with an understanding of business.'
    },
    contact: {
      title: 'Contact',
      text: 'Want to get in touch? Send a message with the form below or find me on GitHub.',
      name: 'Name', email: 'Email', message: 'Message', send: 'Send',
      note: 'The form opens your own email app — nothing is stored on this site.',
      subject: 'Message from personal website',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'The message must be at least 10 characters long.',
      success: 'Thank you! Your email app will open with the message ready to send.'
    },
    privacy: {
      title: 'Privacy',
      text: 'This is a static personal website. It uses no cookies, analytics or database, and it does not store form data — the form only opens your email app. The only thing saved in your browser is your chosen language. I publish only information I am comfortable sharing: no grades, documents, phone number or address.'
    },
    footer: 'Built with AI-assisted (vibe) coding · KBTU Software Engineering, 2026'
  },

  ru: {
    meta: {
      title: 'Зарина Оспанова — студентка KBTU, Информационные системы',
      description: 'Личный сайт Зарины Оспановой, студентки 3 курса KBTU по направлению «Информационные системы», Алматы.'
    },
    name: 'Зарина Оспанова',
    skip: 'Перейти к содержимому',
    langLabel: 'Выбор языка',
    nav: { label: 'Основная навигация', menu: 'Меню', about: 'Обо мне', education: 'Образование', experience: 'Опыт', courses: 'Дисциплины', interests: 'Интересы', projects: 'Проекты', plans: 'Планы', contact: 'Контакты' },
    hero: {
      role: 'Студентка направления «Информационные системы» · KBTU',
      greeting: 'Привет, я Зарина Оспанова',
      intro: 'Я студентка 3 курса KBTU по направлению «Информационные системы». Мне нравится превращать идеи в работающие программы — от задач на C++ до веб-приложений и проектов, созданных с помощью vibe coding. В свободное время читаю, плаваю, открываю новые места и изучаю китайский — мой четвёртый язык.',
      ctaProjects: 'Смотреть проекты',
      ctaContact: 'Связаться'
    },
    education: {
      title: 'Образование',
      uniPeriod: '2024 – по настоящее время',
      uniName: 'Казахстанско-Британский технический университет (KBTU)',
      uniSchool: 'Школа информационных технологий и инженерии',
      uniMajor: 'Направление: Информационные системы · 3 курс',
      schoolPeriod: 'Окончила в 2024 году',
      schoolName: 'Школа-гимназия № 152, Алматы'
    },
    photoAlt: 'Портрет Зарины Оспановой',
    experience: {
      title: 'Опыт работы',
      items: [
        { period: 'Июнь 2026 – по настоящее время', role: 'Бизнес-аналитик', company: 'YILIANDA International', desc: '' },
        { period: 'Август 2024 – май 2026', role: 'Куратор-ментор (подготовка к ЕНТ)', company: 'Akzhol Education', desc: 'Готовила учеников 11 класса к ЕНТ по математике и информатике.' }
      ]
    },
    courses: {
      title: 'Пройденные дисциплины',
      subtitle: 'Избранные дисциплины, изученные в KBTU.',
      items: [
        { name: 'Принципы программирования I (C++)', desc: 'Решение самых разных интересных задач на C++.' },
        { name: 'Принципы программирования II (Python)', desc: 'Создание различных игр на Python и Pygame.' },
        { name: 'Базы данных', desc: 'Реляционные базы данных, SQL и MySQL.' },
        { name: 'Алгоритмы и структуры данных', desc: 'Сложные, но интересные задачи, развивающие критическое мышление.' },
        { name: 'Объектно-ориентированное программирование', desc: 'Классы, объекты, наследование и инкапсуляция.' },
        { name: 'Дискретная математика', desc: 'Логика и логические операции.' },
        { name: 'Линейная алгебра', desc: 'Матрицы и решение математических задач.' },
        { name: 'Веб-разработка', desc: 'Создание собственных веб-приложений.' },
        { name: 'Компьютерные сети и кибербезопасность', desc: 'Маршрутизаторы, сети и основы безопасности.' },
        { name: 'Основы бизнеса в информационных системах', desc: 'Как информационные системы поддерживают бизнес.' },
        { name: 'Введение в информационные системы', desc: 'Основные понятия информационных систем.' },
        { name: 'Программная инженерия (изучаю сейчас)', desc: 'Требования, проектирование, тестирование и vibe coding — мой любимый курс.' },
        { name: 'Китайский язык', desc: 'Мой четвёртый язык, который я только начала изучать.' }
      ]
    },
    interests: {
      title: 'Интересы и достижения',
      hobbiesTitle: 'Хобби',
      hobbies: ['Чтение книг', 'Новые места', 'Музыка', 'Время с близкими'],
      achievementsTitle: 'Достижения',
      achievements: ['3 место — Республиканская олимпиада по математике (в школьные годы)', 'Сертификаты конкурсов эссе и олимпиад'],
      activitiesTitle: 'Внеучебная деятельность',
      activities: ['Плавание', 'Книжный клуб']
    },
    projects: {
      title: 'Проекты',
      text: 'Мои учебные мини-проекты и задания размещены на GitHub — от задач на C++ и Python до баз данных и веб-разработки.',
      githubTitle: 'Университетские проекты',
      githubDesc: 'Мини-проекты и задания по дисциплинам KBTU.',
      githubBtn: 'Открыть GitHub',
      siteTitle: 'Этот сайт',
      siteDesc: 'Личный сайт на четырёх языках, созданный с помощью ИИ (vibe coding) для курса «Программная инженерия»: требования, проектирование, тестирование и публикация.'
    },
    plans: {
      title: 'Планы на будущее',
      text: 'Планирую поступить в магистратуру по Data Science или Business IT в Лондоне (Великобритания), чтобы соединить технические навыки с пониманием бизнеса.'
    },
    contact: {
      title: 'Контакты',
      text: 'Хотите связаться? Напишите через форму ниже или найдите меня на GitHub.',
      name: 'Имя', email: 'Эл. почта', message: 'Сообщение', send: 'Отправить',
      note: 'Форма открывает вашу почтовую программу — на сайте ничего не сохраняется.',
      subject: 'Сообщение с личного сайта',
      errName: 'Пожалуйста, введите имя.',
      errEmail: 'Введите корректный адрес электронной почты.',
      errMessage: 'Сообщение должно содержать не менее 10 символов.',
      success: 'Спасибо! Откроется ваша почтовая программа с готовым письмом.'
    },
    privacy: {
      title: 'Конфиденциальность',
      text: 'Это статический личный сайт. Он не использует cookies, аналитику и базу данных и не сохраняет данные формы — форма только открывает вашу почтовую программу. В браузере сохраняется лишь выбранный язык. Я публикую только ту информацию, которой готова поделиться: без оценок, документов, номера телефона и адреса.'
    },
    footer: 'Создано с помощью ИИ (vibe coding) · KBTU, Программная инженерия, 2026'
  },

  kk: {
    meta: {
      title: 'Зарина Оспанова — KBTU, Ақпараттық жүйелер студенті',
      description: 'KBTU-дың «Ақпараттық жүйелер» мамандығының 3-курс студенті Зарина Оспанованың жеке сайты, Алматы.'
    },
    name: 'Зарина Оспанова',
    skip: 'Негізгі мазмұнға өту',
    langLabel: 'Тілді таңдау',
    nav: { label: 'Негізгі навигация', menu: 'Мәзір', about: 'Мен туралы', education: 'Білім', experience: 'Тәжірибе', courses: 'Пәндер', interests: 'Қызығушылықтар', projects: 'Жобалар', plans: 'Жоспарлар', contact: 'Байланыс' },
    hero: {
      role: '«Ақпараттық жүйелер» студенті · KBTU',
      greeting: 'Сәлем, мен — Зарина Оспанова',
      intro: 'Мен KBTU-дың «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Идеяларды жұмыс істейтін бағдарламаға айналдырғанды ұнатамын — C++ тіліндегі есептерден бастап веб-қосымшалар мен vibe coding жобаларына дейін. Бос уақытымда кітап оқимын, жүземін, жаңа жерлерді аралаймын және төртінші тілім — қытай тілін үйреніп жүрмін.',
      ctaProjects: 'Жобаларды көру',
      ctaContact: 'Хабарласу'
    },
    education: {
      title: 'Білім',
      uniPeriod: '2024 – қазіргі уақытқа дейін',
      uniName: 'Қазақстан-Британ техникалық университеті (KBTU)',
      uniSchool: 'Ақпараттық технологиялар және инженерия мектебі',
      uniMajor: 'Мамандығы: Ақпараттық жүйелер · 3-курс',
      schoolPeriod: '2024 жылы бітірдім',
      schoolName: '№152 мектеп-гимназия, Алматы'
    },
    photoAlt: 'Зарина Оспанованың портреті',
    experience: {
      title: 'Жұмыс тәжірибесі',
      items: [
        { period: 'Маусым 2026 – қазіргі уақытқа дейін', role: 'Бизнес-талдаушы', company: 'YILIANDA International', desc: '' },
        { period: 'Тамыз 2024 – мамыр 2026', role: 'Куратор-ментор (ҰБТ-ға дайындық)', company: 'Akzhol Education', desc: '11-сынып оқушыларын математика және информатика пәндерінен ҰБТ-ға дайындадым.' }
      ]
    },
    courses: {
      title: 'Оқыған пәндерім',
      subtitle: 'KBTU-да оқыған таңдаулы пәндерім.',
      items: [
        { name: 'Бағдарламалау негіздері I (C++)', desc: 'C++ тілінде түрлі қызықты есептер шығару.' },
        { name: 'Бағдарламалау негіздері II (Python)', desc: 'Python және Pygame арқылы түрлі ойындар жасау.' },
        { name: 'Деректер қоры', desc: 'Реляциялық деректер қоры, SQL және MySQL.' },
        { name: 'Алгоритмдер және деректер құрылымдары', desc: 'Сыни ойлауды дамытатын күрделі әрі қызықты есептер.' },
        { name: 'Объектіге бағытталған бағдарламалау', desc: 'Кластар, объектілер, мұрагерлік және инкапсуляция.' },
        { name: 'Дискретті математика', desc: 'Логика және логикалық амалдар.' },
        { name: 'Сызықтық алгебра', desc: 'Матрицалар және математикалық есептер шығару.' },
        { name: 'Веб-әзірлеу', desc: 'Өз веб-қосымшаларымды жасау.' },
        { name: 'Компьютерлік желілер және киберқауіпсіздік', desc: 'Маршрутизаторлар, желілер және қауіпсіздік негіздері.' },
        { name: 'Ақпараттық жүйелердегі бизнес негіздері', desc: 'Ақпараттық жүйелердің бизнесті қалай қолдайтыны.' },
        { name: 'Ақпараттық жүйелерге кіріспе', desc: 'Ақпараттық жүйелердің негізгі ұғымдары.' },
        { name: 'Бағдарламалық инженерия (қазір оқып жүрмін)', desc: 'Талаптар, жобалау, тестілеу және vibe coding — ең ұнайтын пәнім.' },
        { name: 'Қытай тілі', desc: 'Жаңадан үйрене бастаған төртінші тілім.' }
      ]
    },
    interests: {
      title: 'Қызығушылықтар мен жетістіктер',
      hobbiesTitle: 'Хоббилер',
      hobbies: ['Кітап оқу', 'Жаңа жерлерді аралау', 'Музыка тыңдау', 'Жақындарыммен уақыт өткізу'],
      achievementsTitle: 'Жетістіктер',
      achievements: ['Республикалық математика олимпиадасы — 3-орын (мектеп кезінде)', 'Эссе байқаулары мен олимпиадалардың сертификаттары'],
      activitiesTitle: 'Сабақтан тыс іс-шаралар',
      activities: ['Жүзу', 'Кітап клубы']
    },
    projects: {
      title: 'Жобалар',
      text: 'Университеттегі шағын жобаларым мен тапсырмаларым GitHub-та орналасқан — C++ және Python есептерінен бастап деректер қоры мен веб-әзірлеуге дейін.',
      githubTitle: 'Университет жобалары',
      githubDesc: 'KBTU пәндері бойынша шағын жобалар мен тапсырмалар.',
      githubBtn: 'GitHub-ты ашу',
      siteTitle: 'Осы сайт',
      siteDesc: '«Бағдарламалық инженерия» курсы үшін AI көмегімен (vibe coding) жасалған төрт тілді жеке сайт: талаптар, жобалау, тестілеу және жариялау.'
    },
    plans: {
      title: 'Болашақ жоспарлар',
      text: 'Техникалық білімді бизнесті түсінумен ұштастыру үшін Лондонда (Ұлыбритания) Data Science немесе Business IT бағыты бойынша магистратурада оқуды жоспарлап отырмын.'
    },
    contact: {
      title: 'Байланыс',
      text: 'Хабарласқыңыз келе ме? Төмендегі форма арқылы жазыңыз немесе мені GitHub-тан табыңыз.',
      name: 'Аты', email: 'Электрондық пошта', message: 'Хабарлама', send: 'Жіберу',
      note: 'Форма сіздің пошта бағдарламаңызды ашады — сайтта ешнәрсе сақталмайды.',
      subject: 'Жеке сайттан хабарлама',
      errName: 'Атыңызды енгізіңіз.',
      errEmail: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
      errMessage: 'Хабарлама кемінде 10 таңбадан тұруы керек.',
      success: 'Рақмет! Хат дайын күйде пошта бағдарламаңыз ашылады.'
    },
    privacy: {
      title: 'Құпиялылық',
      text: 'Бұл — статикалық жеке сайт. Ол cookie файлдарын, аналитиканы немесе деректер қорын қолданбайды және форма деректерін сақтамайды — форма тек пошта бағдарламаңызды ашады. Браузеріңізде тек таңдалған тіл сақталады. Мен тек бөлісуге келісетін ақпаратты ғана жариялаймын: бағалар, құжаттар, телефон нөмірі мен мекенжай көрсетілмейді.'
    },
    footer: 'AI көмегімен (vibe coding) жасалды · KBTU, Бағдарламалық инженерия, 2026'
  },

  zh: {
    meta: {
      title: '扎丽娜·奥斯帕诺娃 — KBTU 信息系统专业学生',
      description: '扎丽娜·奥斯帕诺娃的个人网站。她是阿拉木图哈萨克-英国技术大学（KBTU）信息系统专业三年级学生。'
    },
    name: '扎丽娜·奥斯帕诺娃',
    skip: '跳到主要内容',
    langLabel: '选择语言',
    nav: { label: '主导航', menu: '菜单', about: '关于我', education: '教育经历', experience: '经历', courses: '课程', interests: '兴趣', projects: '项目', plans: '计划', contact: '联系' },
    hero: {
      role: '信息系统专业学生 · KBTU',
      greeting: '你好，我是扎丽娜·奥斯帕诺娃',
      intro: '我是 KBTU 信息系统专业的三年级学生，喜欢把想法变成可以运行的软件——从用 C++ 解题到开发 Web 应用和 vibe coding 项目。课余时间我喜欢读书、游泳、探索新地方，并且正在学习中文——我的第四门语言。',
      ctaProjects: '查看项目',
      ctaContact: '联系我'
    },
    education: {
      title: '教育经历',
      uniPeriod: '2024 年至今',
      uniName: '哈萨克-英国技术大学（KBTU）',
      uniSchool: '信息技术与工程学院',
      uniMajor: '专业：信息系统 · 三年级',
      schoolPeriod: '2024 年毕业',
      schoolName: '阿拉木图第 152 号文理中学'
    },
    photoAlt: '扎丽娜·奥斯帕诺娃的照片',
    experience: {
      title: '工作经历',
      items: [
        { period: '2026 年 6 月至今', role: '业务分析师', company: 'YILIANDA International', desc: '' },
        { period: '2024 年 8 月 – 2026 年 5 月', role: '学业导师（UNT 备考）', company: 'Akzhol Education', desc: '辅导十一年级学生备考哈萨克斯坦国家统一考试（UNT）的数学和信息学。' }
      ]
    },
    courses: {
      title: '已修课程',
      subtitle: '我在 KBTU 学习的部分课程。',
      items: [
        { name: '程序设计原理 I（C++）', desc: '用 C++ 解决各种有趣的问题。' },
        { name: '程序设计原理 II（Python）', desc: '用 Python 和 Pygame 制作各种游戏。' },
        { name: '数据库', desc: '关系型数据库、SQL 和 MySQL。' },
        { name: '算法与数据结构', desc: '有难度但有趣的问题，锻炼批判性思维。' },
        { name: '面向对象程序设计', desc: '类、对象、继承和封装。' },
        { name: '离散数学', desc: '逻辑与逻辑运算。' },
        { name: '线性代数', desc: '矩阵与数学解题。' },
        { name: 'Web 开发', desc: '开发自己的 Web 应用。' },
        { name: '计算机网络与网络安全', desc: '路由器、网络和安全基础。' },
        { name: '信息系统中的商业基础', desc: '信息系统如何支持商业。' },
        { name: '信息系统导论', desc: '信息系统的核心概念。' },
        { name: '软件工程（正在学习）', desc: '需求、设计、测试和 vibe coding——我最喜欢的课程。' },
        { name: '中文', desc: '我的第四门语言，刚开始学习。' }
      ]
    },
    interests: {
      title: '兴趣与成就',
      hobbiesTitle: '爱好',
      hobbies: ['读书', '探索新地方', '听音乐', '与亲近的人共度时光'],
      achievementsTitle: '成就',
      achievements: ['全国数学奥林匹克竞赛第三名（中学时期）', '作文比赛和各类奥林匹克竞赛证书'],
      activitiesTitle: '课外活动',
      activities: ['游泳', '读书俱乐部']
    },
    projects: {
      title: '项目',
      text: '我的大学小项目和课程作业都在 GitHub 上——从 C++ 和 Python 题目到数据库和 Web 开发。',
      githubTitle: '大学项目',
      githubDesc: 'KBTU 课程中的小项目和作业。',
      githubBtn: '打开 GitHub',
      siteTitle: '本网站',
      siteDesc: '为软件工程课程借助 AI（vibe coding）制作的四语言个人网站：需求、设计、测试和部署。'
    },
    plans: {
      title: '未来计划',
      text: '我计划在英国伦敦攻读数据科学或商业 IT 方向的硕士学位，把技术能力与对商业的理解结合起来。'
    },
    contact: {
      title: '联系',
      text: '想联系我吗？请通过下面的表单留言，或在 GitHub 上找到我。',
      name: '姓名', email: '电子邮箱', message: '留言', send: '发送',
      note: '表单只会打开您自己的邮件应用——本网站不保存任何内容。',
      subject: '来自个人网站的留言',
      errName: '请输入您的姓名。',
      errEmail: '请输入有效的电子邮箱地址。',
      errMessage: '留言至少需要 10 个字符。',
      success: '谢谢！您的邮件应用将会打开，留言已准备好发送。'
    },
    privacy: {
      title: '隐私',
      text: '这是一个静态个人网站，不使用 Cookie、统计分析或数据库，也不保存表单数据——表单只会打开您的邮件应用。浏览器中只保存您选择的语言。我只公开自己愿意分享的信息：不公开成绩、证件、电话号码或住址。'
    },
    footer: '借助 AI（vibe coding）制作 · KBTU 软件工程课程，2026'
  }
};
