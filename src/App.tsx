import { useRef, useState, type FormEvent } from 'react';
import { Download, Eye, EyeOff, RotateCcw, Search, Volume2, VolumeX } from 'lucide-react';
import {
  FRUITS,
  findFruitMatch,
  speakEnglish,
  type FruitItem,
} from './data/fruits';
import { FruitImage } from './components/FruitImage';
import { FruitStage, type AppMode, type QuizStatus } from './components/FruitStage';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

export default function App() {
  const [mode, setMode] = useState<AppMode>('explore');
  const [inputValue, setInputValue] = useState('');
  const [activeFruit, setActiveFruit] = useState<FruitItem | null>(FRUITS[0]);
  const [notFoundWord, setNotFoundWord] = useState<string | null>(null);
  const [turkishSuggestion, setTurkishSuggestion] = useState<FruitItem | null>(null);
  const [singularGrapesHint, setSingularGrapesHint] = useState(false);

  const [autoSpeak, setAutoSpeak] = useState(true);
  const [uppercase, setUppercase] = useState(false);
  const [showTurkish, setShowTurkish] = useState(false);
  const [hideHints, setHideHints] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Quiz mode state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizStatus, setQuizStatus] = useState<QuizStatus>('waiting');
  const [lastWrongGuess, setLastWrongGuess] = useState('');
  const [quizScore, setQuizScore] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const quizFruit = FRUITS[quizIndex];

  const formatWord = (word: string) => (uppercase ? word.toUpperCase() : word.toLowerCase());

  const handleSelectFruit = (fruit: FruitItem) => {
    if (mode === 'quiz') {
      setMode('explore');
    }
    setActiveFruit(fruit);
    setNotFoundWord(null);
    setTurkishSuggestion(null);
    setSingularGrapesHint(false);
    setInputValue(fruit.word);
    if (autoSpeak) {
      speakEnglish(fruit.word);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = inputValue.trim();

    if (mode === 'quiz') {
      if (!trimmed) {
        inputRef.current?.focus();
        return;
      }
      const normalized = trimmed.toLowerCase();
      if (normalized === quizFruit.word) {
        if (quizStatus !== 'correct' && quizStatus !== 'revealed') {
          setQuizScore((prev) => prev + 1);
        }
        setQuizStatus('correct');
        setLastWrongGuess('');
        if (autoSpeak) {
          speakEnglish(`Great job! ${quizFruit.sentence}`);
        }
      } else {
        setQuizStatus('wrong');
        setLastWrongGuess(normalized);
        if (autoSpeak) {
          speakEnglish('Try again');
        }
      }
      return;
    }

    // Explore mode search
    if (!trimmed) {
      setActiveFruit(null);
      setNotFoundWord(null);
      setTurkishSuggestion(null);
      setSingularGrapesHint(false);
      inputRef.current?.focus();
      return;
    }

    const match = findFruitMatch(trimmed);
    if (match.fruit) {
      setActiveFruit(match.fruit);
      setNotFoundWord(null);
      setTurkishSuggestion(null);
      setSingularGrapesHint(match.singularGrapesHint);
      if (autoSpeak) {
        speakEnglish(match.fruit.word);
      }
    } else {
      setActiveFruit(null);
      setNotFoundWord(trimmed);
      setTurkishSuggestion(match.turkishSuggestion);
      setSingularGrapesHint(false);
    }
  };

  const handleSwitchMode = (nextMode: AppMode) => {
    setMode(nextMode);
    setInputValue('');
    setLastWrongGuess('');
    setQuizStatus('waiting');
    if (nextMode === 'quiz') {
      if (autoSpeak) {
        speakEnglish(FRUITS[quizIndex].word);
      }
    }
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleNextQuiz = () => {
    const nextIndex = (quizIndex + 1) % FRUITS.length;
    setQuizIndex(nextIndex);
    setQuizStatus('waiting');
    setLastWrongGuess('');
    setInputValue('');
    if (autoSpeak) {
      speakEnglish(FRUITS[nextIndex].word);
    }
    inputRef.current?.focus();
  };

  const handleRevealQuiz = () => {
    setQuizStatus('revealed');
    setInputValue(quizFruit.word);
    if (autoSpeak) {
      speakEnglish(quizFruit.word);
    }
  };

  const handleReset = () => {
    setMode('explore');
    setInputValue('');
    setActiveFruit(null);
    setNotFoundWord(null);
    setTurkishSuggestion(null);
    setSingularGrapesHint(false);
    setQuizIndex(0);
    setQuizStatus('waiting');
    setQuizScore(0);
    setLastWrongGuess('');
    inputRef.current?.focus();
  };

  const handleDownloadHtml = async () => {
    setIsExporting(true);
    try {
      await downloadStandaloneHtml();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Clean 3-zone top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleReset();
            }}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Fruit Explorer
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#stage"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Visual Stage
            </a>
            <a
              href="#word-bank"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Word Bank
            </a>
            <button
              type="button"
              onClick={() => handleSwitchMode(mode === 'explore' ? 'quiz' : 'explore')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {mode === 'explore' ? 'Spelling Quiz' : 'Explore Words'}
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={isExporting}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {isExporting ? 'Preparing...' : 'Download index.html'}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Intro + Workspace Toolbar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">
              2nd Grade English · Unit: Fruits · 5 Words
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              Type a fruit word to visualize and hear it
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Mode Switch */}
            <div className="inline-flex items-center p-1 bg-slate-200/75 rounded-xl">
              <button
                type="button"
                onClick={() => handleSwitchMode('explore')}
                className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'explore'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Explore
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('quiz')}
                className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'quiz'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Spelling Quiz
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Two-Zone Classroom Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Main Stage (7 columns) */}
          <section id="stage" className="lg:col-span-7 flex flex-col gap-4">
            <form onSubmit={handleSubmit} className="flex gap-2.5">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    mode === 'quiz'
                      ? 'Spell the fruit shown below...'
                      : hideHints
                        ? 'Type a fruit name...'
                        : 'Type: apple, orange, grapes, watermelon, melon'
                  }
                  aria-label="Fruit word input"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full pl-11 pr-4 py-3.5 text-lg font-medium bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-display font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                {mode === 'quiz' ? 'Check' : 'Show'}
              </button>
            </form>

            <FruitStage
              mode={mode}
              activeFruit={activeFruit}
              uppercase={uppercase}
              showTurkish={showTurkish}
              hideHints={hideHints}
              notFoundWord={notFoundWord}
              turkishSuggestion={turkishSuggestion}
              singularGrapesHint={singularGrapesHint}
              quizFruit={quizFruit}
              quizStatus={quizStatus}
              lastWrongGuess={lastWrongGuess}
              onSelectFruit={handleSelectFruit}
              onNextQuiz={handleNextQuiz}
              onRevealQuiz={handleRevealQuiz}
            />
          </section>

          {/* Right Control & Word Bank Deck (5 columns) */}
          <aside id="word-bank" className="lg:col-span-5 flex flex-col gap-5">
            {/* Teacher Controls */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Classroom Controls
                </h2>
                {mode === 'quiz' && (
                  <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                    Score: {quizScore}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAutoSpeak((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    autoSpeak
                      ? 'bg-sky-50 border-sky-200 text-sky-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  {autoSpeak ? 'Auto-Speak On' : 'Auto-Speak Off'}
                </button>

                <button
                  type="button"
                  onClick={() => setUppercase((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    uppercase
                      ? 'bg-sky-50 border-sky-200 text-sky-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{uppercase ? 'ABC Capitals' : 'abc Lowercase'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHideHints((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    hideHints
                      ? 'bg-amber-50 border-amber-200 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {hideHints ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {hideHints ? 'Hints Hidden' : 'Hide Hints'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowTurkish((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    showTurkish
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{showTurkish ? 'Turkish: On' : 'Turkish: Off'}</span>
                </button>
              </div>
            </div>

            {/* Word Bank List */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Word Bank
                  </h2>
                  <p className="text-xs text-slate-500">
                    {mode === 'quiz'
                      ? 'Words stay hidden during Spelling Quiz'
                      : hideHints
                        ? 'Spelling hidden for classroom practice'
                        : 'Click any fruit to visualize and listen'}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  5 fruits
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {FRUITS.map((fruit) => {
                  const isActive = mode === 'explore' && activeFruit?.key === fruit.key;
                  const maskWord = hideHints || mode === 'quiz';

                  return (
                    <div
                      key={fruit.key}
                      className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        isActive ? fruit.softSurfaceClass : 'hover:bg-slate-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (mode === 'quiz') {
                            speakEnglish(fruit.word);
                          } else {
                            handleSelectFruit(fruit);
                          }
                        }}
                        className="flex items-center gap-3.5 flex-1 text-left cursor-pointer min-w-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded-lg"
                      >
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                          <FruitImage fruit={fruit} className="w-10 h-10" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div
                            className={`font-display text-lg font-bold truncate ${
                              isActive ? fruit.textAccentClass : 'text-slate-900'
                            }`}
                          >
                            {maskWord ? '• • • • •' : formatWord(fruit.word)}
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-1.5">
                            <span className="tabular-nums">{fruit.word.length} letters</span>
                            {showTurkish && !maskWord && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{fruit.turkishWord}</span>
                              </>
                            )}
                            {isActive && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className={`font-semibold ${fruit.textAccentClass}`}>
                                  Showing
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => speakEnglish(fruit.word)}
                        aria-label={`Pronounce ${maskWord ? 'fruit' : fruit.word}`}
                        className="p-2.5 rounded-xl text-slate-500 hover:text-sky-700 hover:bg-sky-50 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
