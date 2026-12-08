(() => {
  const DATA = window.APP_DATA;
  const Speech = window.SpeechHelper;
  const Tutor = window.AITutor;

  const STORAGE_KEY = "zerotofluent_progress_v1";

  const TAB_META = {
    dashboard: {
      title: "Bosh sahifa",
      subtitle: "Ingliz tilini 0 dan bosqichma-bosqich o'rganamiz"
    },
    course: {
      title: "Boshlang'ich kurs",
      subtitle: "Alifbo, tovushlar, sodda qoidalar, gap tuzish va testlar"
    },
    dialogs: {
      title: "Kundalik dialoglar",
      subtitle: "Hayotiy vaziyatlarda inglizcha so'zlashuvni mashq qiling"
    },
    vocabulary: {
      title: "Rasmli lug'at va Fleshkartalar",
      subtitle: "Vizual kartochkalar va tezkor testlar orqali so'z yodlang"
    },
    ai: {
      title: "Nova AI Ustoz",
      subtitle: "Sun'iy intellekt bilan suhbatlashing va xatolarni tekshiring"
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          xp: parsed.xp || 0,
          dailyXp: parsed.dailyXp || 0,
          streak: parsed.streak || 1,
          completedLessons: parsed.completedLessons || [],
          completedDialogs: parsed.completedDialogs || [],
          masteredWords: parsed.masteredWords || [],
          openaiKey: parsed.openaiKey || ""
        };
      }
    } catch (_) {
      // Ignore storage errors
    }
    return {
      xp: 0,
      dailyXp: 0,
      streak: 1,
      completedLessons: [],
      completedDialogs: [],
      masteredWords: [],
      openaiKey: ""
    };
  }

  const state = loadState();
  let activeLessonId = DATA.lessons[0].id;
  let activeDialogId = DATA.dialogs[0].id;
  let flashcardIndex = 0;
  let builderSelected = [];
  let lessonQuizSelections = {};
  let chatHistory = [];
  let isPlayingSequence = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function addXP(amount, reason) {
    state.xp += amount;
    state.dailyXp += amount;
    saveState();
    updateStatsUI();
    if (reason) showToast(`+${amount} XP — ${reason}`);
  }

  function updateStatsUI() {
    document.getElementById("xpValue").textContent = `${state.xp} XP`;
    document.getElementById("streakValue").textContent = `${state.streak} kun`;
    document.getElementById("masteredWordsValue").textContent = `${state.masteredWords.length} so'z`;

    const dailyGoal = 50;
    const dailyPct = Math.min(100, Math.round((state.dailyXp / dailyGoal) * 100));
    document.getElementById("dailyXpText").textContent = `${state.dailyXp} / ${dailyGoal} XP`;
    document.getElementById("dailyPercentText").textContent = `${dailyPct}%`;
    document.getElementById("dailyProgressFill").style.width = `${dailyPct}%`;

    const totalItems = DATA.lessons.length + DATA.dialogs.length;
    const doneItems = state.completedLessons.length + state.completedDialogs.length;
    const overallPct = Math.round((doneItems / totalItems) * 100);

    document.getElementById("courseCompletionBig").textContent = `${overallPct}%`;
    document.getElementById("courseProgressFill").style.width = `${overallPct}%`;
    document.getElementById("lessonsDoneStat").textContent = `${state.completedLessons.length} / ${DATA.lessons.length} dars`;
    document.getElementById("dialogsDoneStat").textContent = `${state.completedDialogs.length} / ${DATA.dialogs.length} dialog`;

    const levelTag =
      overallPct >= 75
        ? "Daraja: A1 Boshlang'ich+"
        : overallPct >= 30
        ? "Daraja: A0→A1 O'quvchi"
        : "Daraja: Boshlang'ich (A0)";
    document.getElementById("userLevelTag").textContent = levelTag;
  }

  // Navigation
  function switchTab(tabId) {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    const meta = TAB_META[tabId] || TAB_META.dashboard;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;
    document.getElementById("sidebar").classList.remove("open");
  }

  function initNavigation() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => switchTab(el.dataset.goto));
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    const slowBtn = document.getElementById("slowSpeechToggle");
    slowBtn.addEventListener("click", () => {
      const next = !Speech.isSlowMode();
      Speech.setSlowMode(next);
      slowBtn.classList.toggle("active", next);
      document.getElementById("speechRateLabel").textContent = next ? "Sekin" : "Oddiy";
      showToast(next ? "🐢 Sekin talaffuz yoqildi" : "🔊 Oddiy tezlik yoqildi");
    });
  }

  // 1. COURSE MODULE
  function renderAlphabetAndPhonics() {
    const alphaGrid = document.getElementById("alphabetGrid");
    alphaGrid.innerHTML = "";

    DATA.alphabet.forEach((item) => {
      const tile = document.createElement("button");
      tile.className = "alpha-tile";
      tile.innerHTML = `
        <div class="alpha-letter">${item.letter}</div>
        <div class="alpha-pron">${item.pron}</div>
        <div class="alpha-word">${item.emoji} ${item.word} (${item.uz})</div>
      `;
      tile.addEventListener("click", () => {
        const pureLetter = item.letter.split(" ")[0];
        Speech.speak(`${pureLetter}. ${item.word}`);
      });
      alphaGrid.appendChild(tile);
    });

    const phonicsGrid = document.getElementById("phonicsGrid");
    phonicsGrid.innerHTML = "";
    DATA.phonics.forEach((p) => {
      const card = document.createElement("div");
      card.className = "phonic-card";
      card.innerHTML = `
        <div class="phonic-head">
          <span class="phonic-combo">${p.combo}</span>
          <span class="phonic-sound">${p.sound}</span>
        </div>
        <div><strong>${p.example}</strong> — ${p.uz} 🔊</div>
        <p class="muted small" style="margin-top:6px;">${p.tip}</p>
      `;
      card.addEventListener("click", () => Speech.speak(p.example));
      phonicsGrid.appendChild(card);
    });

    document.getElementById("playAllAlphabetBtn").addEventListener("click", () => {
      if (isPlayingSequence) {
        isPlayingSequence = false;
        Speech.stop();
        return;
      }
      isPlayingSequence = true;
      let idx = 0;
      const tiles = alphaGrid.querySelectorAll(".alpha-tile");
      function playNext() {
        tiles.forEach((t) => t.classList.remove("playing"));
        if (!isPlayingSequence || idx >= DATA.alphabet.length) {
          isPlayingSequence = false;
          return;
        }
        const item = DATA.alphabet[idx];
        tiles[idx].classList.add("playing");
        idx += 1;
        Speech.speak(`${item.letter.split(" ")[0]}. ${item.word}`, playNext);
      }
      playNext();
    });
  }

  function renderLessonsSidebar() {
    const list = document.getElementById("lessonsList");
    list.innerHTML = "";
    DATA.lessons.forEach((lesson) => {
      const isDone = state.completedLessons.includes(lesson.id);
      const btn = document.createElement("button");
      btn.className = `lesson-nav-card ${lesson.id === activeLessonId ? "active" : ""}`;
      btn.innerHTML = `
        <div class="lesson-nav-top">
          <span>${lesson.level}</span>
          <span>${isDone ? "✅ Bajarildi" : "⏳ Jarayonda"}</span>
        </div>
        <div class="lesson-nav-title">${lesson.title}</div>
      `;
      btn.addEventListener("click", () => {
        activeLessonId = lesson.id;
        builderSelected = [];
        lessonQuizSelections = {};
        renderLessonsSidebar();
        renderLessonWorkspace();
      });
      list.appendChild(btn);
    });
  }

  function renderLessonWorkspace() {
    const lesson = DATA.lessons.find((l) => l.id === activeLessonId) || DATA.lessons[0];
    const ws = document.getElementById("lessonWorkspace");
    const isDone = state.completedLessons.includes(lesson.id);

    ws.innerHTML = `
      <div class="card-header-row">
        <div>
          <span class="nav-badge" style="margin-left:0;">${lesson.level}</span>
          <h3 style="margin-top:8px;">${lesson.title}</h3>
          <p class="muted">${lesson.summary}</p>
        </div>
        ${isDone ? `<span class="stat-pill" style="background:var(--success-soft);color:#166534;">✅ Tugallangan</span>` : ""}
      </div>

      <div class="lesson-section-box">
        <h4>📖 ${lesson.ruleTitle}</h4>
        <p>${lesson.ruleText}</p>
        <div class="lesson-examples-grid" id="lessonExamplesGrid"></div>
      </div>

      <div class="lesson-section-box">
        <h4>🧩 Gap tuzish konstruktori</h4>
        <p class="muted">${lesson.builder.promptUz}</p>
        <div class="builder-answer-zone" id="builderAnswerZone"></div>
        <div class="word-bank" id="wordBank"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="checkBuilderBtn">Tekshirish</button>
          <button class="btn btn-outline btn-sm" id="resetBuilderBtn">Tozalash</button>
        </div>
        <div id="builderFeedback"></div>
      </div>

      <div class="lesson-section-box">
        <h4>📝 Dars testi</h4>
        <div id="lessonQuizArea"></div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button class="btn btn-success" id="completeLessonBtn">
          ${isDone ? "Darsni qayta yakunlash (+10 XP)" : "Darsni yakunlash (+25 XP)"}
        </button>
      </div>
    `;

    // Render clickable audio examples
    const exGrid = ws.querySelector("#lessonExamplesGrid");
    lesson.examples.forEach((ex) => {
      const pill = document.createElement("div");
      pill.className = "example-pill";
      pill.innerHTML = `
        <div>
          <div style="font-weight:700;">${ex.en}</div>
          <div class="muted small">${ex.uz}</div>
        </div>
        <span>🔊</span>
      `;
      pill.addEventListener("click", () => Speech.speak(ex.en));
      exGrid.appendChild(pill);
    });

    // Sentence builder logic
    function renderBuilder() {
      const answerZone = ws.querySelector("#builderAnswerZone");
      const wordBank = ws.querySelector("#wordBank");
      answerZone.innerHTML = "";
      wordBank.innerHTML = "";

      if (builderSelected.length === 0) {
        answerZone.innerHTML = `<span class="muted small">Pastdagi so'zlarni ketma-ket bosing...</span>`;
      } else {
        builderSelected.forEach((wordObj, idx) => {
          const chip = document.createElement("button");
          chip.className = "word-chip selected";
          chip.textContent = wordObj.word;
          chip.addEventListener("click", () => {
            builderSelected.splice(idx, 1);
            renderBuilder();
          });
          answerZone.appendChild(chip);
        });
      }

      lesson.builder.words.forEach((word, bankIdx) => {
        const isUsed = builderSelected.some((item) => item.bankIdx === bankIdx);
        const chip = document.createElement("button");
        chip.className = `word-chip ${isUsed ? "used" : ""}`;
        chip.textContent = word;
        chip.addEventListener("click", () => {
          builderSelected.push({ word, bankIdx });
          renderBuilder();
        });
        wordBank.appendChild(chip);
      });
    }
    renderBuilder();

    ws.querySelector("#resetBuilderBtn").addEventListener("click", () => {
      builderSelected = [];
      ws.querySelector("#builderFeedback").innerHTML = "";
      renderBuilder();
    });

    ws.querySelector("#checkBuilderBtn").addEventListener("click", () => {
      const userSentence = builderSelected.map((x) => x.word).join(" ");
      const targetSentence = lesson.builder.answer.join(" ");
      const fb = ws.querySelector("#builderFeedback");
      if (userSentence === targetSentence) {
        fb.innerHTML = `<div class="feedback-banner success">✅ Barakalla! To'g'ri gap: "${targetSentence}"</div>`;
        Speech.speak(targetSentence);
        addXP(10, "Gap tuzish to'g'ri bajarildi");
      } else {
        fb.innerHTML = `<div class="feedback-banner error">❌ Biroz xato bo'ldi. Qaytadan urinib ko'ring!</div>`;
      }
    });

    // Quiz rendering
    const quizArea = ws.querySelector("#lessonQuizArea");
    lesson.quiz.forEach((q, qIdx) => {
      const qBlock = document.createElement("div");
      qBlock.style.marginBottom = "16px";
      qBlock.innerHTML = `<div style="font-weight:700;">${qIdx + 1}. ${q.question}</div>`;
      const opts = document.createElement("div");
      opts.className = "quiz-options";

      q.options.forEach((optText, oIdx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
          const allBtns = opts.querySelectorAll(".quiz-opt-btn");
          allBtns.forEach((b) => b.classList.remove("correct", "wrong"));
          if (oIdx === q.correct) {
            btn.classList.add("correct");
            if (!lessonQuizSelections[qIdx]) {
              lessonQuizSelections[qIdx] = true;
              addXP(10, "Test javobi to'g'ri");
            }
          } else {
            btn.classList.add("wrong");
          }
        });
        opts.appendChild(btn);
      });

      qBlock.appendChild(opts);
      quizArea.appendChild(qBlock);
    });

    ws.querySelector("#completeLessonBtn").addEventListener("click", () => {
      if (!state.completedLessons.includes(lesson.id)) {
        state.completedLessons.push(lesson.id);
        addXP(25, `${lesson.level} yakunlandi!`);
      } else {
        addXP(10, "Dars takrorlandi");
      }
      renderLessonsSidebar();
      renderLessonWorkspace();
    });
  }

  function initCourseModule() {
    document.querySelectorAll("[data-course-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.courseView;
        document.querySelectorAll("[data-course-view]").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".course-view").forEach((v) => v.classList.toggle("active", v.id === `course-view-${view}`));
      });
    });

    renderAlphabetAndPhonics();
    renderLessonsSidebar();
    renderLessonWorkspace();
  }

  // 2. DIALOGS MODULE
  function renderDialogsList() {
    const list = document.getElementById("dialogsList");
    list.innerHTML = "";
    DATA.dialogs.forEach((dlg) => {
      const done = state.completedDialogs.includes(dlg.id);
      const btn = document.createElement("button");
      btn.className = `dialog-nav-card ${dlg.id === activeDialogId ? "active" : ""}`;
      btn.innerHTML = `
        <div class="lesson-nav-top">
          <span>${done ? "✅ Mashq qilingan" : "💬 Dialog"}</span>
        </div>
        <div class="lesson-nav-title">${dlg.title}</div>
        <div class="muted small" style="margin-top:4px;">${dlg.situation}</div>
      `;
      btn.addEventListener("click", () => {
        isPlayingSequence = false;
        Speech.stop();
        activeDialogId = dlg.id;
        renderDialogsList();
        renderDialogStage();
      });
      list.appendChild(btn);
    });
  }

  function renderDialogStage() {
    const dlg = DATA.dialogs.find((d) => d.id === activeDialogId) || DATA.dialogs[0];
    const stage = document.getElementById("dialogStage");

    stage.innerHTML = `
      <div class="card-header-row">
        <div>
          <h3>${dlg.title}</h3>
          <p class="muted">${dlg.situation}</p>
        </div>
        <button class="btn btn-primary btn-sm" id="playFullDialogBtn">🔊 Butun dialogni tinglash</button>
      </div>

      <div class="dialog-lines" id="dialogLinesContainer"></div>

      <div class="lesson-section-box">
        <h4>🎭 Dialog mashqi</h4>
        <p style="font-weight:600;">${dlg.practice.prompt}</p>
        <div class="quiz-options" id="dialogPracticeOpts"></div>
        <div id="dialogPracticeFeedback"></div>
      </div>
    `;

    const linesContainer = stage.querySelector("#dialogLinesContainer");
    dlg.lines.forEach((line, idx) => {
      const bubble = document.createElement("div");
      bubble.className = `dialog-bubble ${line.speaker === "B" ? "speaker-b" : ""}`;
      bubble.dataset.idx = idx;
      bubble.innerHTML = `
        <div>
          <div class="speaker-tag">${line.name}</div>
          <div class="dialog-en">${line.en}</div>
          <div class="dialog-uz">${line.uz}</div>
        </div>
        <button class="btn btn-outline btn-sm" aria-label="Tinglash">🔊</button>
      `;
      bubble.querySelector("button").addEventListener("click", () => Speech.speak(line.en));
      linesContainer.appendChild(bubble);
    });

    stage.querySelector("#playFullDialogBtn").addEventListener("click", () => {
      if (isPlayingSequence) {
        isPlayingSequence = false;
        Speech.stop();
        return;
      }
      isPlayingSequence = true;
      let idx = 0;
      const bubbles = linesContainer.querySelectorAll(".dialog-bubble");
      function playLine() {
        bubbles.forEach((b) => b.classList.remove("active-line"));
        if (!isPlayingSequence || idx >= dlg.lines.length) {
          isPlayingSequence = false;
          return;
        }
        bubbles[idx].classList.add("active-line");
        const text = dlg.lines[idx].en;
        idx += 1;
        Speech.speak(text, playLine);
      }
      playLine();
    });

    const optsBox = stage.querySelector("#dialogPracticeOpts");
    dlg.practice.options.forEach((opt, oIdx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        optsBox.querySelectorAll(".quiz-opt-btn").forEach((b) => b.classList.remove("correct", "wrong"));
        const fb = stage.querySelector("#dialogPracticeFeedback");
        if (oIdx === dlg.practice.correct) {
          btn.classList.add("correct");
          Speech.speak(opt);
          fb.innerHTML = `<div class="feedback-banner success">✅ To'g'ri javob!</div>`;
          if (!state.completedDialogs.includes(dlg.id)) {
            state.completedDialogs.push(dlg.id);
            addXP(15, "Dialog mashqi bajarildi");
            renderDialogsList();
          }
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-banner error">❌ Qaytadan o'ylab ko'ring!</div>`;
        }
      });
      optsBox.appendChild(btn);
    });
  }

  function initDialogsModule() {
    renderDialogsList();
    renderDialogStage();
  }

  // 3. VOCABULARY & FLASHCARDS MODULE
  function getFilteredVocabulary() {
    const cat = document.getElementById("vocabCategorySelect").value;
    const query = document.getElementById("vocabSearchInput").value.trim().toLowerCase();
    return DATA.vocabulary.filter((item) => {
      const matchCat = cat === "ALL" || item.cat === cat;
      const matchQuery =
        !query ||
        item.en.toLowerCase().includes(query) ||
        item.uz.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  }

  function toggleMasteredWord(wordId) {
    const exists = state.masteredWords.includes(wordId);
    if (exists) {
      state.masteredWords = state.masteredWords.filter((id) => id !== wordId);
      saveState();
      updateStatsUI();
    } else {
      state.masteredWords.push(wordId);
      addXP(5, "Yangi so'z yodlandi");
    }
    renderVocabGrid();
    renderFlashcard();
  }

  function renderVocabGrid() {
    const grid = document.getElementById("vocabGrid");
    const items = getFilteredVocabulary();
    grid.innerHTML = "";

    if (items.length === 0) {
      grid.innerHTML = `<div class="card">Hech qanday so'z topilmadi.</div>`;
      return;
    }

    items.forEach((word) => {
      const mastered = state.masteredWords.includes(word.id);
      const card = document.createElement("div");
      card.className = `vocab-card ${mastered ? "mastered" : ""}`;
      card.innerHTML = `
        <div class="vocab-word-row">
          <div class="vocab-emoji">${word.emoji}</div>
          <button class="btn btn-outline btn-sm speak-btn" title="Tinglash">🔊</button>
        </div>
        <div>
          <div class="vocab-en">${word.en}</div>
          <div class="vocab-pron">${word.pron}</div>
          <div class="vocab-uz">${word.uz}</div>
        </div>
        <div class="vocab-example">"${word.example}"</div>
        <button class="btn btn-sm ${mastered ? "btn-success" : "btn-outline"} master-btn">
          ${mastered ? "✓ Yodlandi" : "Yodladim deb belgilash"}
        </button>
      `;
      card.querySelector(".speak-btn").addEventListener("click", () => Speech.speak(word.en));
      card.querySelector(".master-btn").addEventListener("click", () => toggleMasteredWord(word.id));
      grid.appendChild(card);
    });
  }

  function renderFlashcard() {
    const items = getFilteredVocabulary();
    const stage = document.getElementById("flashcardStage");
    if (items.length === 0) {
      stage.innerHTML = `<div class="card">Bu bo'limda kartochka topilmadi.</div>`;
      return;
    }

    if (flashcardIndex >= items.length) flashcardIndex = 0;
    if (flashcardIndex < 0) flashcardIndex = items.length - 1;
    const word = items[flashcardIndex];
    const mastered = state.masteredWords.includes(word.id);

    stage.innerHTML = `
      <div class="muted small">Karta ${flashcardIndex + 1} / ${items.length} (Aylantirish uchun ustiga bosing)</div>
      <div class="flashcard-perspective">
        <div class="flashcard" id="activeFlashcard">
          <div class="flashcard-face">
            <div style="font-size:4rem;">${word.emoji}</div>
            <div style="font-size:1.8rem;font-weight:800;">${word.en}</div>
            <div class="vocab-pron">${word.pron}</div>
            <div class="muted small">Tarjimasini ko'rish uchun bosing</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div style="font-size:1.6rem;font-weight:800;color:var(--primary);">${word.uz}</div>
            <div style="font-weight:600;">"${word.example}"</div>
            <div class="muted small">${word.cat}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-actions">
        <button class="btn btn-outline" id="fcPrevBtn">← Oldingi</button>
        <button class="btn btn-primary" id="fcSpeakBtn">🔊 Tinglash</button>
        <button class="btn ${mastered ? "btn-success" : "btn-outline"}" id="fcMasterBtn">
          ${mastered ? "✓ Yodlandi" : "Yodladim (+5 XP)"}
        </button>
        <button class="btn btn-outline" id="fcNextBtn">Keyingi →</button>
      </div>
    `;

    stage.querySelector("#activeFlashcard").addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("flipped");
    });
    stage.querySelector("#fcSpeakBtn").addEventListener("click", () => Speech.speak(word.en));
    stage.querySelector("#fcPrevBtn").addEventListener("click", () => {
      flashcardIndex -= 1;
      renderFlashcard();
    });
    stage.querySelector("#fcNextBtn").addEventListener("click", () => {
      flashcardIndex += 1;
      renderFlashcard();
    });
    stage.querySelector("#fcMasterBtn").addEventListener("click", () => toggleMasteredWord(word.id));
  }

  function renderVocabQuiz() {
    const stage = document.getElementById("vocabQuizStage");
    const all = DATA.vocabulary;
    const target = all[Math.floor(Math.random() * all.length)];
    const distractors = all
      .filter((w) => w.id !== target.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => 0.5 - Math.random());

    stage.innerHTML = `
      <div style="text-align:center;margin-bottom:16px;">
        <div class="muted small">Rasmli tezkor test</div>
        <div style="font-size:4rem;margin:8px 0;">${target.emoji}</div>
        <h3>"${target.uz}" so'zining inglizchasi qaysi?</h3>
        <button class="btn btn-outline btn-sm" id="quizListenHint">🔊 Inglizchasini tinglash</button>
      </div>
      <div class="quiz-options" id="vocabQuizOpts"></div>
      <div id="vocabQuizFeedback"></div>
    `;

    stage.querySelector("#quizListenHint").addEventListener("click", () => Speech.speak(target.en));

    const opts = stage.querySelector("#vocabQuizOpts");
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = `${opt.en} ${opt.pron}`;
      btn.addEventListener("click", () => {
        const fb = stage.querySelector("#vocabQuizFeedback");
        if (opt.id === target.id) {
          btn.classList.add("correct");
          Speech.speak(target.en);
          addXP(10, "Lug'at testi to'g'ri");
          fb.innerHTML = `<div class="feedback-banner success">✅ To'g'ri! Keyingi savol yuklanmoqda...</div>`;
          setTimeout(renderVocabQuiz, 1100);
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-banner error">❌ Noto'g'ri, yana urinib ko'ring!</div>`;
        }
      });
      opts.appendChild(btn);
    });
  }

  function initVocabularyModule() {
    const select = document.getElementById("vocabCategorySelect");
    const categories = ["ALL", ...new Set(DATA.vocabulary.map((v) => v.cat))];
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat === "ALL" ? "Barcha kategoriyalar" : cat;
      select.appendChild(opt);
    });

    select.addEventListener("change", () => {
      flashcardIndex = 0;
      renderVocabGrid();
      renderFlashcard();
    });

    document.getElementById("vocabSearchInput").addEventListener("input", () => {
      flashcardIndex = 0;
      renderVocabGrid();
      renderFlashcard();
    });

    document.querySelectorAll("[data-vocab-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.vocabMode;
        document.querySelectorAll("[data-vocab-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".vocab-mode-panel").forEach((p) => p.classList.toggle("active", p.id === `vocab-mode-${mode}`));
        if (mode === "quiz") renderVocabQuiz();
      });
    });

    renderVocabGrid();
    renderFlashcard();
  }

  // 4. AI TUTOR MODULE
  function appendChatMessage(role, text, speakText) {
    const container = document.getElementById("aiMessages");
    const div = document.createElement("div");
    div.className = `chat-msg ${role === "user" ? "user" : "bot"}`;
    div.textContent = text;

    if (role === "bot" && speakText) {
      const actions = document.createElement("div");
      actions.className = "chat-msg-actions";
      const listenBtn = document.createElement("button");
      listenBtn.className = "btn btn-outline btn-sm";
      listenBtn.textContent = "🔊 Tinglash";
      listenBtn.addEventListener("click", () => Speech.speak(speakText));
      actions.appendChild(listenBtn);
      div.appendChild(actions);
    }

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  function startAIConversation() {
    const scenario = document.getElementById("aiScenarioSelect").value;
    document.getElementById("aiMessages").innerHTML = "";
    chatHistory = [];
    const greeting = Tutor.getScenarioGreeting(scenario);
    appendChatMessage("bot", greeting.text, greeting.speak);
    chatHistory.push({ role: "assistant", content: greeting.text });
  }

  function updateApiStatusUI() {
    const hasKey = Boolean(state.openaiKey);
    document.getElementById("openaiKeyInput").value = state.openaiKey;
    document.getElementById("apiStatusText").textContent = hasKey
      ? "Rejim: OpenAI API ulangan ✅"
      : "Rejim: Ichki Aqlli Ustoz (Bepul)";
    document.getElementById("aiModeSubtitle").textContent = hasKey
      ? "OpenAI API faol • O'zbek va Ingliz tillarida jonli suhbat"
      : "Ichki Aqlli Ustoz faol • O'zbek va Ingliz tillarida yordam beradi";
  }

  function initAIModule() {
    updateApiStatusUI();
    startAIConversation();

    document.getElementById("aiScenarioSelect").addEventListener("change", startAIConversation);
    document.getElementById("resetChatBtn").addEventListener("click", startAIConversation);

    document.querySelectorAll("[data-ai-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("aiUserInput").value = btn.dataset.aiPrompt;
        document.getElementById("aiChatForm").dispatchEvent(new Event("submit"));
      });
    });

    document.getElementById("saveApiKeyBtn").addEventListener("click", () => {
      state.openaiKey = document.getElementById("openaiKeyInput").value.trim();
      saveState();
      updateApiStatusUI();
      showToast("API kalit saqlandi");
    });

    document.getElementById("clearApiKeyBtn").addEventListener("click", () => {
      state.openaiKey = "";
      saveState();
      updateApiStatusUI();
      showToast("Ichki bepul AI rejimiga qaytildi");
    });

    document.getElementById("voiceInputBtn").addEventListener("click", () => {
      showToast("🎤 Gapiring (inglizcha)...");
      Speech.startListening(
        (transcript) => {
          document.getElementById("aiUserInput").value = transcript;
          showToast(`Eshitildi: "${transcript}"`);
        },
        (errMsg) => showToast(errMsg)
      );
    });

    document.getElementById("aiChatForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("aiUserInput");
      const text = input.value.trim();
      if (!text) return;

      input.value = "";
      appendChatMessage("user", text);
      chatHistory.push({ role: "user", content: text });

      const scenario = document.getElementById("aiScenarioSelect").value;
      const result = await Tutor.reply(text, scenario, state.openaiKey, chatHistory);

      appendChatMessage("bot", result.text, result.speak);
      chatHistory.push({ role: "assistant", content: result.text });

      if (document.getElementById("aiAutoSpeakToggle").checked && result.speak) {
        Speech.speak(result.speak);
      }

      addXP(5);
    });
  }

  // Bootstrap
  initNavigation();
  initCourseModule();
  initDialogsModule();
  initVocabularyModule();
  initAIModule();
  updateStatsUI();
})();
