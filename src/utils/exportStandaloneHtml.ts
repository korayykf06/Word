import { FRUITS } from '../data/fruits';

async function toDataUri(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) return url;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(typeof reader.result === 'string' ? reader.result : url);
      };
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

export async function downloadStandaloneHtml(): Promise<void> {
  const embeddedImages = await Promise.all(
    FRUITS.map(async (fruit) => ({
      key: fruit.key,
      word: fruit.word,
      sentence: fruit.sentence,
      colorHex: fruit.colorHex,
      turkishWord: fruit.turkishWord,
      aliases: fruit.aliases,
      imageData: await toDataUri(fruit.imagePath),
    })),
  );

  const fruitsJson = JSON.stringify(embeddedImages);

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Fruit Explorer — 2nd Grade English</title>
  <meta name="description" content="Interactive 2nd-grade English classroom fruit visualizer and pronunciation helper for apple, orange, grapes, watermelon, and melon." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --font-display: 'Outfit', system-ui, -apple-system, sans-serif;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    body {
      font-family: var(--font-sans);
      background-color: #f8fafc;
      color: #0f172a;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
    }
    button, input { font-family: inherit; }
    header {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
    }
    .header-inner {
      max-width: 72rem;
      margin: 0 auto;
      padding: 0 1.5rem;
      height: 4rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
    }
    .brand {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #0f172a;
      text-decoration: none;
      white-space: nowrap;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: #475569;
    }
    .nav-links a, .nav-links button {
      color: inherit;
      text-decoration: none;
      background: none;
      border: none;
      font-size: inherit;
      font-weight: inherit;
      cursor: pointer;
      white-space: nowrap;
    }
    .nav-links a:hover, .nav-links button:hover { color: #0f172a; }
    .btn-reset {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.5rem 1rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: #ffffff;
      background: #0f172a;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-reset:hover { background: #1e293b; }
    main {
      flex: 1;
      max-width: 72rem;
      width: 100%;
      margin: 0 auto;
      padding: 2rem 1.5rem;
    }
    .top-row {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .kicker {
      font-size: 0.75rem;
      font-weight: 500;
      color: #64748b;
      margin-bottom: 0.25rem;
    }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(1.5rem, 2.5vw, 1.875rem);
      font-weight: 700;
      color: #0f172a;
      text-wrap: balance;
    }
    .segmented {
      display: inline-flex;
      padding: 0.25rem;
      background: rgba(226, 232, 240, 0.75);
      border-radius: 0.75rem;
    }
    .segmented button {
      padding: 0.375rem 0.875rem;
      font-size: 0.875rem;
      font-weight: 600;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      background: transparent;
      color: #475569;
      white-space: nowrap;
    }
    .segmented button.active {
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
    }
    .workspace {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
      align-items: start;
    }
    @media (min-width: 1024px) {
      .workspace {
        grid-template-columns: 7fr 5fr;
      }
    }
    @media (max-width: 767px) {
      .nav-links { display: none; }
    }
    .search-form {
      display: flex;
      gap: 0.625rem;
      margin-bottom: 1rem;
    }
    .search-input {
      flex: 1;
      padding: 0.875rem 1rem;
      font-size: 1.125rem;
      font-weight: 500;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 0.75rem;
      color: #0f172a;
      outline: none;
    }
    .search-input:focus {
      border-color: #0284c7;
      box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.16);
    }
    .btn-primary {
      padding: 0.875rem 1.5rem;
      border-radius: 0.75rem;
      background: #0284c7;
      color: #ffffff;
      border: none;
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-primary:hover { background: #0369a1; }
    .stage-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 1rem;
      padding: 2.25rem 1.5rem;
      min-height: 430px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    .fruit-hero-img {
      width: 14rem;
      height: 14rem;
      object-fit: contain;
      margin-bottom: 1.25rem;
      user-select: none;
    }
    .stage-meta {
      font-size: 0.75rem;
      font-weight: 500;
      color: #64748b;
      margin-bottom: 0.75rem;
    }
    .fruit-title {
      font-family: var(--font-display);
      font-size: clamp(2.25rem, 4vw, 3rem);
      font-weight: 700;
      letter-spacing: 0.02em;
      margin-bottom: 0.5rem;
    }
    .letters-row {
      font-size: 0.875rem;
      color: #475569;
      letter-spacing: 0.14em;
      margin-bottom: 1rem;
    }
    .sentence-text {
      font-size: 1.1875rem;
      font-weight: 500;
      color: #334155;
      margin-bottom: 1.5rem;
    }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
    }
    .btn-speak {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      border-radius: 0.75rem;
      border: none;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-sky { background: #0284c7; color: #ffffff; }
    .btn-sky:hover { background: #0369a1; }
    .btn-muted { background: #f1f5f9; color: #1e293b; }
    .btn-muted:hover { background: #e2e8f0; }
    .btn-green { background: #059669; color: #ffffff; }
    .btn-green:hover { background: #047857; }
    .aside-stack {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .panel {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 1rem;
      overflow: hidden;
    }
    .panel-pad { padding: 1.25rem; }
    .panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .panel-title {
      font-family: var(--font-display);
      font-size: 1rem;
      font-weight: 600;
      color: #0f172a;
    }
    .controls-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.625rem;
    }
    .toggle-btn {
      padding: 0.625rem 0.75rem;
      border-radius: 0.75rem;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      color: #475569;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
    }
    .toggle-btn.on-sky {
      background: #f0f9ff;
      border-color: #bae6fd;
      color: #075985;
    }
    .toggle-btn.on-amber {
      background: #fffbeb;
      border-color: #fde68a;
      color: #92400e;
    }
    .toggle-btn.on-green {
      background: #ecfdf5;
      border-color: #a7f3d0;
      color: #065f46;
    }
    .bank-head {
      padding: 1rem 1.25rem;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .bank-sub { font-size: 0.75rem; color: #64748b; margin-top: 0.125rem; }
    .bank-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      border-top: 1px solid #e2e8f0;
    }
    .bank-row:first-child { border-top: none; }
    .bank-row.active { background: #f8fafc; }
    .bank-pick {
      display: flex;
      align-items: center;
      gap: 0.875rem;
      flex: 1;
      background: none;
      border: none;
      text-align: left;
      cursor: pointer;
      min-width: 0;
    }
    .bank-thumb {
      width: 3rem;
      height: 3rem;
      object-fit: contain;
      border-radius: 0.5rem;
      background: #ffffff;
      flex-shrink: 0;
    }
    .bank-word {
      font-family: var(--font-display);
      font-size: 1.125rem;
      font-weight: 700;
      color: #0f172a;
    }
    .bank-meta { font-size: 0.75rem; color: #64748b; }
    .icon-btn {
      padding: 0.625rem;
      border-radius: 0.75rem;
      border: none;
      background: transparent;
      color: #64748b;
      cursor: pointer;
    }
    .icon-btn:hover { background: #f0f9ff; color: #0369a1; }
    .blanks {
      display: flex;
      gap: 0.625rem;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 1.25rem;
    }
    .blank-slot {
      width: 2rem;
      height: 2.5rem;
      border-bottom: 2px solid #94a3b8;
      display: inline-flex;
      align-items: flex-end;
      justify-content: center;
      color: #cbd5e1;
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
    }
    .quiz-feedback {
      margin-bottom: 1.25rem;
      padding: 0.625rem 1rem;
      border-radius: 0.75rem;
      background: #fffbeb;
      color: #78350f;
      font-size: 0.875rem;
      font-weight: 500;
    }
    .welcome-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 0.75rem;
      max-width: 28rem;
      width: 100%;
      margin-bottom: 1.75rem;
    }
    .welcome-grid button {
      background: none;
      border: none;
      padding: 0.5rem;
      border-radius: 0.75rem;
      cursor: pointer;
    }
    .welcome-grid button:hover { background: #f8fafc; }
    .welcome-grid img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <a href="#top" class="brand" onclick="event.preventDefault(); resetApp();">Fruit Explorer</a>
      <nav class="nav-links">
        <a href="#stage">Visual Stage</a>
        <a href="#word-bank">Word Bank</a>
        <button type="button" id="navQuizToggle" onclick="switchMode(state.mode === 'explore' ? 'quiz' : 'explore')">Spelling Quiz</button>
      </nav>
      <button type="button" class="btn-reset" onclick="resetApp()">Reset</button>
    </div>
  </header>

  <main id="top">
    <div class="top-row">
      <div>
        <p class="kicker">2nd Grade English · Unit: Fruits · 5 Words</p>
        <h1>Type a fruit word to visualize and hear it</h1>
      </div>
      <div class="segmented">
        <button type="button" id="btnModeExplore" class="active" onclick="switchMode('explore')">Explore</button>
        <button type="button" id="btnModeQuiz" onclick="switchMode('quiz')">Spelling Quiz</button>
      </div>
    </div>

    <div class="workspace">
      <section id="stage">
        <form class="search-form" onsubmit="handleSubmit(event)">
          <input id="wordInput" class="search-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type: apple, orange, grapes, watermelon, melon" aria-label="Fruit word input" />
          <button type="submit" id="submitBtn" class="btn-primary">Show</button>
        </form>
        <div id="stageCard" class="stage-card"></div>
      </section>

      <aside id="word-bank" class="aside-stack">
        <div class="panel panel-pad">
          <div class="panel-head">
            <h2 class="panel-title">Classroom Controls</h2>
            <span id="scoreDisplay" style="font-size:0.75rem;font-weight:600;color:#047857;"></span>
          </div>
          <div class="controls-grid">
            <button type="button" id="ctrlSpeak" class="toggle-btn on-sky" onclick="toggleCtrl('autoSpeak')">Auto-Speak On</button>
            <button type="button" id="ctrlCase" class="toggle-btn" onclick="toggleCtrl('uppercase')">abc Lowercase</button>
            <button type="button" id="ctrlHints" class="toggle-btn" onclick="toggleCtrl('hideHints')">Hide Hints</button>
            <button type="button" id="ctrlTurkish" class="toggle-btn" onclick="toggleCtrl('showTurkish')">Turkish: Off</button>
          </div>
        </div>

        <div class="panel">
          <div class="bank-head">
            <div>
              <h2 class="panel-title">Word Bank</h2>
              <p class="bank-sub" id="bankSub">Click any fruit to visualize and listen</p>
            </div>
            <span style="font-size:0.75rem;color:#64748b;font-weight:500;">5 fruits</span>
          </div>
          <div id="wordBankList"></div>
        </div>
      </aside>
    </div>
  </main>

  <script>
    const FRUITS = ${fruitsJson};
    const TURKISH_MAP = { elma: 'apple', portakal: 'orange', uzum: 'grapes', 'üzüm': 'grapes', karpuz: 'watermelon', kavun: 'melon' };

    const state = {
      mode: 'explore',
      activeFruit: FRUITS[0],
      notFoundWord: null,
      turkishSuggestion: null,
      singularGrapesHint: false,
      autoSpeak: true,
      uppercase: false,
      hideHints: false,
      showTurkish: false,
      quizIndex: 0,
      quizStatus: 'waiting',
      lastWrongGuess: '',
      quizScore: 0
    };

    const inputEl = document.getElementById('wordInput');
    const stageEl = document.getElementById('stageCard');
    const bankEl = document.getElementById('wordBankList');

    function fmt(word) {
      return state.uppercase ? word.toUpperCase() : word.toLowerCase();
    }

    function esc(str) {
      return String(str).replace(/[&<>"']/g, function(ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    }

    function speak(text, rate = 0.85) {
      if (!('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = rate;
        u.pitch = 1.05;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }

    function spellFruit(word) {
      speak(word.split('').join(', ') + '. ' + word, 0.78);
    }

    function findFruit(raw) {
      const q = raw.trim().toLowerCase();
      if (!q) return { fruit: null, turkish: null, singularGrapes: false };
      for (const f of FRUITS) {
        if (f.aliases.includes(q)) {
          return { fruit: f, turkish: null, singularGrapes: q === 'grape' };
        }
      }
      const trKey = TURKISH_MAP[q];
      if (trKey) {
        return { fruit: null, turkish: FRUITS.find(f => f.key === trKey) || null, singularGrapes: false };
      }
      return { fruit: null, turkish: null, singularGrapes: false };
    }

    function selectFruit(key) {
      const fruit = FRUITS.find(f => f.key === key);
      if (!fruit) return;
      if (state.mode === 'quiz') state.mode = 'explore';
      state.activeFruit = fruit;
      state.notFoundWord = null;
      state.turkishSuggestion = null;
      state.singularGrapesHint = false;
      inputEl.value = fruit.word;
      if (state.autoSpeak) speak(fruit.word);
      render();
    }

    function handleSubmit(e) {
      e.preventDefault();
      const val = inputEl.value.trim();
      const quizFruit = FRUITS[state.quizIndex];

      if (state.mode === 'quiz') {
        if (!val) { inputEl.focus(); return; }
        const guess = val.toLowerCase();
        if (guess === quizFruit.word) {
          if (state.quizStatus !== 'correct' && state.quizStatus !== 'revealed') state.quizScore += 1;
          state.quizStatus = 'correct';
          state.lastWrongGuess = '';
          if (state.autoSpeak) speak('Great job! ' + quizFruit.sentence);
        } else {
          state.quizStatus = 'wrong';
          state.lastWrongGuess = guess;
          if (state.autoSpeak) speak('Try again');
        }
        render();
        return;
      }

      if (!val) {
        state.activeFruit = null;
        state.notFoundWord = null;
        state.turkishSuggestion = null;
        state.singularGrapesHint = false;
        render();
        inputEl.focus();
        return;
      }

      const match = findFruit(val);
      if (match.fruit) {
        state.activeFruit = match.fruit;
        state.notFoundWord = null;
        state.turkishSuggestion = null;
        state.singularGrapesHint = match.singularGrapes;
        if (state.autoSpeak) speak(match.fruit.word);
      } else {
        state.activeFruit = null;
        state.notFoundWord = val;
        state.turkishSuggestion = match.turkish;
        state.singularGrapesHint = false;
      }
      render();
    }

    function switchMode(next) {
      state.mode = next;
      state.quizStatus = 'waiting';
      state.lastWrongGuess = '';
      inputEl.value = '';
      if (next === 'quiz' && state.autoSpeak) speak(FRUITS[state.quizIndex].word);
      render();
      inputEl.focus();
    }

    function nextQuiz() {
      state.quizIndex = (state.quizIndex + 1) % FRUITS.length;
      state.quizStatus = 'waiting';
      state.lastWrongGuess = '';
      inputEl.value = '';
      if (state.autoSpeak) speak(FRUITS[state.quizIndex].word);
      render();
      inputEl.focus();
    }

    function revealQuiz() {
      const f = FRUITS[state.quizIndex];
      state.quizStatus = 'revealed';
      inputEl.value = f.word;
      if (state.autoSpeak) speak(f.word);
      render();
    }

    function toggleCtrl(name) {
      state[name] = !state[name];
      render();
    }

    function resetApp() {
      state.mode = 'explore';
      state.activeFruit = null;
      state.notFoundWord = null;
      state.turkishSuggestion = null;
      state.singularGrapesHint = false;
      state.quizIndex = 0;
      state.quizStatus = 'waiting';
      state.quizScore = 0;
      state.lastWrongGuess = '';
      inputEl.value = '';
      render();
      inputEl.focus();
    }

    function render() {
      document.getElementById('btnModeExplore').className = state.mode === 'explore' ? 'active' : '';
      document.getElementById('btnModeQuiz').className = state.mode === 'quiz' ? 'active' : '';
      document.getElementById('navQuizToggle').textContent = state.mode === 'explore' ? 'Spelling Quiz' : 'Explore Words';
      document.getElementById('submitBtn').textContent = state.mode === 'quiz' ? 'Check' : 'Show';
      document.getElementById('scoreDisplay').textContent = state.mode === 'quiz' ? 'Score: ' + state.quizScore : '';
      inputEl.placeholder = state.mode === 'quiz'
        ? 'Spell the fruit shown below...'
        : (state.hideHints ? 'Type a fruit name...' : 'Type: apple, orange, grapes, watermelon, melon');

      const cSpeak = document.getElementById('ctrlSpeak');
      cSpeak.textContent = state.autoSpeak ? 'Auto-Speak On' : 'Auto-Speak Off';
      cSpeak.className = 'toggle-btn' + (state.autoSpeak ? ' on-sky' : '');

      const cCase = document.getElementById('ctrlCase');
      cCase.textContent = state.uppercase ? 'ABC Capitals' : 'abc Lowercase';
      cCase.className = 'toggle-btn' + (state.uppercase ? ' on-sky' : '');

      const cHints = document.getElementById('ctrlHints');
      cHints.textContent = state.hideHints ? 'Hints Hidden' : 'Hide Hints';
      cHints.className = 'toggle-btn' + (state.hideHints ? ' on-amber' : '');

      const cTr = document.getElementById('ctrlTurkish');
      cTr.textContent = state.showTurkish ? 'Turkish: On' : 'Turkish: Off';
      cTr.className = 'toggle-btn' + (state.showTurkish ? ' on-green' : '');

      document.getElementById('bankSub').textContent = state.mode === 'quiz'
        ? 'Words stay hidden during Spelling Quiz'
        : (state.hideHints ? 'Spelling hidden for classroom practice' : 'Click any fruit to visualize and listen');

      if (state.mode === 'quiz') {
        const qf = FRUITS[state.quizIndex];
        const solved = state.quizStatus === 'correct' || state.quizStatus === 'revealed';
        const blanks = qf.word.split('').map(() => '<span class="blank-slot">_</span>').join('');
        const wrongMsg = state.quizStatus === 'wrong'
          ? '<div class="quiz-feedback">' + (state.lastWrongGuess === 'grape' ? 'Almost! Remember the "s" at the end.' : '"' + esc(state.lastWrongGuess) + '" is not quite right. Listen and try again!') + '</div>'
          : '';
        stageEl.innerHTML =
          '<div class="stage-meta">Spelling Quiz · ' + qf.word.length + ' letters</div>' +
          '<img class="fruit-hero-img" src="' + qf.imageData + '" alt="Mystery fruit" />' +
          (!solved
            ? '<div class="blanks">' + blanks + '</div>' + wrongMsg +
              '<div class="btn-row">' +
                '<button type="button" class="btn-speak btn-sky" onclick="speak(FRUITS[state.quizIndex].word)">Listen to Word</button>' +
                '<button type="button" class="btn-speak btn-muted" onclick="revealQuiz()">Show Answer</button>' +
              '</div>'
            : '<div class="stage-meta" style="color:#047857;font-weight:600;">' + (state.quizStatus === 'correct' ? 'Great job!' : 'Answer shown') + '</div>' +
              '<h2 class="fruit-title" style="color:' + qf.colorHex + '">' + fmt(qf.word) + '</h2>' +
              '<p class="sentence-text">"' + qf.sentence + '"</p>' +
              '<div class="btn-row">' +
                '<button type="button" class="btn-speak btn-muted" onclick="speak(FRUITS[state.quizIndex].sentence)">Hear Sentence</button>' +
                '<button type="button" class="btn-speak btn-green" onclick="nextQuiz()">Next Fruit</button>' +
              '</div>');
      } else if (state.notFoundWord) {
        if (state.turkishSuggestion) {
          const ts = state.turkishSuggestion;
          stageEl.innerHTML =
            '<h2 class="fruit-title" style="font-size:1.75rem;color:#0f172a;">Try the English word!</h2>' +
            '<p class="sentence-text">"' + esc(state.notFoundWord) + '" in English is <strong style="color:' + ts.colorHex + '">' + fmt(ts.word) + '</strong>.</p>' +
            '<button type="button" class="btn-speak btn-sky" onclick="selectFruit(\\'' + ts.key + '\\')">Show ' + fmt(ts.word) + '</button>';
        } else {
          const btns = state.hideHints ? '' : '<div class="btn-row">' + FRUITS.map(f => '<button type="button" class="btn-speak btn-muted" onclick="selectFruit(\\'' + f.key + '\\')">' + fmt(f.word) + '</button>').join('') + '</div>';
          stageEl.innerHTML =
            '<h2 class="fruit-title" style="font-size:1.65rem;color:#0f172a;">"' + esc(state.notFoundWord) + '" is not on today\\'s list</h2>' +
            '<p class="sentence-text">' + (state.hideHints ? 'Hints are hidden. Try spelling one of the 5 fruits!' : 'Type or choose one of our 5 classroom fruits:') + '</p>' +
            btns;
        }
      } else if (!state.activeFruit) {
        stageEl.innerHTML =
          '<div class="welcome-grid">' +
            FRUITS.map(f => '<button type="button" onclick="selectFruit(\\'' + f.key + '\\')"><img src="' + f.imageData + '" alt="' + f.word + '" /></button>').join('') +
          '</div>' +
          '<h2 class="fruit-title" style="font-size:1.75rem;color:#0f172a;">Type a fruit name to see it</h2>' +
          '<p class="sentence-text" style="font-size:1rem;color:#475569;">' + (state.hideHints ? 'Type one of the 5 English fruit words above and press Enter.' : 'Try typing apple, orange, grapes, watermelon, or melon — or click any fruit.') + '</p>';
      } else {
        const f = state.activeFruit;
        const lettersHtml = f.word.split('').map(ch => state.uppercase ? ch.toUpperCase() : ch).join(' · ');
        stageEl.innerHTML =
          '<div class="stage-meta">' + f.word.length + ' letters' + (state.showTurkish ? ' · ' + f.turkishWord : '') + '</div>' +
          '<img class="fruit-hero-img" src="' + f.imageData + '" alt="Illustration of ' + f.word + '" />' +
          '<h2 class="fruit-title" style="color:' + f.colorHex + '">' + fmt(f.word) + '</h2>' +
          (state.singularGrapesHint ? '<p style="font-size:0.75rem;color:#6d28d9;margin-bottom:0.5rem;font-weight:500;">Tip: We usually say "grapes" with an "s".</p>' : '') +
          '<div class="letters-row">' + lettersHtml + '</div>' +
          '<p class="sentence-text">"' + f.sentence + '"</p>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-speak btn-sky" onclick="speak(\\'' + f.word + '\\')">Say Word</button>' +
            '<button type="button" class="btn-speak btn-muted" onclick="speak(\\'' + f.sentence + '\\')">Say Sentence</button>' +
            '<button type="button" class="btn-speak btn-muted" onclick="spellFruit(\\'' + f.word + '\\')">Spell Letters</button>' +
          '</div>';
      }

      const mask = state.hideHints || state.mode === 'quiz';
      bankEl.innerHTML = FRUITS.map(f => {
        const active = state.mode === 'explore' && state.activeFruit && state.activeFruit.key === f.key;
        const label = mask ? '• • • • •' : fmt(f.word);
        const sub = f.word.length + ' letters' + (state.showTurkish && !mask ? ' · ' + f.turkishWord : '') + (active ? ' · Showing' : '');
        const clickAction = state.mode === 'quiz' ? 'speak(\\'' + f.word + '\\')' : 'selectFruit(\\'' + f.key + '\\')';
        return (
          '<div class="bank-row' + (active ? ' active' : '') + '">' +
            '<button type="button" class="bank-pick" onclick="' + clickAction + '">' +
              '<img class="bank-thumb" src="' + f.imageData + '" alt="' + (mask ? 'fruit' : f.word) + '" />' +
              '<div>' +
                '<div class="bank-word" style="color:' + (active ? f.colorHex : '#0f172a') + '">' + label + '</div>' +
                '<div class="bank-meta">' + sub + '</div>' +
              '</div>' +
            '</button>' +
            '<button type="button" class="icon-btn" aria-label="Pronounce" onclick="speak(\\'' + f.word + '\\')">🔊</button>' +
          '</div>'
        );
      }).join('');
    }

    render();
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'index.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
