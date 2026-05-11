import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export default function QuestionStep({ question, current, total, selectedAnswer, onAnswer, onBack }) {
  const [runawayOffset, setRunawayOffset] = useState({ x: 0, y: 0 });

  const moveRunawayButton = () => {
    const direction = Math.random() > 0.5 ? 1 : -1;
    const x = direction * (36 + Math.round(Math.random() * 52));
    const y = -18 + Math.round(Math.random() * 38);

    setRunawayOffset({ x, y });
  };

  return (
    <section className="glass-card animate-[slideUp_0.45s_ease-out] p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/65 text-ink/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-[#ead2d8]"
          aria-label="Назад"
        >
          <ArrowLeft size={18} strokeWidth={1.9} />
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/60">
          <div
            className="h-full rounded-full bg-[#ff5f93] transition-all duration-500"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
        <span className="rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-rosewood shadow-sm">
          {current} / {total}
        </span>
      </div>

      <h2 className="mb-7 font-serif text-3xl leading-tight text-ink sm:text-4xl">
        {question.title}
      </h2>

      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const isRunaway = question.id === 'meeting' && option === 'Не сейчас';

          return (
            <button
              key={option}
              type="button"
              onClick={(event) => {
                if (isRunaway) {
                  event.preventDefault();
                  moveRunawayButton();
                  return;
                }

                onAnswer(option);
              }}
              onPointerEnter={isRunaway ? moveRunawayButton : undefined}
              onPointerDown={
                isRunaway
                  ? (event) => {
                      event.preventDefault();
                      moveRunawayButton();
                    }
                  : undefined
              }
              style={
                isRunaway
                  ? {
                      transform: `translate(${runawayOffset.x}px, ${runawayOffset.y}px)`,
                    }
                  : undefined
              }
              className={`group flex min-h-16 w-full items-center justify-between gap-4 rounded-full border px-5 py-4 text-left text-base font-bold shadow-button transition duration-300 focus:outline-none focus:ring-4 focus:ring-[#ffc1d4] ${
                isSelected
                  ? 'border-[#b95a72]/30 bg-[#b95a72] text-white'
                  : isRunaway
                    ? 'border-white/80 bg-white/55 text-ink/55 hover:bg-white/70'
                    : 'border-white/80 bg-white/85 text-ink hover:-translate-y-0.5 hover:bg-white'
              }`}
            >
              <span>{option}</span>
              <ChevronRight
                size={20}
                strokeWidth={1.8}
                className={isSelected ? 'text-white' : 'text-rosewood/60 transition group-hover:text-rosewood'}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
