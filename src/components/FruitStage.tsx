import { CheckCircle2, HelpCircle, Volume2, ArrowRight, Eye, AudioLines } from 'lucide-react';
import type { FruitItem } from '../data/fruits';
import { FRUITS, speakEnglish } from '../data/fruits';
import { FruitImage } from './FruitImage';

export type AppMode = 'explore' | 'quiz';

export type QuizStatus = 'waiting' | 'correct' | 'wrong' | 'revealed';

interface FruitStageProps {
  mode: AppMode;
  activeFruit: FruitItem | null;
  uppercase: boolean;
  showTurkish: boolean;
  hideHints: boolean;
  notFoundWord: string | null;
  turkishSuggestion: FruitItem | null;
  singularGrapesHint: boolean;
  quizFruit: FruitItem;
  quizStatus: QuizStatus;
  lastWrongGuess: string;
  onSelectFruit: (fruit: FruitItem) => void;
  onNextQuiz: () => void;
  onRevealQuiz: () => void;
}

export function FruitStage({
  mode,
  activeFruit,
  uppercase,
  showTurkish,
  hideHints,
  notFoundWord,
  turkishSuggestion,
  singularGrapesHint,
  quizFruit,
  quizStatus,
  lastWrongGuess,
  onSelectFruit,
  onNextQuiz,
  onRevealQuiz,
}: FruitStageProps) {
  const formatWord = (word: string) => (uppercase ? word.toUpperCase() : word.toLowerCase());

  const handleSpellWord = (word: string) => {
    const letters = word.split('').join(', ');
    speakEnglish(`${letters}. ${word}`, 0.78);
  };

  if (mode === 'quiz') {
    const isSolved = quizStatus === 'correct' || quizStatus === 'revealed';

    return (
      <div
        key={quizFruit.key}
        className="animate-card-reveal bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[430px] text-center"
      >
        <div className="text-xs font-medium text-slate-500 mb-4 flex items-center gap-2">
          <span>Spelling Quiz</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{quizFruit.word.length} letters</span>
        </div>

        <div className="mb-6 flex items-center justify-center">
          <FruitImage fruit={quizFruit} className="w-52 h-52 sm:w-60 sm:h-60" />
        </div>

        {!isSolved ? (
          <>
            <div
              className="flex items-center justify-center gap-2 sm:gap-3 mb-5 flex-wrap"
              aria-label={`${quizFruit.word.length} letter blanks`}
            >
              {quizFruit.word.split('').map((_, idx) => (
                <span
                  key={idx}
                  className="w-7 sm:w-9 h-10 border-b-2 border-slate-400 inline-flex items-end justify-center pb-1 text-2xl font-display font-bold text-slate-300"
                >
                  _
                </span>
              ))}
            </div>

            {quizStatus === 'wrong' && (
              <div
                role="status"
                className="mb-5 text-sm font-medium text-amber-900 bg-amber-50 rounded-xl px-4 py-2.5 flex items-center gap-2"
              >
                <HelpCircle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>
                  {lastWrongGuess === 'grape'
                    ? 'Almost! Remember the "s" at the end.'
                    : `"${lastWrongGuess}" is not quite right. Listen and try again!`}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(quizFruit.word)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Volume2 className="w-4 h-4" />
                Listen to Word
              </button>
              <button
                type="button"
                onClick={onRevealQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
              >
                <Eye className="w-4 h-4" />
                Show Answer
              </button>
            </div>
          </>
        ) : (
          <div className="animate-card-reveal flex flex-col items-center">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{quizStatus === 'correct' ? 'Great job!' : 'Answer shown'}</span>
            </div>

            <h2
              className={`font-display text-4xl sm:text-5xl font-bold tracking-wide mb-2 ${quizFruit.textAccentClass}`}
            >
              {formatWord(quizFruit.word)}
            </h2>

            <p className="text-lg text-slate-700 mb-6">{quizFruit.sentence}</p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(quizFruit.sentence)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                Hear Sentence
              </button>
              <button
                type="button"
                onClick={onNextQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Next Fruit
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Explore Mode — Not Found / Suggestion State
  if (notFoundWord) {
    return (
      <div className="animate-card-reveal bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[430px] text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
          <HelpCircle className="w-7 h-7" />
        </div>

        {turkishSuggestion ? (
          <>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
              Try the English word!
            </h2>
            <p className="text-slate-600 max-w-md mb-6">
              <span className="font-semibold text-slate-800">"{notFoundWord}"</span> in English is{' '}
              <span className={`font-bold ${turkishSuggestion.textAccentClass}`}>
                {formatWord(turkishSuggestion.word)}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => onSelectFruit(turkishSuggestion)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Show {formatWord(turkishSuggestion.word)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
              "{notFoundWord}" is not on today&apos;s list
            </h2>
            <p className="text-slate-600 max-w-md mb-6">
              {hideHints
                ? 'Hints are hidden. Ask a student to try spelling one of the 5 fruits!'
                : 'Type or choose one of our 5 classroom fruits below:'}
            </p>
            {!hideHints && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {FRUITS.map((fruit) => (
                  <button
                    key={fruit.key}
                    type="button"
                    onClick={() => onSelectFruit(fruit)}
                    className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {formatWord(fruit.word)}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  // Explore Mode — Empty Welcome State
  if (!activeFruit) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[430px] text-center">
        <div className="grid grid-cols-5 gap-3 sm:gap-5 mb-7 max-w-md w-full">
          {FRUITS.map((fruit) => (
            <button
              key={fruit.key}
              type="button"
              onClick={() => onSelectFruit(fruit)}
              title={hideHints ? 'Show fruit' : `Show ${fruit.word}`}
              className="group p-2 rounded-xl hover:bg-slate-50 transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <FruitImage fruit={fruit} className="w-14 h-14 sm:w-16 sm:h-16" />
            </button>
          ))}
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2 text-balance">
          Type a fruit name to see it
        </h2>
        <p className="text-slate-600 max-w-md text-base">
          {hideHints
            ? 'Type one of the 5 English fruit words above and press Enter.'
            : 'Try typing apple, orange, grapes, watermelon, or melon — or click any fruit.'}
        </p>
      </div>
    );
  }

  // Explore Mode — Active Fruit Card
  return (
    <div
      key={activeFruit.key}
      className="animate-card-reveal bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[430px] text-center"
    >
      <div className="text-xs font-medium text-slate-500 mb-3 flex items-center gap-2">
        <span className="tabular-nums">{activeFruit.word.length} letters</span>
        {showTurkish && (
          <>
            <span aria-hidden="true">·</span>
            <span>{activeFruit.turkishWord}</span>
          </>
        )}
      </div>

      <div className="mb-5 flex items-center justify-center">
        <FruitImage fruit={activeFruit} className="w-56 h-56 sm:w-64 sm:h-64" />
      </div>

      <h2
        className={`font-display text-4xl sm:text-5xl font-bold tracking-wide mb-2 ${activeFruit.textAccentClass}`}
      >
        {formatWord(activeFruit.word)}
      </h2>

      {singularGrapesHint && (
        <p className="text-xs font-medium text-violet-700 mb-2">
          Tip: We usually say &ldquo;grapes&rdquo; with an &ldquo;s&rdquo;.
        </p>
      )}

      <div className="text-sm text-slate-500 tracking-widest mb-4" aria-label="Spelling breakdown">
        {activeFruit.word.split('').map((letter, index) => (
          <span key={index}>
            {index > 0 && <span className="mx-1.5 text-slate-300">·</span>}
            <span className="font-medium text-slate-600">
              {uppercase ? letter.toUpperCase() : letter}
            </span>
          </span>
        ))}
      </div>

      <p className="text-lg sm:text-xl font-medium text-slate-700 mb-6">
        &ldquo;{activeFruit.sentence}&rdquo;
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => speakEnglish(activeFruit.word)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <Volume2 className="w-4 h-4" />
          Say Word
        </button>
        <button
          type="button"
          onClick={() => speakEnglish(activeFruit.sentence)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
        >
          <Volume2 className="w-4 h-4" />
          Say Sentence
        </button>
        <button
          type="button"
          onClick={() => handleSpellWord(activeFruit.word)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
        >
          <AudioLines className="w-4 h-4" />
          Spell Letters
        </button>
      </div>
    </div>
  );
}
