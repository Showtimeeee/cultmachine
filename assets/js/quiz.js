/* =========================================================
   CULTMACHINE — quiz: "Кто для тебя Император?"
   Just for fun. No backend, result is local.
   ========================================================= */

window.CM = window.CM || {};

(() => {
  const STORAGE_KEY = "cm_quiz_emperor_v1";

  const TYPES = {
    faith: {
      title: "Бог-Император",
      subtitle: "Вера превыше сомнений",
      text:
        "Для тебя Император — не просто человек и не символ. Это божественная воля, которая держит человечество на краю бездны. Ты принимаешь культ таким, какой он есть: суровым, громоздким, но необходимым. Там, где другие видят противоречия, ты видишь испытание веры.",
      note: "«Император защищает» — для тебя это не лозунг, а факт."
    },
    duty: {
      title: "Страж Империума",
      subtitle: "Долг, порядок и жертва",
      text:
        "Ты смотришь на Императора как на величайшего защитника человечества — возможно, не бога в буквальном смысле, но фигуру, ради которой стоит держать строй. Для тебя важнее не догма, а долг: служить, защищать и не дать Империуму рухнуть.",
      note: "Империум держится не на чудесах, а на тех, кто стоит до конца."
    },
    doubt: {
      title: "Скептик у Золотого Трона",
      subtitle: "Правда тяжелее веры",
      text:
        "Ты видишь противоречия Империума слишком ясно: Золотой Трон, миллиарды жертв, культ, который Император сам когда-то отвергал. Для тебя он — трагическая фигура: великий замысел, обернувшийся кошмаром. Ты не предаёшь человечество — ты просто не закрываешь глаза.",
      note: "Сомнение — не ересь. Иногда это единственная честная реакция."
    },
    rebel: {
      title: "Вольнодумец",
      subtitle: "Вопросы, на которые Империум не любит отвечать",
      text:
        "Ты смотришь на Императора без благоговения и видишь тирана, ошибки и цену, которую платят другие. Может, ты не служишь Хаосу — но точно не готов молиться на Золотой Трон. В галактике, где за мысль могут сжечь, такой взгляд сам по себе — бунт.",
      note: "Осторожно: Инквизиция такие ответы не одобряет. Но тест ведь просто для развлечения."
    }
  };

  const QUESTIONS = [
    {
      q: "Когда ты слышишь «Император защищает», что ты чувствуешь?",
      options: [
        { text: "Спокойствие. Это правда, в которую я верю.", type: "faith" },
        { text: "Уважение. Это слова долга и дисциплины.", type: "duty" },
        { text: "Горечь. Хотелось бы верить, но цена слишком велика.", type: "doubt" },
        { text: "Раздражение. Удобная фраза, чтобы держать всех в страхе.", type: "rebel" }
      ]
    },
    {
      q: "Золотой Трон для тебя — это...",
      options: [
        { text: "Святыня, на которой держится судьба человечества.", type: "faith" },
        { text: "Тяжёлый механизм войны, который нельзя остановить.", type: "duty" },
        { text: "Трагедия: великий человек стал пленником своего же творения.", type: "doubt" },
        { text: "Символ того, как Империум застрял в собственном тупике.", type: "rebel" }
      ]
    },
    {
      q: "Если бы ты оказался перед Императором, что бы ты сделал?",
      options: [
        { text: "Пал на колени. Это честь выше любой другой.", type: "faith" },
        { text: "Отдал рапорт и ждал приказа.", type: "duty" },
        { text: "Спросил: стоило ли всё этого?", type: "doubt" },
        { text: "Спросил, почему он допустил всё это.", type: "rebel" }
      ]
    },
    {
      q: "Имперский Культ — это...",
      options: [
        { text: "Святая вера, которая объединяет миллиарды.", type: "faith" },
        { text: "Полезный порядок. Без него Империум развалится.", type: "duty" },
        { text: "Ирония судьбы: Император сам боролся с религией.", type: "doubt" },
        { text: "Инструмент контроля над людьми.", type: "rebel" }
      ]
    },
    {
      q: "Ересь Хоруса ты воспринимаешь как...",
      options: [
        { text: "Предательство против божественного замысла.", type: "faith" },
        { text: "Катастрофу, которая чуть не уничтожила человечество.", type: "duty" },
        { text: "Последствие ошибок самого Императора.", type: "doubt" },
        { text: "Доказательство, что Империум был гнил изнутри.", type: "rebel" }
      ]
    },
    {
      q: "Что важнее для выживания человечества?",
      options: [
        { text: "Вера в Императора. Без неё нет надежды.", type: "faith" },
        { text: "Дисциплина, оружие и готовность жертвовать собой.", type: "duty" },
        { text: "Честный взгляд на ошибки и готовность меняться.", type: "doubt" },
        { text: "Свобода от слепой веры и жестокой системы.", type: "rebel" }
      ]
    },
    {
      q: "Империум приносит в жертву миллиарды жизней. Это...",
      options: [
        { text: "Горькая, но святая необходимость на войне за выживание.", type: "faith" },
        { text: "Цена войны. Жестокая, но другой реальности нет.", type: "duty" },
        { text: "Трагедия, которую нельзя оправдать одними лозунгами.", type: "doubt" },
        { text: "Преступление, замаскированное под величие.", type: "rebel" }
      ]
    },
    {
      q: "Примархи — это...",
      options: [
        { text: "Сыновья Императора, почти святые фигуры.", type: "faith" },
        { text: "Великие военачальники, инструменты победы.", type: "duty" },
        { text: "Дети, которыми Император пожертвовал ради плана.", type: "doubt" },
        { text: "Оружие массового поражения с личными травмами.", type: "rebel" }
      ]
    },
    {
      q: "Если бы Император мог говорить прямо сейчас, ты бы хотел услышать...",
      options: [
        { text: "Благословение и указание пути.", type: "faith" },
        { text: "Чёткий приказ: что делать дальше.", type: "duty" },
        { text: "Правду — хоть какую-то.", type: "doubt" },
        { text: "Признание своих ошибок.", type: "rebel" }
      ]
    },
    {
      q: "Кем Император остаётся для тебя в итоге?",
      options: [
        { text: "Богом и светом человечества.", type: "faith" },
        { text: "Великим защитником, которому мы обязаны выстоять.", type: "duty" },
        { text: "Трагической фигурой, слишком большой для простых ответов.", type: "doubt" },
        { text: "Тираном или ошибкой, которую нельзя больше игнорировать.", type: "rebel" }
      ]
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function esc(value) {
    return (CM.util && CM.util.escapeHtml)
      ? CM.util.escapeHtml(value)
      : String(value ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
  }

  function computeResult(answers) {
    const scores = { faith: 0, duty: 0, doubt: 0, rebel: 0 };
    answers.forEach((a) => {
      if (a && scores[a] !== undefined) scores[a] += 1;
    });
    let best = "faith";
    Object.keys(scores).forEach((k) => {
      if (scores[k] > scores[best]) best = k;
    });
    return { type: best, scores };
  }

  function percent(score, total) {
    if (!total) return 0;
    return Math.round((score / total) * 100);
  }

  function render() {
    const root = document.getElementById("emperorQuiz");
    if (!root) return;

    const saved = loadState();
    let step = 0;
    let answers = Array(QUESTIONS.length).fill(null);
    let finished = false;

    if (saved && Array.isArray(saved.answers) && saved.answers.length === QUESTIONS.length) {
      answers = saved.answers;
      const done = answers.every(Boolean);
      if (done) finished = true;
      else step = answers.findIndex((a) => !a);
    }

    function draw() {
      if (finished) {
        const result = computeResult(answers);
        const info = TYPES[result.type];
        const total = QUESTIONS.length;
        root.innerHTML = `
          <div class="quiz-card quiz-card--result">
            <p class="quiz__eyebrow">Твой результат</p>
            <h3 class="quiz__result-title">${esc(info.title)}</h3>
            <p class="quiz__result-sub">${esc(info.subtitle)}</p>
            <p class="quiz__result-text">${esc(info.text)}</p>
            <p class="quiz__result-note">${esc(info.note)}</p>

            <div class="quiz__bars" aria-label="Распределение ответов">
              ${Object.keys(TYPES).map((key) => {
                const value = percent(result.scores[key], total);
                return `
                  <div class="quiz-bar">
                    <div class="quiz-bar__head">
                      <span>${esc(TYPES[key].title)}</span>
                      <span>${value}%</span>
                    </div>
                    <div class="quiz-bar__track" aria-hidden="true">
                      <span class="quiz-bar__fill" style="width:${value}%"></span>
                    </div>
                  </div>`;
              }).join("")}
            </div>

            <div class="quiz__actions">
              <button class="btn btn--ghost btn--small" type="button" data-quiz-restart>Пройти ещё раз</button>
            </div>
            <p class="quiz__disclaimer">Просто фан-тест для развлечения. Никакой инквизиции (вроде бы).</p>
          </div>`;

        root.querySelector("[data-quiz-restart]").addEventListener("click", () => {
          clearState();
          step = 0;
          answers = Array(QUESTIONS.length).fill(null);
          finished = false;
          draw();
        });
        return;
      }

      const q = QUESTIONS[step];
      const progress = Math.round((step / QUESTIONS.length) * 100);
      root.innerHTML = `
        <div class="quiz-card">
          <div class="quiz__top">
            <p class="quiz__eyebrow">Вопрос ${step + 1} из ${QUESTIONS.length}</p>
            <span class="quiz__progress-num">${progress}%</span>
          </div>
          <div class="quiz__progress" aria-hidden="true">
            <span class="quiz__progress-fill" style="width:${progress}%"></span>
          </div>
          <h3 class="quiz__question">${esc(q.q)}</h3>
          <div class="quiz__options">
            ${q.options.map((opt, i) => `
              <button class="quiz-option" type="button" data-answer="${esc(opt.type)}" data-index="${i}">
                <span class="quiz-option__mark"></span>
                <span class="quiz-option__text">${esc(opt.text)}</span>
              </button>
            `).join("")}
          </div>
          <div class="quiz__actions quiz__actions--between">
            <button class="btn btn--ghost btn--small" type="button" data-quiz-back ${step === 0 ? "disabled" : ""}>Назад</button>
            <button class="btn btn--ghost btn--small" type="button" data-quiz-reset>Сбросить</button>
          </div>
        </div>`;

      root.querySelectorAll("[data-answer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const type = btn.getAttribute("data-answer");
          answers[step] = type;
          saveState({ answers });
          if (step < QUESTIONS.length - 1) {
            step += 1;
            draw();
          } else {
            finished = true;
            draw();
          }
        });
      });

      const back = root.querySelector("[data-quiz-back]");
      if (back) {
        back.addEventListener("click", () => {
          if (step > 0) {
            step -= 1;
            draw();
          }
        });
      }

      const reset = root.querySelector("[data-quiz-reset]");
      if (reset) {
        reset.addEventListener("click", () => {
          clearState();
          step = 0;
          answers = Array(QUESTIONS.length).fill(null);
          finished = false;
          draw();
        });
      }
    }

    draw();
  }

  document.addEventListener("DOMContentLoaded", render);
})();
