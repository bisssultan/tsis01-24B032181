/*
 * All translatable text of the site, one object per language.
 * Rules (checked by tools/check_i18n.py):
 *  - every key must exist in kk, ru and en;
 *  - no value may contain the marker "TODO";
 *  - arrays must have the same length in every language.
 * Values are inserted with textContent (never innerHTML), so no markup is allowed here.
 */
window.I18N = {
  en: {
    "brand.home": " — Bissultan Amir, home",
    "meta.title": "Bissultan Amir — KBTU student",
    "meta.description": "Personal website of Bissultan Amir, a student at Kazakh-British Technical University: education, subjects, projects and plans.",
    "skip": "Skip to content",
    "nav.label": "Main navigation",
    "nav.intro": "About",
    "nav.education": "Education",
    "nav.subjects": "Subjects",
    "nav.activities": "Activities",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "menu": "Menu",
    "lang.label": "Choose language",
    "avatar.alt": "Monogram with the initials B A",

    "intro.kicker": "Software engineering student · Almaty",
    "intro.title": "Hi, I'm Bissultan Amir",
    "intro.text": "I study at Kazakh-British Technical University and like building things that people actually use — from web pages to car multimedia set-ups. This site shows what I study, what I do and how to reach me.",
    "intro.cta": "Get in touch",

    "education.title": "Education",
    "education.uni.label": "University",
    "education.uni.name": "Kazakh-British Technical University (KBTU), Almaty",
    "education.uni.detail": "TODO: major (for example Information Systems), School of Information Technology and Engineering, 3rd year, 2024 – present",
    "education.school.label": "High school",
    "education.school.name": "TODO: school name, city",
    "education.school.detail": "TODO: graduation year, profile (for example physics and mathematics)",

    "subjects.title": "Completed subjects",
    "subjects.intro": "A selection of courses I have completed or am taking now. Grades are intentionally not published.",
    "subjects.items": [
      ["Software Engineering (CSCI2208)", "Requirements, design and UML, testing, Agile planning and deployment — this website is my course project."],
      ["TODO: subject 2", "TODO: one-line description"],
      ["TODO: subject 3", "TODO: one-line description"],
      ["TODO: subject 4", "TODO: one-line description"],
      ["TODO: subject 5", "TODO: one-line description"],
      ["TODO: subject 6", "TODO: one-line description"]
    ],

    "activities.title": "Hobbies, achievements and activities",
    "activities.hobbies.label": "Hobbies",
    "activities.hobbies.items": ["Cars and in-car electronics", "TODO: hobby 2", "TODO: hobby 3"],
    "activities.achievements.label": "Achievements",
    "activities.achievements.items": ["TODO: achievement (olympiad, certificate, competition) or remove"],
    "activities.extra.label": "Extracurricular",
    "activities.extra.items": ["Running a small car-multimedia localisation service with a team (see Projects)", "TODO: club, volunteering or sport"],

    "projects.title": "Projects",
    "projects.site.name": "This website",
    "projects.site.text": "A three-language (kk/ru/en) responsive personal site built through a documented AI-assisted workflow: requirements, UML, automated tests and deployment on InfinityFree.",
    "projects.site.link": "Source code on GitHub",
    "projects.cars.name": "Car multimedia localisation",
    "projects.cars.text": "Together with a small team I switch the interface language of multimedia systems in European, Korean and Chinese cars to Russian. I handle clients' requests and the technical side of the set-up.",
    "projects.new_tab": "(opens in a new tab)",

    "plans.title": "Future plans",
    "plans.items": [
      ["Now", "TODO: what you focus on this year"],
      ["Next", "TODO: internship / next step"],
      ["After graduation", "TODO: career or master's plans"]
    ],

    "contact.title": "Contact",
    "contact.text": "The easiest way to reach me is the form below — it opens your own email app with the message ready to send. You can also find me on GitHub.",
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
    "privacy.text3": "I deliberately do not publish my phone number, home address, grades, documents or ID numbers (only the student ID in the repository name, which the course requires).",

    "footer.text": "Built for CSCI2208 Software Engineering, KBTU.",
    "footer.source": "Source code",

    "nf.title": "Page not found — Bissultan Amir",
    "nf.heading": "404 — page not found",
    "nf.text": "The page you are looking for does not exist or has moved.",
    "nf.home": "Back to the home page"
  },

  ru: {
    "brand.home": " — Бисұлтан Амир, на главную",
    "meta.title": "Бисұлтан Амир — студент КБТУ",
    "meta.description": "Личный сайт Бисұлтана Амира, студента Казахстанско-Британского технического университета: образование, предметы, проекты и планы.",
    "skip": "Перейти к содержимому",
    "nav.label": "Основная навигация",
    "nav.intro": "Обо мне",
    "nav.education": "Образование",
    "nav.subjects": "Предметы",
    "nav.activities": "Деятельность",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "nav.privacy": "Конфиденциальность",
    "menu": "Меню",
    "lang.label": "Выбор языка",
    "avatar.alt": "Монограмма с инициалами Б А",

    "intro.kicker": "Студент направления «Программная инженерия» · Алматы",
    "intro.title": "Привет, я Бисұлтан Амир",
    "intro.text": "Я учусь в Казахстанско-Британском техническом университете и люблю делать вещи, которыми люди действительно пользуются, — от веб-страниц до настройки автомобильных мультимедийных систем. Здесь — что я изучаю, чем занимаюсь и как со мной связаться.",
    "intro.cta": "Связаться",

    "education.title": "Образование",
    "education.uni.label": "Университет",
    "education.uni.name": "Казахстанско-Британский технический университет (КБТУ), Алматы",
    "education.uni.detail": "TODO: специальность, Школа информационных технологий и инженерии, 3 курс, 2024 – н. в.",
    "education.school.label": "Школа",
    "education.school.name": "TODO: название школы, город",
    "education.school.detail": "TODO: год окончания, профиль",

    "subjects.title": "Пройденные предметы",
    "subjects.intro": "Часть курсов, которые я прошёл или прохожу сейчас. Оценки намеренно не публикуются.",
    "subjects.items": [
      ["Программная инженерия (CSCI2208)", "Требования, проектирование и UML, тестирование, Agile-планирование и развёртывание — этот сайт и есть мой курсовой проект."],
      ["TODO: предмет 2", "TODO: описание в одну строку"],
      ["TODO: предмет 3", "TODO: описание в одну строку"],
      ["TODO: предмет 4", "TODO: описание в одну строку"],
      ["TODO: предмет 5", "TODO: описание в одну строку"],
      ["TODO: предмет 6", "TODO: описание в одну строку"]
    ],

    "activities.title": "Хобби, достижения и внеучебная деятельность",
    "activities.hobbies.label": "Хобби",
    "activities.hobbies.items": ["Автомобили и автоэлектроника", "TODO: хобби 2", "TODO: хобби 3"],
    "activities.achievements.label": "Достижения",
    "activities.achievements.items": ["TODO: достижение (олимпиада, сертификат, соревнование) или удалить"],
    "activities.extra.label": "Вне учёбы",
    "activities.extra.items": ["Вместе с командой веду небольшой сервис по русификации автомобильных мультимедийных систем (см. Проекты)", "TODO: клуб, волонтёрство или спорт"],

    "projects.title": "Проекты",
    "projects.site.name": "Этот сайт",
    "projects.site.text": "Адаптивный личный сайт на трёх языках (kk/ru/en), сделанный по задокументированному процессу с ИИ-ассистентом: требования, UML, автотесты и размещение на InfinityFree.",
    "projects.site.link": "Исходный код на GitHub",
    "projects.cars.name": "Русификация автомобильных мультимедийных систем",
    "projects.cars.text": "С небольшой командой переводим интерфейс мультимедийных систем европейских, корейских и китайских автомобилей на русский язык. Я веду заявки клиентов и техническую часть настройки.",
    "projects.new_tab": "(откроется в новой вкладке)",

    "plans.title": "Планы на будущее",
    "plans.items": [
      ["Сейчас", "TODO: на чём фокус в этом году"],
      ["Дальше", "TODO: стажировка / следующий шаг"],
      ["После выпуска", "TODO: карьера или магистратура"]
    ],

    "contact.title": "Контакты",
    "contact.text": "Проще всего написать через форму ниже — она откроет ваше почтовое приложение с готовым письмом. Ещё меня можно найти на GitHub.",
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
    "privacy.text3": "Я намеренно не публикую номер телефона, домашний адрес, оценки, документы и идентификационные номера (кроме студенческого ID в названии репозитория — этого требует курс).",

    "footer.text": "Сделано для курса CSCI2208 «Программная инженерия», КБТУ.",
    "footer.source": "Исходный код",

    "nf.title": "Страница не найдена — Бисұлтан Амир",
    "nf.heading": "404 — страница не найдена",
    "nf.text": "Такой страницы нет, или она была перемещена.",
    "nf.home": "Вернуться на главную"
  },

  kk: {
    "brand.home": " — Бисұлтан Әмір, басты бет",
    "meta.title": "Бисұлтан Әмір — ҚБТУ студенті",
    "meta.description": "Қазақстан-Британ техникалық университетінің студенті Бисұлтан Әмірдің жеке сайты: білімі, пәндері, жобалары мен жоспарлары.",
    "skip": "Негізгі мазмұнға өту",
    "nav.label": "Негізгі навигация",
    "nav.intro": "Мен туралы",
    "nav.education": "Білім",
    "nav.subjects": "Пәндер",
    "nav.activities": "Белсенділік",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "nav.privacy": "Құпиялылық",
    "menu": "Мәзір",
    "lang.label": "Тілді таңдау",
    "avatar.alt": "Б А бас әріптері бар монограмма",

    "intro.kicker": "Бағдарламалық инженерия студенті · Алматы",
    "intro.title": "Сәлем, мен Бисұлтан Әмірмін",
    "intro.text": "Мен Қазақстан-Британ техникалық университетінде оқимын және адамдар шынымен қолданатын нәрселер жасағанды ұнатамын — веб-беттерден бастап көліктің мультимедиа жүйесін баптауға дейін. Бұл сайтта не оқитынымды, немен айналысатынымды және менімен қалай байланысуға болатынын көрсетемін.",
    "intro.cta": "Байланысу",

    "education.title": "Білім",
    "education.uni.label": "Университет",
    "education.uni.name": "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
    "education.uni.detail": "TODO: мамандық, Ақпараттық технологиялар және инженерия мектебі, 3-курс, 2024 – қазір",
    "education.school.label": "Мектеп",
    "education.school.name": "TODO: мектеп атауы, қала",
    "education.school.detail": "TODO: бітірген жылы, бейіні",

    "subjects.title": "Өткен пәндер",
    "subjects.intro": "Мен өткен немесе қазір оқып жүрген курстардың бір бөлігі. Бағалар әдейі жарияланбайды.",
    "subjects.items": [
      ["Бағдарламалық инженерия (CSCI2208)", "Талаптар, жобалау және UML, тестілеу, Agile жоспарлау және орналастыру — бұл сайт менің курстық жобам."],
      ["TODO: пән 2", "TODO: бір жолдық сипаттама"],
      ["TODO: пән 3", "TODO: бір жолдық сипаттама"],
      ["TODO: пән 4", "TODO: бір жолдық сипаттама"],
      ["TODO: пән 5", "TODO: бір жолдық сипаттама"],
      ["TODO: пән 6", "TODO: бір жолдық сипаттама"]
    ],

    "activities.title": "Хоббилер, жетістіктер және белсенділік",
    "activities.hobbies.label": "Хоббилер",
    "activities.hobbies.items": ["Көліктер және автоэлектроника", "TODO: хобби 2", "TODO: хобби 3"],
    "activities.achievements.label": "Жетістіктер",
    "activities.achievements.items": ["TODO: жетістік (олимпиада, сертификат, жарыс) немесе өшіру"],
    "activities.extra.label": "Оқудан тыс",
    "activities.extra.items": ["Командамен бірге көліктің мультимедиа жүйесін орыстандыру бойынша шағын қызмет жүргіземін (Жобалар бөлімін қараңыз)", "TODO: клуб, волонтерлік немесе спорт"],

    "projects.title": "Жобалар",
    "projects.site.name": "Осы сайт",
    "projects.site.text": "ЖИ-көмекшісімен құжатталған процесс арқылы жасалған үш тілді (kk/ru/en) бейімделгіш жеке сайт: талаптар, UML, автоматты тесттер және InfinityFree-де орналастыру.",
    "projects.site.link": "GitHub-тағы бастапқы код",
    "projects.cars.name": "Көлік мультимедиасын орыстандыру",
    "projects.cars.text": "Шағын командамен бірге еуропалық, кореялық және қытайлық көліктердің мультимедиа жүйелерінің интерфейс тілін орыс тіліне ауыстырамыз. Мен клиенттердің өтінімдерін және баптаудың техникалық жағын жүргіземін.",
    "projects.new_tab": "(жаңа қойындыда ашылады)",

    "plans.title": "Болашақ жоспарлар",
    "plans.items": [
      ["Қазір", "TODO: биылғы басты мақсат"],
      ["Келесі қадам", "TODO: тағылымдама / келесі қадам"],
      ["Бітіргеннен кейін", "TODO: мансап немесе магистратура"]
    ],

    "contact.title": "Байланыс",
    "contact.text": "Маған жазудың ең оңай жолы — төмендегі форма: ол дайын хатпен сіздің пошта қолданбаңызды ашады. Сондай-ақ мені GitHub-тан таба аласыз.",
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
    "privacy.text3": "Мен телефон нөмірімді, үй мекенжайымды, бағаларымды, құжаттарымды және сәйкестендіру нөмірлерімді әдейі жарияламаймын (курс талап ететіндіктен, тек репозиторий атауындағы студенттік ID көрсетілген).",

    "footer.text": "ҚБТУ-дағы CSCI2208 «Бағдарламалық инженерия» курсы үшін жасалды.",
    "footer.source": "Бастапқы код",

    "nf.title": "Бет табылмады — Бисұлтан Әмір",
    "nf.heading": "404 — бет табылмады",
    "nf.text": "Сіз іздеген бет жоқ немесе басқа жерге көшірілген.",
    "nf.home": "Басты бетке оралу"
  }
};
