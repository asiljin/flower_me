import { ArrowLeft, Heart, RotateCcw } from 'lucide-react';
import SocialLinks from './SocialLinks.jsx';

export default function FinalScreen({ onRestart, onBack }) {
  return (
    <section className="glass-card animate-[fadeIn_0.55s_ease-out] p-5 text-center sm:p-7">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/65 text-ink/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-[#ead2d8]"
        aria-label="Назад"
      >
        <ArrowLeft size={18} strokeWidth={1.9} />
      </button>

      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#b95a72] text-white shadow-button">
        <Heart size={24} strokeWidth={1.7} />
      </div>

      <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Спасибо, Мадина 🙂</h2>
      <p className="mx-auto mt-4 max-w-sm text-[17px] leading-8 text-ink/75">
        Если ты выбрала дату — я всё увижу.
        <br />
        А если захочешь написать сама, кнопки ниже 🙂
      </p>

      <div className="mt-8">
        <SocialLinks iconOnly />
      </div>

      <button className="soft-button mt-5" type="button" onClick={onRestart}>
        <RotateCcw size={19} strokeWidth={1.8} />
        Пройти заново
      </button>
    </section>
  );
}
