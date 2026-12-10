/* =========================================================
   CULTMACHINE — Warhammer-flavoured generators
   ========================================================= */

window.CM = window.CM || {};

(() => {
  const root = document.getElementById("generatorApp");
  if (!root) return;

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const squad = {
    prefixes: [
      "Пепельные", "Железные", "Алые", "Проклятые", "Священные", "Чёрные", "Огненные",
      "Стальные", "Гнилостные", "Немые", "Безмолвные", "Бронзовые", "Лунные", "Грозовые",
      "Погребальные", "Осквернённые", "Золотые", "Сумрачные"
    ],
    cores: [
      "Гончие", "Жнецы", "Стражи", "Ворон", "Молот", "Сыновья", "Клинки", "Ангелы",
      "Палачи", "Скитальцы", "Пилигримы", "Охотники", "Вестники", "Магосы", "Легио"
    ],
    suffixes: [
      "Кадии", "Святого Пепла", "Терры", "Бездны", "Механикума", "Сегментума", "Омниссии",
      "Пылающего Неба", "Сломанного Клинка", "Серого Шрама", "Последнего Рубежа",
      "Варпа", "Ночного Предела", "Железной Клятвы"
    ]
  };

  const paint = {
    armor: [
      "тёмный бирюзовый с медной кромкой",
      "костяной белый с грязными проливками",
      "насыщенный красный с чёрными сколами",
      "болотный зелёный с ржавыми потёками",
      "чёрный с фиолетовым отблеском",
      "песочный жёлтый с пыльной везерингом",
      "холодный синий с ледяными высветлениями",
      "тёмная бронза с зелёной патиной"
    ],
    cloth: [
      "выгоревший бургунди",
      "грязный хаки",
      "пепельно-серый",
      "тёмно-фиолетовый",
      "охра с копотью",
      "чёрный с красной подкладкой"
    ],
    spot: [
      "ядовито-зелёный OSL из глаз/линз",
      "оранжевое свечение плазмы",
      "голубые руны и кабели",
      "кроваво-красные акценты и печати",
      "бледный бирюзовый как варп-свет",
      "тёплый жёлтый свет фонаря"
    ],
    base: [
      "марсианская пыль и битый металл",
      "грязный снег и тёмный камень",
      "городские руины с пеплом",
      "болото с токсичной лужей",
      "индустриальный пол с ржавчиной",
      "пустошь с сухой травой"
    ]
  };

  const cries = {
    starts: [
      "За Императора", "Во имя Омниссии", "Кровью и ржавчиной", "Ни шагу назад",
      "Пепел к пеплу", "Во славу Машинного Духа", "За павших братьев", "Сквозь варп и огонь"
    ],
    ends: [
      "и ни капли пощады!", "пусть дрожит тьма!", "пока горит последний факел!", "и ни одного еретика!",
      "долг будет исполнен!", "клинок не знает сомнений!", "мы — последняя стена!", "за победу или забвение!"
    ]
  };

  const missions = [
    "Сегодня ты заканчиваешь одну миниатюру до конца, даже если идеал недостижим.",
    "Собери одну модель, которую давно откладывал. Не красить — просто собрать.",
    "Сделай одну подставку: грунт, сухая кисть, один акцент. Этого достаточно.",
    "Почини старую кисть/инструмент или наведи порядок на рабочем месте 10 минут.",
    "Попробуй один новый приём: проливка, сухая кисть, скол или OSL на тестовой детали.",
    "Выбери одну цветовую схему и запиши рецепт. Будущему тебе будет легче.",
    "Сними/пересними одну миниатюру при нормальном свете. Один честный кадр.",
    "Докрась только лица/линзы/руны — мелкая деталь, которая оживляет модель.",
    "Покрась металлические края у одного отряда. Ржавчина подождёт, дисциплина — нет.",
    "Выдели 25 минут на хобби без телефона. Один таймер — одна победа.",
    "Собери «коробку позора»: выбери одну модель оттуда и дай ей шанс.",
    "Сделай тестовую базу перед основной партией. Маленький шаг спасает большой проект."
  ];

  function dayIndex() {
    const d = new Date();
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    return hash % missions.length;
  }

  function generateSquad() {
    return `${pick(squad.prefixes)} ${pick(squad.cores)} ${pick(squad.suffixes)}`;
  }

  function generatePaint() {
    return `Броня: ${pick(paint.armor)}. Ткань: ${pick(paint.cloth)}. Акцент: ${pick(paint.spot)}. База: ${pick(paint.base)}.`;
  }

  function generateCry() {
    return `${pick(cries.starts)} — ${pick(cries.ends)}`;
  }

  function generateMission(forceRandom = false) {
    if (forceRandom) return pick(missions);
    return missions[dayIndex()];
  }

  const generators = [
    { id: "squad", title: "Имя отряда", hint: "Для своей банды, kill team или просто для настроения.", run: generateSquad },
    { id: "paint", title: "Идея для покраса", hint: "Быстрый рецепт, когда не знаешь, чем красить.", run: generatePaint },
    { id: "cry", title: "Боевой клич", hint: "Короткая фраза перед следующей битвой с кистью.", run: generateCry },
    { id: "mission", title: "Миссия на сегодня", hint: "Маленькое хобби-задание на день.", run: () => generateMission(false), reroll: () => generateMission(true), daily: true }
  ];

  root.innerHTML = `
    <div class="generators">
      ${generators
        .map(
          (g) => `
        <article class="generator-card" data-generator="${g.id}">
          <div class="generator-card__head">
            <span class="eyebrow">Генератор</span>
            <h3 class="generator-card__title">${g.title}</h3>
            <p class="generator-card__hint">${g.hint}</p>
          </div>
          <div class="generator-card__out" id="gen-out-${g.id}" aria-live="polite"></div>
          <div class="generator-card__actions">
            <button class="btn btn--ghost btn--small" type="button" data-gen-run="${g.id}">${g.daily ? "Показать миссию" : "Сгенерировать"}</button>
            ${g.daily ? `<button class="btn btn--ghost btn--small" type="button" data-gen-reroll="${g.id}">Другая</button>` : ""}
            <button class="btn btn--ghost btn--small generator-copy" type="button" data-gen-copy="${g.id}">Копировать</button>
          </div>
        </article>`
        )
        .join("")}
    </div>
  `;

  const outputs = new Map();

  function setOutput(id, value) {
    outputs.set(id, value);
    const el = root.querySelector(`#gen-out-${id}`);
    if (el) {
      el.textContent = value;
      el.classList.add("is-filled");
    }
  }

  generators.forEach((g) => {
    // initial values so the section isn't empty
    setOutput(g.id, g.run());
  });

  root.addEventListener("click", async (e) => {
    const runBtn = e.target.closest("[data-gen-run]");
    const rerollBtn = e.target.closest("[data-gen-reroll]");
    const copyBtn = e.target.closest("[data-gen-copy]");

    if (runBtn) {
      const id = runBtn.getAttribute("data-gen-run");
      const g = generators.find((x) => x.id === id);
      if (g) setOutput(id, g.run());
      return;
    }

    if (rerollBtn) {
      const id = rerollBtn.getAttribute("data-gen-reroll");
      const g = generators.find((x) => x.id === id);
      if (g) setOutput(id, (g.reroll || g.run)());
      return;
    }

    if (copyBtn) {
      const id = copyBtn.getAttribute("data-gen-copy");
      const value = outputs.get(id) || "";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        if (CM.ui && CM.ui.showToast) CM.ui.showToast("Скопировано");
        else {
          copyBtn.textContent = "Скопировано";
          setTimeout(() => { copyBtn.textContent = "Копировать"; }, 1200);
        }
      } catch {
        // fallback
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch {}
        ta.remove();
        if (CM.ui && CM.ui.showToast) CM.ui.showToast("Скопировано");
      }
    }
  });
})();
