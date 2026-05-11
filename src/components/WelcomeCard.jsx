import { ArrowRight, MapPin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import SocialLinks from './SocialLinks.jsx';

const facts = [
  'Меня зовут Асылжан',
  'Занимаюсь IT и развиваю свой продукт',
  'Люблю кофе, красивые места и спонтанные поездки',
  'Часто бываю в Шымкенте, Алматы и Астане',
];

export default function WelcomeCard({ onContinue }) {
  return (
    <section className="glass-card relative animate-[fadeIn_0.55s_ease-out] overflow-hidden p-5 sm:p-7">
      <div className="relative mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rosewood/55">flower.me</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-ink sm:text-5xl">Мадина, привет 🙂</h1>
        </div>
        <img
          src={profilePhoto}
          alt="Асылжан"
          className="h-24 w-24 rounded-2xl border border-white/90 object-cover shadow-button sm:h-28 sm:w-28"
        />
      </div>

      <div className="relative">
        <p className="text-[17px] leading-8 text-ink/82 sm:text-lg">
          Если ты это видишь, значит букет уже у тебя, Мадина 💐
        </p>
        <p className="mt-3 text-[17px] leading-8 text-ink/72 sm:text-lg">
          Просто написать “привет” показалось слишком банально. Поэтому я сделал маленький сайт —
          чтобы познакомиться чуть интереснее.
        </p>
      </div>

      <div className="relative my-7 rounded-2xl border border-white/75 bg-white/55 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-rosewood/80">
            <MapPin size={16} strokeWidth={1.8} />
            немного обо мне
          </div>
        </div>
        <ul className="space-y-3 text-[15px] leading-7 text-ink/82 sm:text-base">
          {facts.map((fact) => (
            <li key={fact} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative space-y-5">
        <SocialLinks iconOnly />
        <button className="primary-button" type="button" onClick={onContinue}>
          Продолжить
          <ArrowRight size={20} strokeWidth={1.8} />
        </button>
      </div>
    </section>
  );
}
