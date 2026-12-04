/* =========================================================
   CULTMACHINE — контент сайта
   ---------------------------------------------------------
   Здесь живут все темы, видео и треки. Редактируется вручную:
   меняйте тексты, ссылки YouTube и пути к картинкам.
   Видео-ссылки в демо-примерах — тестовые.
   ========================================================= */

window.CM = window.CM || {};

CM.content = {
  version: 1,

  topics: [
    {
      id: "topic-paint",
      title: "Покрас миниатюр",
      slug: "pokras-miniatyur",
      section: "warhammer",
      description: "Слои, проливки, блики и немного одержимости. От грунта до финального лака.",
      cover: "assets/img/thumbs/cadian.jpg",
      sort: 1
    },
    {
      id: "topic-terrain",
      title: "Террейн и базы",
      slug: "terrain-i-bazy",
      section: "warhammer",
      description: "Руины, обломки и подставки, на которых миниатюры выглядят живыми.",
      cover: "assets/img/thumbs/fantasy.jpg",
      sort: 2
    },
    {
      id: "topic-tech",
      title: "Техники и материалы",
      slug: "tehniki-i-materialy",
      section: "warhammer",
      description: "Аэрограф, смывки, пигменты и прочая алхимия варп-кузницы.",
      cover: "assets/img/thumbs/battle.jpg",
      sort: 3
    },
    {
      id: "topic-other",
      title: "Другие вселенные",
      slug: "drugie-vselennye",
      section: "other",
      description: "Модели, покрас и эксперименты вне Warhammer: другие масштабы, правила и настроение.",
      cover: "assets/img/thumbs/baal.jpg",
      sort: 4
    }
  ],

  videos: [
    {
      id: "video-other",
      topicId: "topic-other",
      title: "Модель вне Warhammer: с чего начать",
      slug: "model-vne-warhammer",
      youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
      description:
        "За пределами гримдарка тоже есть жизнь: другие масштабы, другие правила и другие материалы. Разбираем, что изменится, если вы впервые берёте модель из другой вселенной.\n\nГрунт, база, пара акцентов и честный разговор о том, зачем вообще выходить из зоны комфорта. Это тестовая запись раздела «Разное» — замените её своим видео в assets/js/content.js.",
      cover: "assets/img/thumbs/baal.jpg",
      gallery: [
        "assets/img/bg/baal.jpg",
        "assets/img/bg/battle.jpg"
      ],
      tags: ["другое", "новичкам"],
      featured: false,
      published: true,
      createdAt: "2026-12-02T15:00:00.000Z"
    },
    {
      id: "video-other-basics",
      topicId: "topic-other",
      title: "Покрас вне Warhammer: базовые слои",
      slug: "pokras-vne-warhammer-bazovye-sloi",
      youtubeUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
      description:
        "Модель из другой вселенной, другой масштаб и другие правила покраса. Начинаем с грунта и базовых слоёв, а заодно разбираем, чем такой покрас отличается от привычного Warhammer.\n\nНикакой магии: ровный слой, понятная палитра и аккуратные акценты. Всё, что нужно, чтобы модель перестала выглядеть пластиковой.",
      cover: "assets/img/thumbs/cadian.jpg",
      gallery: [
        "assets/img/bg/cadian.jpg",
        "assets/img/bg/battle.jpg"
      ],
      tags: ["покрас", "другое"],
      featured: false,
      published: true,
      createdAt: "2026-12-03T18:00:00.000Z"
    },
    {
      id: "video-other-resin",
      topicId: "topic-other",
      title: "Смола и металл: подготовка миниатюры",
      slug: "smola-i-metall-podgotovka",
      youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
      description:
        "Смоляная миниатюра требует подготовки: промывка, удаление облоя, штифты и грунт. Показываю порядок действий, который спасает модель от сколов и кривых стыков.\n\nОтдельно — про металл: чем он отличается от смолы и почему спешка здесь дороже всего.",
      cover: "assets/img/thumbs/battle.jpg",
      gallery: [
        "assets/img/bg/battle.jpg",
        "assets/img/bg/baal.jpg"
      ],
      tags: ["смола", "металл", "подготовка"],
      featured: false,
      published: true,
      createdAt: "2026-12-01T18:00:00.000Z"
    },
    {
      id: "video-blood-angels",
      topicId: "topic-paint",
      title: "Blood Angels",
      slug: "blood-angels",
      youtubeUrl: "https://www.youtube.com/shorts/ng7_ZrOZd1w",
      description:
        "Короткое видео Blood Angels. Ролик с YouTube-канала Sipovichit.\n\nПервый настоящий ролик в архиве Cultmachine.",
      cover: "assets/img/thumbs/cadian.jpg",
      gallery: [],
      tags: ["Blood Angels", "Space Marines", "Shorts"],
      featured: true,
      published: true,
      createdAt: "2026-12-04T18:00:00.000Z"
    },
    {
      id: "video-penitent",
      topicId: "topic-paint",
      title: "Penitent Engine",
      slug: "penitent-engine",
      youtubeUrl: "https://www.youtube.com/shorts/UL_O4HLFBPk",
      description:
        "Короткое видео Penitent Engine. Ролик с YouTube-канала Sipovichit.\n\nМашина покаяния, металл и огонь — ещё один штрих к архиву.",
      cover: "assets/img/thumbs/cadian.jpg",
      gallery: [],
      tags: ["Penitent Engine", "Shorts", "Sipovichit"],
      featured: false,
      published: true,
      createdAt: "2026-12-04T21:00:00.000Z"
    },
    {
      id: "video-grot-bomm",
      topicId: "topic-paint",
      title: "Grot Bomm",
      slug: "grot-bomm",
      youtubeUrl: "https://www.youtube.com/shorts/etTQy2qgDBk",
      description:
        "Короткое видео Grot Bomm. Ролик с YouTube-канала Sipovichit.\n\nЗелёная волна, взрывчатка и немного хаоса.",
      cover: "assets/img/thumbs/fantasy.jpg",
      gallery: [],
      tags: ["Orks", "Grot Bomm", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-04T20:00:00.000Z"
    },
    {
      id: "video-khorne",
      topicId: "topic-paint",
      title: "Берсерки Кхорна: кровь, латунь и ярость",
      slug: "berserki-khorna",
      youtubeUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
      description:
        "Красный, который не сливается в одно пятно: как разделить броню, латунь и кожу, чтобы миниатюра читалась с игрового стола.\n\nПоказываю слои, точечные высветления и быстрый способ сделать запёкшуюся кровь, которая выглядит старой, а не свежей.",
      cover: "assets/img/thumbs/khorne.jpg",
      gallery: [
        "assets/img/bg/khorne.jpg",
        "assets/img/bg/cadian.jpg"
      ],
      tags: ["Chaos", "Khorne", "броня"],
      featured: true,
      published: true,
      createdAt: "2026-11-19T16:30:00.000Z"
    },
    {
      id: "video-terrain",
      topicId: "topic-terrain",
      title: "Руины готического сектора из пенокартона",
      slug: "ruiny-goticheskogo-sektora",
      youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
      description:
        "Собираем стол на 1000 очков: руины храма, обрушенные стены и битый камень. Материалы — пенокартон, шпаклёвка, песок и немного терпения.\n\nВнутри — прочные основания, съёмные этажи и покрас, который прощает ошибки. Готовый террейн должен пережить не одну партию.",
      cover: "assets/img/thumbs/fantasy.jpg",
      gallery: [
        "assets/img/bg/fantasy.jpg",
        "assets/img/bg/battle.jpg"
      ],
      tags: ["террейн", "руины", "стол"],
      featured: true,
      published: true,
      createdAt: "2026-11-07T12:00:00.000Z"
    },
    {
      id: "video-weathering",
      topicId: "topic-tech",
      title: "Погодные эффекты: ржавчина и грязь без перебора",
      slug: "pogodnye-effekty",
      youtubeUrl: "https://www.youtube.com/watch?v=5qap5aO4i9A",
      description:
        "Пигменты, масляные смывки и губка — три инструмента, которых достаточно, чтобы миниатюра перестала выглядеть новой.\n\nРазбираем порядок слоёв, фиксацию пигментов и главное правило гримдарка: грязь должна поддерживать форму, а не съедать её.",
      cover: "assets/img/thumbs/battle.jpg",
      gallery: [
        "assets/img/bg/battle.jpg",
        "assets/img/bg/cadian.jpg"
      ],
      tags: ["weathering", "пигменты", "смывки"],
      featured: false,
      published: true,
      createdAt: "2026-10-26T19:15:00.000Z"
    },
    {
      id: "video-baal",
      topicId: "topic-terrain",
      title: "База «Щит Ваала»: обломки корабля и пепел",
      slug: "baza-shchit-vaala",
      youtubeUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      description:
        "Подставка, которая рассказывает историю: кусок обшивки, оплавленный металл и пепел сгоревшего мира.\n\nУчимся работать с объёмом на маленькой площади, крепить тяжёлые элементы и делать так, чтобы миниатюра стояла устойчиво.",
      cover: "assets/img/thumbs/baal.jpg",
      gallery: [
        "assets/img/bg/baal.jpg",
        "assets/img/bg/fantasy.jpg"
      ],
      tags: ["базы", "Blood Angels", "смола"],
      featured: false,
      published: true,
      createdAt: "2026-10-12T10:45:00.000Z"
    },
    {
      id: "video-cadian",
      topicId: "topic-paint",
      title: "Имперская гвардия: быстрый покрас отряда",
      slug: "imperskaya-gvardiya-bystro",
      youtubeUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
      description:
        "Десять кадианцев за вечер — реально, если не рисовать каждую пряжку в четыре слоя. Показываю конвейер: грунт, база, смывка, пара акцентов и лак.\n\nТакой подход не заменяет аккуратную работу, но позволяет быстро поставить на стол целый отряд и вернуться к героям позже.",
      cover: "assets/img/thumbs/ravens.jpg",
      gallery: [
        "assets/img/bg/ravens.jpg",
        "assets/img/bg/battle.jpg"
      ],
      tags: ["Astra Militarum", "скорость", "отряд"],
      featured: false,
      published: true,
      createdAt: "2026-09-30T17:20:00.000Z"
    }
  ],

  tracks: [
    {
      id: "track-kadiya-stoit",
      title: "Кадия стоит",
      description: "Valkira — «Кадия стоит». Песня о последнем рубеже: тяжёлый ритм и обречённая решимость.",
      youtubeUrl: "",
      audioUrl: "assets/audio/valkira-kadiya-stoit.mp3",
      cover: "assets/img/thumbs/cadian.jpg",
      tags: ["Valkira", "Кадия", "марш"],
      published: true,
      sort: 0,
      createdAt: "2026-12-04T22:00:00.000Z"
    },
    {
      id: "track-hells-riff",
      title: "Hell's Riff",
      description: "Железная клятва в звуке: тяжёлый индустриальный риф, гул металла и марш на руинах. Полная версия — локальный аудиофайл, без YouTube.",
      youtubeUrl: "",
      audioUrl: "assets/audio/hells-riff-zheleznaya-klyatva.mp3",
      cover: "assets/img/thumbs/khorne.jpg",
      tags: ["industrial metal", "метал"],
      published: true,
      sort: 0,
      createdAt: "2026-12-04T12:00:00.000Z"
    },
    {
      id: "track-machine-god",
      title: "Litany of the Machine God",
      description: "Тёмный эмбиент для долгой сборки. Гул сервоприводов, низкие хоры и редкие удары металла.",
      youtubeUrl: "https://www.youtube.com/watch?v=5qap5aO4i9A",
      audioUrl: "",
      cover: "assets/img/thumbs/cadian.jpg",
      tags: ["dark ambient", "ритуал"],
      published: true,
      sort: 1,
      createdAt: "2026-11-25T21:00:00.000Z"
    },
    {
      id: "track-warp-choir",
      title: "Warp Choir",
      description: "Хор, который слышит только варп. Медленное наслоение голосов и искажённый орган.",
      youtubeUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      audioUrl: "",
      cover: "assets/img/thumbs/khorne.jpg",
      tags: ["ritual", "хор"],
      published: true,
      sort: 2,
      createdAt: "2026-11-10T20:00:00.000Z"
    },
    {
      id: "track-ash-of-cadia",
      title: "Ash of Cadia",
      description: "Индустриальный марш на руинах мира. Металлические перкуссии и сирены на горизонте.",
      youtubeUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
      audioUrl: "",
      cover: "assets/img/thumbs/battle.jpg",
      tags: ["industrial", "марш"],
      published: true,
      sort: 3,
      createdAt: "2026-10-22T19:40:00.000Z"
    },
    {
      id: "track-hymn-cult",
      title: "Hymn of the Cult",
      description: "Гимн для финального слоя лака. Тяжёлые струнные, женский вокал без слов и долгий финал.",
      youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
      audioUrl: "",
      cover: "assets/img/thumbs/baal.jpg",
      tags: ["neoclassical", "гимн"],
      published: true,
      sort: 4,
      createdAt: "2026-10-01T18:10:00.000Z"
    }
  ],

  texts: [
    {
      id: "text-last-signal",
      title: "Последний сигнал Кадии",
      source: "Фанатский текст · Падение Кадии",
      tag: "Лор",
      body:
        "Вокс-канал умер первым. Потом умер свет. Кастор стоял на стене, когда небо над Кадией стало чёрным, и передавал в эфир имена. Не молитву, не приказ — имена. Тех, кто держал этот участок стены до него.\n\nОтвета не было. Только треск, вой помех и далёкий гул, похожий на прибой. Он продолжал говорить, потому что молчание было хуже. За спиной горел город, впереди шла тьма, и всё, что у него оставалось, — это список.\n\nКогда стена дрогнула, Кастор добавил в список своё имя. Потом закрыл глаза и нажал передачу. Вокс-канал умер последним.",
      published: true,
      createdAt: "2026-12-04T20:00:00.000Z"
    },
    {
      id: "text-terra-vow",
      title: "Клятва у врат Терры",
      source: "Фанатский текст · Осада Терры",
      tag: "Лор",
      body:
        "Врата были выше любого собора, который он видел. Сержант Велл стоял у их подножия, и его тень казалась меньше, чем трещина в камне.\n\nПриказа отступать не будет. Он знал это ещё до того, как комиссар открыл рот. Внизу шумела тьма, наверху горел золотой свет, и между ними оставалась только тонкая линия людей.\n\nВелл положил ладонь на камень и произнёс слова, которые не записывают в уставы: «Мы не удержим их. Мы удержим час». Потом поднял оружие. Врата открылись.",
      published: true,
      createdAt: "2026-12-03T20:00:00.000Z"
    },
    {
      id: "text-warp-voice",
      title: "Голос в варпе",
      source: "Фанатский текст · Варп",
      tag: "Лор",
      body:
        "Навигатор вошёл в транс, и звёзды исчезли. Осталась только красная линия курса, тонкая, как вена на запястье.\n\nВ варпе всегда кто-то есть. Шёпот, дыхание, чужие пальцы на границе мысли — к этому привыкают. Но сегодня кто-то назвал его по имени. Не имя, данное при рождении, а то, которое он не произносил даже во сне.\n\nОн не ответил. Он просто повернул корабль туда, где не было ни одного огня на картах, и приказал не будить его до выхода. Вокс-журнал сохранил одну строку: «Курс верен. Нас слышат».",
      published: true,
      createdAt: "2026-12-02T20:00:00.000Z"
    }
  ]
};
