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
      id: "video-short-0b_li3ZB1dI",
      topicId: "topic-paint",
      title: "Короткий шорт: миниатюра в работе",
      slug: "short-miniatyura-v-rabote-0b",
      youtubeUrl: "https://youtube.com/shorts/0b_li3ZB1dI",
      description:
        "Короткий ролик о процессе покраса: несколько штрихов, которые заметно оживляют миниатюру.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Покрас", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T11:00:00.000Z"
    },
    {
      id: "video-short-EvoAouDrHts",
      topicId: "topic-paint",
      title: "Короткий шорт: момент покраса",
      slug: "short-moment-pokrasa-evoa",
      youtubeUrl: "https://youtube.com/shorts/EvoAouDrHts",
      description:
        "Короткий шорт о процессе покраса миниатюры: быстрый взгляд на рабочий момент и детали.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Покрас", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-23T10:00:00.000Z"
    },
    {
      id: "video-short-FwGfhJLxoEw",
      topicId: "topic-paint",
      title: "Короткий шорт: миниатюра крупным планом",
      slug: "short-miniatyura-krupnym-planom-fw",
      youtubeUrl: "https://youtube.com/shorts/FwGfhJLxoEw",
      description:
        "Короткий ролик с крупным планом миниатюры и акцентом на фактуру, цвет и настроение.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Покрас", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-23T10:05:00.000Z"
    },
    {
      id: "video-short-zBB0rd5QD0M",
      topicId: "topic-paint",
      title: "Короткий шорт: финальные акценты",
      slug: "short-finalnye-akcenty-zbb0",
      youtubeUrl: "https://youtube.com/shorts/zBB0rd5QD0M",
      description:
        "Небольшой шорт с фокусом на финальных акцентах и деталях, завершающих образ миниатюры.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Детали", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T11:10:00.000Z"
    },
    {
      id: "video-short-iwarBkhAC2k",
      topicId: "topic-paint",
      title: "Покрас миниатюры — шорт",
      slug: "short-pokras-miniatyury-iwar",
      youtubeUrl: "https://youtube.com/shorts/iwarBkhAC2k",
      description:
        "Короткий ролик о покрасе миниатюры: ключевые этапы, цвета и финальный вид модели в кадре.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Покрас", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T10:00:00.000Z"
    },
    {
      id: "video-short-7ABpKy-giZg",
      topicId: "topic-paint",
      title: "Миниатюра крупным планом",
      slug: "short-miniatyura-krupnym-planom",
      youtubeUrl: "https://youtube.com/shorts/7ABpKy-giZg",
      description:
        "Короткое видео с акцентом на деталях миниатюры — фактура, оттенки и аккуратная работа кистью.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Миниатюра", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T10:10:00.000Z"
    },
    {
      id: "video-short-YIVAOt-IkBw",
      topicId: "topic-paint",
      title: "Warhammer: рабочий процесс",
      slug: "short-warhammer-rabochiy-process",
      youtubeUrl: "https://youtube.com/shorts/YIVAOt-IkBw",
      description:
        "Небольшой шорт о процессе работы над миниатюрой: от базовых слоёв до выразительных акцентов.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Процесс", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T10:20:00.000Z"
    },
    {
      id: "video-short-cBedJ6ET0YM",
      topicId: "topic-paint",
      title: "Детали и оттенки",
      slug: "short-detali-i-ottenki",
      youtubeUrl: "https://youtube.com/shorts/cBedJ6ET0YM",
      description:
        "Короткий ролик, где в центре внимания детали покраса, переходы цвета и общее настроение миниатюры.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Покрас", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T10:30:00.000Z"
    },
    {
      id: "video-short-1FUpUlB8dAE",
      topicId: "topic-paint",
      title: "Миниатюра в цвете",
      slug: "short-miniatyura-v-cvete",
      youtubeUrl: "https://youtube.com/shorts/1FUpUlB8dAE",
      description:
        "Шорт с готовой миниатюрой: сочный цвет, контраст и финальные штрихи, которые собирают образ.",
      cover: "",
      gallery: [],
      tags: ["Warhammer", "Миниатюра", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-05T10:40:00.000Z"
    },
    {
      id: "video-other",
      topicId: "topic-other",
      title: "Модель вне Warhammer: с чего начать",
      slug: "model-vne-warhammer",
      youtubeUrl: "https://www.youtube.com/watch?v=emnesbIWRfA&t=53s",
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
      youtubeUrl: "https://www.youtube.com/watch?v=vCBLkdrSeuI&t=846s",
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
      youtubeUrl: "https://www.youtube.com/watch?v=f3fMPjvgEUo",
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
      cover: "",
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
      cover: "",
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
      cover: "",
      gallery: [],
      tags: ["Orks", "Grot Bomm", "Shorts"],
      featured: false,
      published: true,
      createdAt: "2026-12-04T20:00:00.000Z"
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
      id: "track-krov-za-imperatora",
      title: "Krov za Imperatora",
      description: "Боевой гимн во имя Императора: суровый ритм, пафос и несгибаемая воля человечества.",
      youtubeUrl: "",
      audioUrl: "assets/audio/krov-za-imperatora.mp3",
      cover: "assets/img/covers/krov-za-imperatora.jpg",
      tags: ["Imperium", "Марш"],
      published: true,
      sort: 10,
      createdAt: "2026-12-05T12:00:00.000Z"
    },
    {
      id: "track-orks-waaagh-dawn-of-war-3",
      title: "Orks — WAAAGH! (Dawn of War 3)",
      description: "Громкий и зубодробительный трек во славу орков: хаос, напор и настоящий WAAAGH!.",
      youtubeUrl: "",
      audioUrl: "assets/audio/orks-waaagh-dawn-of-war-3.mp3",
      cover: "assets/img/covers/orks-waaagh-dawn-of-war-3.jpg",
      tags: ["Orks", "WAAAGH"],
      published: true,
      sort: 11,
      createdAt: "2026-12-05T12:01:00.000Z"
    },
    {
      id: "track-pasharebane-nurgl-vladyka-razlozheniya-test",
      title: "PashaRebane - Nurgl - Vladyka Razlozheniya Test",
      description: "Тяжёлый, тягучий трек в духе Нургла — атмосфера разложения, болотной мощи и неизбежного упадка.",
      youtubeUrl: "",
      audioUrl: "assets/audio/pasharebane-nurgl-vladyka-razlozheniya-test.mp3",
      cover: "assets/img/covers/pasharebane-nurgl-vladyka-razlozheniya-test.jpg",
      tags: ["Nurgle", "Chaos"],
      published: true,
      sort: 12,
      createdAt: "2026-12-05T12:02:00.000Z"
    },
    {
      id: "track-begi-gretchin",
      title: "Беги, Гретчин",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/begi-gretchin.mp3",
      cover: "assets/img/covers/begi-gretchin.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 13,
      createdAt: "2026-12-05T12:03:00.000Z"
    },
    {
      id: "track-boevoy-gimn-kapitana-tita",
      title: "Боевой гимн капитана Тита",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/boevoy-gimn-kapitana-tita.mp3",
      cover: "assets/img/covers/boevoy-gimn-kapitana-tita.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 14,
      createdAt: "2026-12-05T12:04:00.000Z"
    },
    {
      id: "track-bolter-zharkiy",
      title: "Болтер Жаркий",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/bolter-zharkiy.mp3",
      cover: "assets/img/covers/bolter-zharkiy.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 15,
      createdAt: "2026-12-05T12:05:00.000Z"
    },
    {
      id: "track-varboss-idet",
      title: "Варбосс идёт",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/varboss-idet.mp3",
      cover: "assets/img/covers/varboss-idet.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 16,
      createdAt: "2026-12-05T12:06:00.000Z"
    },
    {
      id: "track-gornilo-stali",
      title: "Горнило Стали",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/gornilo-stali.mp3",
      cover: "assets/img/covers/gornilo-stali.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 17,
      createdAt: "2026-12-05T12:07:00.000Z"
    },
    {
      id: "track-grimdark-shturm",
      title: "Гримдарк штурм",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/grimdark-shturm.mp3",
      cover: "assets/img/covers/grimdark-shturm.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 18,
      createdAt: "2026-12-05T12:08:00.000Z"
    },
    {
      id: "track-klyatva-ultramarinov",
      title: "Клятва Ультрамаринов",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/klyatva-ultramarinov.mp3",
      cover: "assets/img/covers/klyatva-ultramarinov.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 19,
      createdAt: "2026-12-05T12:09:00.000Z"
    },
    {
      id: "track-kovanyy-shepot",
      title: "Кованый Шепот",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/kovanyy-shepot.mp3",
      cover: "assets/img/covers/kovanyy-shepot.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 20,
      createdAt: "2026-12-05T12:10:00.000Z"
    },
    {
      id: "track-militant-apostol-matios-zhiliman",
      title: "Милитант апостол Матиос-Жилиман",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/militant-apostol-matios-zhiliman.mp3",
      cover: "assets/img/covers/militant-apostol-matios-zhiliman.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 21,
      createdAt: "2026-12-05T12:11:00.000Z"
    },
    {
      id: "track-purpurnyy-varp",
      title: "Пурпурный Варп",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/purpurnyy-varp.mp3",
      cover: "assets/img/covers/purpurnyy-varp.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 22,
      createdAt: "2026-12-05T12:12:00.000Z"
    },
    {
      id: "track-siniy-dym",
      title: "Синий дым",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/siniy-dym.mp3",
      cover: "assets/img/covers/siniy-dym.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 23,
      createdAt: "2026-12-05T12:13:00.000Z"
    },
    {
      id: "track-tehnomant",
      title: "Техномант",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/tehnomant.mp3",
      cover: "assets/img/covers/tehnomant.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 24,
      createdAt: "2026-12-05T12:14:00.000Z"
    },
    {
      id: "track-tifus-i-poleteli-muhi",
      title: "Тифус и полетели мухи",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/tifus-i-poleteli-muhi.mp3",
      cover: "assets/img/covers/tifus-i-poleteli-muhi.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 25,
      createdAt: "2026-12-05T12:15:00.000Z"
    },
    {
      id: "track-tot-kogo-mnogo",
      title: "Тот, Кого Много",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/tot-kogo-mnogo.mp3",
      cover: "assets/img/covers/tot-kogo-mnogo.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 26,
      createdAt: "2026-12-05T12:16:00.000Z"
    },
    {
      id: "track-sharoukin-nemaya-mera",
      title: "Шароукин -Немая мера",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/sharoukin-nemaya-mera.mp3",
      cover: "assets/img/covers/sharoukin-nemaya-mera.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 27,
      createdAt: "2026-12-05T12:17:00.000Z"
    },
    {
      id: "track-eksodus",
      title: "Эксодус",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/eksodus.mp3",
      cover: "assets/img/covers/eksodus.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 28,
      createdAt: "2026-12-05T12:18:00.000Z"
    },
    {
      id: "track-ya-liniya",
      title: "Я — Линия",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/ya-liniya.mp3",
      cover: "assets/img/covers/ya-liniya.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 29,
      createdAt: "2026-12-05T12:19:00.000Z"
    },
    {
      id: "track-yarrik",
      title: "Яррик",
      description: "Атмосферный трек из архива Cultmachine: мрачное настроение, тяжёлый ритм и дух далёкого будущего.",
      youtubeUrl: "",
      audioUrl: "assets/audio/yarrik.mp3",
      cover: "assets/img/covers/yarrik.jpg",
      tags: ["Warhammer", "Archive"],
      published: true,
      sort: 30,
      createdAt: "2026-12-05T12:20:00.000Z"
    },
    {
      id: "track-tank-leman-rus-tragicheskiy-ekipazh",
      title: "танк леман рус трагический экипаж",
      description: "Тяжёлый индустриальный трек с механическим напором — как гул танковой колонны Империума.",
      youtubeUrl: "",
      audioUrl: "assets/audio/tank-leman-rus-tragicheskiy-ekipazh.mp3",
      cover: "assets/img/covers/tank-leman-rus-tragicheskiy-ekipazh.jpg",
      tags: ["Imperium", "Танки"],
      published: true,
      sort: 31,
      createdAt: "2026-12-05T12:21:00.000Z"
    },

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
  ],

  texts: [
    {
      id: "text-last-signal",
      image: "images/5.jpg",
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
      image: "assets/img/bg/battle.jpg",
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
      image: "assets/img/bg/fantasy.jpg",
      title: "Голос в варпе",
      source: "Фанатский текст · Варп",
      tag: "Лор",
      body:
        "Навигатор вошёл в транс, и звёзды исчезли. Осталась только красная линия курса, тонкая, как вена на запястье.\n\nВ варпе всегда кто-то есть. Шёпот, дыхание, чужие пальцы на границе мысли — к этому привыкают. Но сегодня кто-то назвал его по имени. Не имя, данное при рождении, а то, которое он не произносил даже во сне.\n\nОн не ответил. Он просто повернул корабль туда, где не было ни одного огня на картах, и приказал не будить его до выхода. Вокс-журнал сохранил одну строку: «Курс верен. Нас слышат».",
      published: true,
      createdAt: "2026-12-02T20:00:00.000Z"
    },
    {
      id: "text-mortarion-barbarus",
      title: "Туман над Барбарусом",
      source: "Фанатский лор — встреча Мортариона и Императора",
      tag: "Примархи",
      image: "images/1.jpg",
      body:
        "На вершине горы яд не был оружием — он был воздухом. Мортарион шёл сквозь него, как ходят только те, кто родился в чужой смерти. За его спиной гасли факелы людских деревень, внизу умирали чудовища, и каждое убийство казалось ему личным доказательством: свободу можно вырвать только руками.\n\nИмператор ждал у последней стены ядовитого тумана. Он не поднял оружия, не дал приказа, не назвал цену. Он просто сказал, что наверху, в крепости над облаками, есть враг, которого сын человеческих деревень ещё не смог убить.\n\nМортарион взошёл один. Он вернулся живым — но не победителем. Когда Император убил владыку горы там, где примарх не смог, в тишине стало слышно главное: спасение пришло не в ту дверь и не теми руками. С того дня благодарность и ненависть росли в нём рядом, как две трещины в одном клинке.",
      published: true,
      createdAt: "2026-12-05T10:00:00.000Z"
    },
    {
      id: "text-sanguinius-gate",
      title: "У Врат Вечности",
      source: "Фанатский лор — осада Терры",
      tag: "Империум",
      image: "images/2.jpg",
      body:
        "Стены дворца дрожали не от артиллерии — от усталости мира. Небо над Террой было цвета старой крови, и даже ангелы казались в этом свете смертными. Сангвиний стоял у Врат Вечности, зная, что его видят тысячи, и никто не должен увидеть в нём сомнения.\n\nОн не обещал победы. Он обещал время. Время для отца, для Империума, для последнего выбора, который ещё можно было назвать человеческим. Война вокруг него была слишком огромной, чтобы её понять, и слишком личной, чтобы отступить.\n\nКогда крылья Ангела поднялись над стеной, это был не жест надежды. Это был отказ исчезнуть тихо. Иногда долг выглядит не как спасение мира, а как шаг вперёд туда, откуда не возвращаются.",
      published: true,
      createdAt: "2026-12-05T11:00:00.000Z"
    },
    {
      id: "text-orders-truth",
      title: "Два долга, одна ересь",
      source: "Фанатский лор — противоречивые взгляды орденов",
      tag: "Ордены",
      image: "images/3.jpg",
      body:
        "Тёмные Ангелы учили: тайна — это щит. Пока грех предков не искуплен, правда может убить Легион быстрее любого клинка. Они молчали не потому, что им нечего было сказать, а потому, что каждое слово могло стать приговором.\n\nКосмические Волки видели в этом трусость. Для них ложь пахла так же, как варп — сладко, удобно и смертельно. Если воин не может назвать вину по имени, значит он уже служит не Императору, а собственному страху.\n\nОба ордена готовы были умереть за Империум. Но один верил, что Империум спасает молчание. Другой — что его спасает только честная ярость. И где-то между этими клятвами рождались войны, которых не было ни в одном отчёте.",
      published: true,
      createdAt: "2026-12-05T12:00:00.000Z"
    },
    {
      id: "text-flesh-and-fire",
      title: "Плоть и пламя",
      source: "Фанатский лор — противоречивые взгляды орденов",
      tag: "Ордены",
      image: "images/4.jpg",
      body:
        "Железные Руки хоронили слабость под сталью. Для них плоть была предательством: она дрожит, болит, боится, любит и потому ломается. Машина — честна. Машина не просит пощады и не забывает урок.\n\nСаламандры смотрели на то же поле боя и видели другое. Они берегли людей не как ресурс и не как помеху, а как смысл самой войны. Броня нужна, чтобы стоять между огнём и теми, кто не может держать болтер. Если забыть ради кого ты сражаешься, победа превращается в пустой металл.\n\nТак два ордена могли идти рядом по одной пепельной дороге. Один клялся, что человечество нужно превзойти. Другой — что его нужно защитить, даже если это больно. И оба были уверены, что именно их вера делает их сынами Императора.",
      published: true,
      createdAt: "2026-12-05T13:00:00.000Z"
    }
  ]
};
