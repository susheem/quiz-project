'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

type PersonalityKey = 'bold' | 'cozy' | 'zen' | 'health' | 'indulgent';

const personalities: Record<PersonalityKey, { name: string; coffee: string; tagline: string; image: string; emoji: string }> = {
  bold:      { name: 'Bold Adventurer',  coffee: 'Double Espresso',           tagline: 'You live for intensity',    image: '/espresso.gif',    emoji: '⚡' },
  cozy:      { name: 'Cozy Classic',     coffee: 'Medium Roast Drip',         tagline: 'Comfort in every cup',      image: '/drip-coffee.gif', emoji: '🧣' },
  zen:       { name: 'Zen Minimalist',   coffee: 'Black Coffee, Single Origin', tagline: 'Simple. Clean. Perfect.', image: '/black-coffee.gif',emoji: '🌿' },
  health:    { name: 'Health Nut',       coffee: 'Oat Milk Americano',        tagline: 'Wellness in every sip',     image: '/oat-latte.gif',   emoji: '🌱' },
  indulgent: { name: 'Indulgent Treat',  coffee: 'Mocha with Whip',           tagline: 'Coffee is dessert',         image: '/mocha.gif',       emoji: '🍫' },
};

const questions = [
  {
    text: 'Your ideal Saturday morning looks like...',
    options: [
      { emoji: '🏔️', text: 'An early hike before anyone else is awake', personality: 'bold' as PersonalityKey },
      { emoji: '📚', text: 'Slow morning, book in hand, no plans',       personality: 'cozy' as PersonalityKey },
      { emoji: '🧘', text: 'Yoga, journaling, herbal tea',               personality: 'health' as PersonalityKey },
      { emoji: '🥐', text: 'Long brunch with friends, multiple courses', personality: 'indulgent' as PersonalityKey },
      { emoji: '🌿', text: 'A quiet walk, then meditation',              personality: 'zen' as PersonalityKey },
    ],
  },
  {
    text: 'How do you tackle your to-do list?',
    options: [
      { emoji: '⚡', text: 'Attack the hardest thing first, full intensity', personality: 'bold' as PersonalityKey },
      { emoji: '☕', text: 'Warm up slowly, ease into it',                  personality: 'cozy' as PersonalityKey },
      { emoji: '📋', text: 'Prioritize by health/wellness impact',          personality: 'health' as PersonalityKey },
      { emoji: '🎉', text: 'Reward myself after every task',                personality: 'indulgent' as PersonalityKey },
      { emoji: '🎯', text: 'One thing at a time, no rush',                  personality: 'zen' as PersonalityKey },
    ],
  },
  {
    text: 'Your perfect vacation is...',
    options: [
      { emoji: '🧗', text: 'Backpacking with a loose plan',              personality: 'bold' as PersonalityKey },
      { emoji: '🏡', text: 'A cozy cabin with nowhere to be',            personality: 'cozy' as PersonalityKey },
      { emoji: '🚴', text: 'Active trip — cycling, hiking, swimming',    personality: 'health' as PersonalityKey },
      { emoji: '🍷', text: 'Luxury resort, spa, fine dining',            personality: 'indulgent' as PersonalityKey },
      { emoji: '🗺️', text: 'A quiet retreat somewhere remote',           personality: 'zen' as PersonalityKey },
    ],
  },
  {
    text: "At a dinner party, you're the one...",
    options: [
      { emoji: '🎤', text: 'Suggesting the next adventure',              personality: 'bold' as PersonalityKey },
      { emoji: '🛋️', text: 'Deep in conversation on the couch',          personality: 'cozy' as PersonalityKey },
      { emoji: '🥗', text: 'Asking about the ingredients',               personality: 'health' as PersonalityKey },
      { emoji: '🍰', text: 'Going back for seconds of dessert',          personality: 'indulgent' as PersonalityKey },
      { emoji: '🌙', text: 'Quietly observing, enjoying the vibe',       personality: 'zen' as PersonalityKey },
    ],
  },
  {
    text: 'Your work style is best described as...',
    options: [
      { emoji: '🔥', text: 'Sprint hard, big results, burn bright',      personality: 'bold' as PersonalityKey },
      { emoji: '🧣', text: 'Steady pace, consistent output',             personality: 'cozy' as PersonalityKey },
      { emoji: '🌱', text: 'Sustainable habits over hustle',             personality: 'health' as PersonalityKey },
      { emoji: '✨', text: 'Inspired bursts when the mood strikes',      personality: 'indulgent' as PersonalityKey },
      { emoji: '🪨', text: 'Focused, distraction-free, deep work',      personality: 'zen' as PersonalityKey },
    ],
  },
  {
    text: 'Your ideal evening wind-down is...',
    options: [
      { emoji: '🎸', text: 'Something active or social',                 personality: 'bold' as PersonalityKey },
      { emoji: '📺', text: 'A show you love on the couch',               personality: 'cozy' as PersonalityKey },
      { emoji: '🛁', text: 'Bath, stretching, early bedtime',            personality: 'health' as PersonalityKey },
      { emoji: '🍫', text: 'A treat, candles, something indulgent',      personality: 'indulgent' as PersonalityKey },
      { emoji: '🕯️', text: 'Silence, dim lights, no screens',            personality: 'zen' as PersonalityKey },
    ],
  },
];

type Screen = 'intro' | 'quiz' | 'result';
type Scores = Record<PersonalityKey, number>;

const emptyScores = (): Scores => ({ bold: 0, cozy: 0, zen: 0, health: 0, indulgent: 0 });

function getWinner(scores: Scores): PersonalityKey {
  return (Object.entries(scores) as [PersonalityKey, number][])
    .sort((a, b) => b[1] - a[1])[0][0];
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores());

  useEffect(() => {
    if (screen === 'result') {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  }, [screen]);

  function handleAnswer(personality: PersonalityKey) {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setScreen('result');
    }
  }

  function restart() {
    setScreen('intro');
    setCurrentQ(0);
    setScores(emptyScores());
  }

  const winner = screen === 'result' ? personalities[getWinner(scores)] : null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-200 via-cyan-200 to-green-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 max-w-lg w-full text-center">

        {/* INTRO */}
        {screen === 'intro' && (
          <div className="flex flex-col items-center gap-5">
            <div className="text-6xl">☕</div>
            <h1 className="text-3xl font-black text-indigo-950 leading-tight">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-gray-400 text-base">
              Answer 6 quick questions and discover your perfect coffee match.
            </p>
            <button
              onClick={() => setScreen('quiz')}
              className="mt-2 bg-purple-500 hover:bg-purple-600 text-white font-bold text-base px-10 py-3 rounded-full transition-colors cursor-pointer"
            >
              Start Quiz ✨
            </button>
          </div>
        )}

        {/* QUIZ */}
        {screen === 'quiz' && (
          <div className="flex flex-col items-center gap-5">
            <div className="flex gap-2">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    i < currentQ ? 'bg-purple-500' : i === currentQ ? 'bg-purple-400' : 'bg-purple-100'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs font-bold text-purple-400 uppercase tracking-widest">
              Question {currentQ + 1} of {questions.length}
            </p>
            <h2 className="text-xl font-black text-indigo-950 leading-snug">
              {questions[currentQ].text}
            </h2>
            <div className="flex flex-col gap-3 w-full">
              {questions[currentQ].options.map((opt) => (
                <button
                  key={opt.text}
                  onClick={() => handleAnswer(opt.personality)}
                  className="flex items-center gap-3 text-left px-4 py-3 rounded-2xl border-2 border-transparent bg-purple-50 hover:bg-purple-100 hover:border-purple-400 text-purple-900 font-bold text-sm transition-all cursor-pointer"
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* RESULT */}
        {screen === 'result' && winner && (
          <div className="flex flex-col items-center gap-5">
            <div className="text-5xl">{winner.emoji}</div>
            <div className="inline-block bg-purple-100 text-purple-600 text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
              Your Coffee Personality
            </div>
            <h2 className="text-3xl font-black text-indigo-950">{winner.name}</h2>
            <div className="w-full rounded-2xl overflow-hidden h-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={winner.image}
                alt={winner.coffee}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-black text-purple-600">{winner.coffee}</p>
              <p className="text-gray-400 text-sm mt-1">&ldquo;{winner.tagline}&rdquo;</p>
            </div>
            <button
              onClick={restart}
              className="mt-1 bg-purple-500 hover:bg-purple-600 text-white font-bold text-base px-8 py-3 rounded-full transition-colors cursor-pointer"
            >
              Take it again 🔄
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
