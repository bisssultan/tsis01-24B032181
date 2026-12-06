/*
 * All translatable text of the site, one object per language.
 * Rules (checked by tools/check_i18n.py):
 *  - every key must exist in kk, ru and en;
 *  - no value may contain the marker "TODO";
 *  - arrays must have the same length in every language.
 * Values are inserted with textContent (never innerHTML), so no markup is allowed here.
 * Every personal fact here was confirmed by the owner on 2026-12-06 (see ai/exchange-04.md).
 */
window.I18N = {
  en: {
    "brand.home": " — Amir Bissultan, home",
    "meta.title": "Amir Bissultan — KBTU student",
    "meta.description": "Personal website of Amir Bissultan, a third-year student at the School of Information Technology and Engineering, KBTU: education, coursework, projects and plans.",
    "skip": "Skip to content",
    "nav.label": "Main navigation",
    "nav.intro": "About",
    "nav.education": "Education",
    "nav.subjects": "Coursework",
    "nav.activities": "Activities",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "menu": "Menu",
    "lang.label": "Choose language",
    "avatar.alt": "Monogram with the initials A B",

    "intro.kicker": "3rd-year student · SITE, KBTU · Almaty",
    "intro.title": "Hi, I'm Amir Bissultan",
    "intro.text": "I am a third-year student at the School of Information Technology and Engineering of Kazakh-British Technical University. I am interested in software engineering and cybersecurity and I like building my own IT products.",
    "intro.cta": "Get in touch",

    "education.title": "Education",
    "education.uni.label": "University",
    "education.uni.name": "Kazakh-British Technical University (KBTU), Almaty",
    "education.uni.detail": "School of Information Technology and Engineering (SITE), 3rd year",
    "education.school.label": "High school",
    "education.school.name": "Republican Physics and Mathematics School, Almaty",
    "education.school.detail": "Graduated in 2024",

    "subjects.title": "Selected coursework",
    "subjects.intro": "Courses from my studies at KBTU. Grades are intentionally not published.",
    "subjects.items": [
      ["Software Engineering", "Requirements, design and UML, testing, Agile planning and deployment. This website is my project for this course."],
      ["Databases", "Data modelling, relational databases and SQL."],
      ["Algorithms and Data Structures", "Core data structures, algorithm design and complexity analysis."],
      ["Computer Networks", "Network architecture, protocols and how data travels across the internet."],
      ["Object-Oriented Programming", "Classes, objects, inheritance, polymorphism and object-oriented design."]
    ],

    "activities.title": "Hobbies, achievements and activities",
    "activities.hobbies.label": "Hobbies and interests",
    "activities.hobbies.items": ["Grappling", "Boxing", "Programming"],
    "activities.achievements.label": "Achievements and participation",
    "activities.achievements.items": [
      "Participated in City Hackathon 2026",
      "Developed my own startup idea in the JasDay Incubator"
    ],
    "activities.extra.label": "Extracurricular",
    "activities.extra.items": [
      "JasDay Incubator — startup incubator programme",
      "Running my own automotive multimedia localisation business (see Projects)"
    ],

    "projects.title": "Projects",
    "projects.ayon.name": "AYON",
    "projects.ayon.text": "An application for university applicants that I created.",
    "projects.cars.name": "Automotive multimedia localisation",
    "projects.cars.text": "My own business: localising the multimedia systems of cars, that is, switching their interface language to Russian.",
    "projects.site.name": "This website",
    "projects.site.text": "A responsive personal website in Kazakh, Russian and English, built through a documented AI-assisted workflow with requirements, UML diagrams and automated tests.",
    "projects.site.link": "My GitHub profile",
    "projects.new_tab": "(opens in a new tab)",

    "plans.title": "Future plans",
    "plans.items": [
      ["Expertise", "Develop expertise in software engineering and cybersecurity."],
      ["Products", "Build independent IT products."],
      ["Startups", "Launch my own startups."]
    ],

    "contact.title": "Contact",
    "contact.text": "The easiest way to reach me is by email or with the form below: it opens your own email app with the message ready to send. You can also find me on GitHub.",
    "contact.github": "GitHub: bisssultan",
    "contact.email_label": "Email:",
    "contact.form.title": "Write a message",
    "contact.form.name": "Your name",
    "contact.form.email": "Your email",
    "contact.form.message": "Message",
    "contact.form.send": "Open in email app",
    "contact.form.subject": "Message from your website",
    "contact.err.name": "Please enter your name (2–60 characters).",
    "contact.err.email": "Please enter a valid email address, for example name@example.com.",
    "contact.err.message": "Please write a message of 10–2000 characters.",
    "contact.ok": "Your email app should open now. If nothing happens, write to the address above.",
    "contact.fallback": "Open the prepared email",

    "privacy.title": "Privacy",
    "privacy.text1": "This site has no cookies, analytics, trackers or third-party scripts and stores nothing on a server.",
    "privacy.text2": "The only thing saved in your browser is the language you chose (localStorage). The contact form does not send data anywhere itself: it only opens your email app.",
    "privacy.text3": "I deliberately do not publish my phone number, home address, grades, documents or ID numbers.",

    "footer.text": "Built for CSCI2208 Software Engineering, KBTU.",
    "footer.source": "GitHub",

    "nf.title": "Page not found — Amir Bissultan",
    "nf.heading": "404 — page not found",
    "nf.text": "The page you are looking for does not exist or has moved.",
    "nf.home": "Back to the home page"
  },

  ru: {
    "brand.home": " — Амир Бисұлтан, на главную",
    "meta.title": "Амир Бисұлтан — студент КБТУ",
    "meta.description": "Личный сайт Амира Бисұлтана, студента 3 курса Школы информационных технологий и инженерии КБТУ: образование, курсы, проекты и планы.",
    "skip": "Перейти к содержимому",
    "nav.label": "Основная навигация",
    "nav.intro": "Обо мне",
    "nav.education": "Образование",
    "nav.subjects": "Курсы",
    "nav.activities": "Деятельность",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "nav.privacy": "Конфиденциальность",
    "menu": "Меню",
    "lang.label": "Выбор языка",
    "avatar.alt": "Монограмма с инициалами A B",

    "intro.kicker": "Студент 3 курса · SITE, КБТУ · Алматы",
    "intro.title": "Привет, я Амир Бисұлтан",
    "intro.text": "Я студент 3 курса Школы информационных технологий и инженерии Казахстанско-Британского технического университета. Меня интересуют программная инженерия и кибербезопасность, и мне нравится создавать собственные IT-продукты.",
    "intro.cta": "Связаться",

    "education.title": "Образование",
    "education.uni.label": "Университет",
    "education.uni.name": "Казахстанско-Британский технический университет (КБТУ), Алматы",
    "education.uni.detail": "Школа информационных технологий и инженерии (SITE), 3 курс",
    "education.school.label": "Школа",
    "education.school.name": "Республиканская физико-математическая школа (РФМШ), Алматы",
    "education.school.detail": "Окончил в 2024 году",

    "subjects.title": "Избранные курсы",
    "subjects.intro": "Курсы из моей учёбы в КБТУ. Оценки намеренно не публикуются.",
    "subjects.items": [
      ["Программная инженерия", "Требования, проектирование и UML, тестирование, Agile-планирование и развёртывание. Этот сайт — мой проект по этому курсу."],
      ["Базы данных", "Моделирование данных, реляционные базы данных и SQL."],
      ["Алгоритмы и структуры данных", "Основные структуры данных, построение алгоритмов и анализ сложности."],
      ["Компьютерные сети", "Архитектура сетей, протоколы и то, как данные передаются через интернет."],
      ["Объектно-ориентированное программирование", "Классы, объекты, наследование, полиморфизм и объектно-ориентированное проектирование."]
    ],

    "activities.title": "Хобби, достижения и внеучебная деятельность",
    "activities.hobbies.label": "Хобби и интересы",
    "activities.hobbies.items": ["Грэпплинг", "Бокс", "Программирование"],
    "activities.achievements.label": "Достижения и участие",
    "activities.achievements.items": [
      "Участвовал в City Hackathon 2026",
      "Разработал собственную стартап-идею в инкубаторе JasDay"
    ],
    "activities.extra.label": "Вне учёбы",
    "activities.extra.items": [
      "JasDay Incubator — программа стартап-инкубатора",
      "Веду собственный бизнес по локализации автомобильных мультимедийных систем (см. Проекты)"
    ],

    "projects.title": "Проекты",
    "projects.ayon.name": "AYON",
    "projects.ayon.text": "Приложение для абитуриентов, которое я создал.",
    "projects.cars.name": "Локализация автомобильных мультимедийных систем",
    "projects.cars.text": "Мой собственный бизнес: русификация мультимедийных систем автомобилей, то есть перевод их интерфейса на русский язык.",
    "projects.site.name": "Этот сайт",
    "projects.site.text": "Адаптивный личный сайт на казахском, русском и английском языках, сделанный по задокументированному процессу с ИИ-ассистентом: требования, UML-диаграммы и автотесты.",
    "projects.site.link": "Мой профиль на GitHub",
    "projects.new_tab": "(откроется в новой вкладке)",

    "plans.title": "Планы на будущее",
    "plans.items": [
      ["Экспертиза", "Развивать экспертизу в программной инженерии и кибербезопасности."],
      ["Продукты", "Создавать независимые IT-продукты."],
      ["Стартапы", "Запускать собственные стартапы."]
    ],

    "contact.title": "Контакты",
    "contact.text": "Проще всего написать мне на почту или через форму ниже — она откроет ваше почтовое приложение с готовым письмом. Ещё меня можно найти на GitHub.",
    "contact.github": "GitHub: bisssultan",
    "contact.email_label": "Почта:",
    "contact.form.title": "Написать сообщение",
    "contact.form.name": "Ваше имя",
    "contact.form.email": "Ваш email",
    "contact.form.message": "Сообщение",
    "contact.form.send": "Открыть в почте",
    "contact.form.subject": "Сообщение с вашего сайта",
    "contact.err.name": "Введите имя (от 2 до 60 символов).",
    "contact.err.email": "Введите корректный email, например name@example.com.",
    "contact.err.message": "Напишите сообщение длиной от 10 до 2000 символов.",
    "contact.ok": "Сейчас должно открыться почтовое приложение. Если ничего не произошло, напишите на адрес выше.",
    "contact.fallback": "Открыть подготовленное письмо",

    "privacy.title": "Конфиденциальность",
    "privacy.text1": "На сайте нет cookies, аналитики, трекеров и сторонних скриптов, и он ничего не хранит на сервере.",
    "privacy.text2": "В вашем браузере сохраняется только выбранный язык (localStorage). Форма связи сама никуда не отправляет данные — она лишь открывает ваше почтовое приложение.",
    "privacy.text3": "Я намеренно не публикую номер телефона, домашний адрес, оценки, документы и идентификационные номера.",

    "footer.text": "Сделано для курса CSCI2208 «Программная инженерия», КБТУ.",
    "footer.source": "GitHub",

    "nf.title": "Страница не найдена — Амир Бисұлтан",
    "nf.heading": "404 — страница не найдена",
    "nf.text": "Такой страницы нет, или она была перемещена.",
    "nf.home": "Вернуться на главную"
  },

  kk: {
    "brand.home": " — Амир Бисұлтан, басты бет",
    "meta.title": "Амир Бисұлтан — ҚБТУ студенті",
    "meta.description": "ҚБТУ Ақпараттық технологиялар және инженерия мектебінің 3-курс студенті Амир Бисұлтанның жеке сайты: білімі, курстары, жобалары мен жоспарлары.",
    "skip": "Негізгі мазмұнға өту",
    "nav.label": "Негізгі навигация",
    "nav.intro": "Мен туралы",
    "nav.education": "Білім",
    "nav.subjects": "Курстар",
    "nav.activities": "Белсенділік",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "nav.privacy": "Құпиялылық",
    "menu": "Мәзір",
    "lang.label": "Тілді таңдау",
    "avatar.alt": "A B бас әріптері бар монограмма",

    "intro.kicker": "3-курс студенті · SITE, ҚБТУ · Алматы",
    "intro.title": "Сәлем, мен Амир Бисұлтанмын",
    "intro.text": "Мен Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде 3-курста оқимын. Мені бағдарламалық инженерия мен киберқауіпсіздік қызықтырады, әрі өз IT-өнімдерімді жасағанды ұнатамын.",
    "intro.cta": "Байланысу",

    "education.title": "Білім",
    "education.uni.label": "Университет",
    "education.uni.name": "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
    "education.uni.detail": "Ақпараттық технологиялар және инженерия мектебі (SITE), 3-курс",
    "education.school.label": "Мектеп",
    "education.school.name": "Республикалық физика-математика мектебі, Алматы",
    "education.school.detail": "2024 жылы бітірдім",

    "subjects.title": "Таңдаулы курстар",
    "subjects.intro": "ҚБТУ-дағы оқуымдағы курстар. Бағалар әдейі жарияланбайды.",
    "subjects.items": [
      ["Бағдарламалық инженерия", "Талаптар, жобалау және UML, тестілеу, Agile жоспарлау және орналастыру. Бұл сайт — осы курс бойынша менің жобам."],
      ["Деректер қоры", "Деректерді модельдеу, реляциялық деректер қорлары және SQL."],
      ["Алгоритмдер және деректер құрылымдары", "Негізгі деректер құрылымдары, алгоритм құру және күрделілікті талдау."],
      ["Компьютерлік желілер", "Желі архитектурасы, хаттамалар және деректердің интернет арқылы қалай берілетіні."],
      ["Объектіге бағытталған бағдарламалау", "Кластар, объектілер, мұрагерлік, полиморфизм және объектіге бағытталған жобалау."]
    ],

    "activities.title": "Хоббилер, жетістіктер және белсенділік",
    "activities.hobbies.label": "Хоббилер мен қызығушылықтар",
    "activities.hobbies.items": ["Грэпплинг", "Бокс", "Бағдарламалау"],
    "activities.achievements.label": "Жетістіктер және қатысу",
    "activities.achievements.items": [
      "City Hackathon 2026 хакатонына қатыстым",
      "JasDay инкубаторында өз стартап идеямды әзірледім"
    ],
    "activities.extra.label": "Оқудан тыс",
    "activities.extra.items": [
      "JasDay Incubator — стартап-инкубатор бағдарламасы",
      "Көліктің мультимедиа жүйелерін локализациялау бойынша өз бизнесімді жүргіземін (Жобалар бөлімін қараңыз)"
    ],

    "projects.title": "Жобалар",
    "projects.ayon.name": "AYON",
    "projects.ayon.text": "Мен жасаған талапкерлерге арналған қосымша.",
    "projects.cars.name": "Көліктің мультимедиа жүйелерін локализациялау",
    "projects.cars.text": "Менің жеке бизнесім: көліктердің мультимедиа жүйелерін орыстандыру, яғни олардың интерфейс тілін орыс тіліне ауыстыру.",
    "projects.site.name": "Осы сайт",
    "projects.site.text": "ЖИ-көмекшісімен құжатталған процесс арқылы жасалған қазақ, орыс және ағылшын тілдеріндегі бейімделгіш жеке сайт: талаптар, UML-диаграммалар және автоматты тесттер.",
    "projects.site.link": "Менің GitHub профилім",
    "projects.new_tab": "(жаңа қойындыда ашылады)",

    "plans.title": "Болашақ жоспарлар",
    "plans.items": [
      ["Сараптама", "Бағдарламалық инженерия мен киберқауіпсіздік саласында тәжірибемді дамыту."],
      ["Өнімдер", "Тәуелсіз IT-өнімдер жасау."],
      ["Стартаптар", "Өз стартаптарымды іске қосу."]
    ],

    "contact.title": "Байланыс",
    "contact.text": "Маған жазудың ең оңай жолы — электрондық пошта немесе төмендегі форма: ол дайын хатпен сіздің пошта қолданбаңызды ашады. Сондай-ақ мені GitHub-тан таба аласыз.",
    "contact.github": "GitHub: bisssultan",
    "contact.email_label": "Пошта:",
    "contact.form.title": "Хабарлама жазу",
    "contact.form.name": "Атыңыз",
    "contact.form.email": "Email-іңіз",
    "contact.form.message": "Хабарлама",
    "contact.form.send": "Поштада ашу",
    "contact.form.subject": "Сайтыңыздан келген хабарлама",
    "contact.err.name": "Атыңызды енгізіңіз (2–60 таңба).",
    "contact.err.email": "Дұрыс email енгізіңіз, мысалы name@example.com.",
    "contact.err.message": "Ұзындығы 10–2000 таңба болатын хабарлама жазыңыз.",
    "contact.ok": "Қазір пошта қолданбасы ашылуы керек. Ештеңе болмаса, жоғарыдағы мекенжайға жазыңыз.",
    "contact.fallback": "Дайын хатты ашу",

    "privacy.title": "Құпиялылық",
    "privacy.text1": "Бұл сайтта cookie файлдары, аналитика, трекерлер және бөгде скриптер жоқ, ол серверде ештеңе сақтамайды.",
    "privacy.text2": "Браузеріңізде тек таңдаған тіліңіз сақталады (localStorage). Байланыс формасы деректерді өзі ешқайда жібермейді — ол тек пошта қолданбаңызды ашады.",
    "privacy.text3": "Мен телефон нөмірімді, үй мекенжайымды, бағаларымды, құжаттарымды және сәйкестендіру нөмірлерімді әдейі жарияламаймын.",

    "footer.text": "ҚБТУ-дағы CSCI2208 «Бағдарламалық инженерия» курсы үшін жасалды.",
    "footer.source": "GitHub",

    "nf.title": "Бет табылмады — Амир Бисұлтан",
    "nf.heading": "404 — бет табылмады",
    "nf.text": "Сіз іздеген бет жоқ немесе басқа жерге көшірілген.",
    "nf.home": "Басты бетке оралу"
  }
};
