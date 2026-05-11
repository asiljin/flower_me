import { ArrowLeft, CalendarDays, Clock, Send } from 'lucide-react';

export default function DateStep({ date, time, onDateChange, onTimeChange, onSubmit, onBack, isSubmitting = false }) {
  return (
    <section className="glass-card animate-[slideUp_0.45s_ease-out] p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/65 text-ink/70 shadow-sm transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-[#ead2d8]"
          aria-label="Назад"
        >
          <ArrowLeft size={18} strokeWidth={1.9} />
        </button>
        <span className="inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-rosewood shadow-sm">
          почти готово
        </span>
      </div>

      <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">Когда тебе удобно?</h2>
      <p className="mt-3 text-[17px] leading-8 text-ink/75">
        Выбери удобные дату и время. Без давления — просто чтобы нам было проще договориться 🙂
      </p>

      <div className="mt-7 grid gap-4">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink/70">
            <CalendarDays size={18} strokeWidth={1.8} />
            Дата
          </span>
          <input
            type="date"
            value={date}
            onChange={(event) => onDateChange(event.target.value)}
            className="min-h-14 w-full rounded-full border border-white/80 bg-white/85 px-4 text-base font-semibold text-ink shadow-button outline-none transition focus:border-[#ff5f93]/30 focus:ring-4 focus:ring-[#ffc1d4]"
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink/70">
            <Clock size={18} strokeWidth={1.8} />
            Время
          </span>
          <input
            type="time"
            value={time}
            onChange={(event) => onTimeChange(event.target.value)}
            className="min-h-14 w-full rounded-full border border-white/80 bg-white/85 px-4 text-base font-semibold text-ink shadow-button outline-none transition focus:border-[#ff5f93]/30 focus:ring-4 focus:ring-[#ffc1d4]"
          />
        </label>
      </div>

      <button className="primary-button mt-6 disabled:cursor-not-allowed disabled:opacity-60" type="button" onClick={onSubmit} disabled={isSubmitting}>
        {isSubmitting ? 'Отправляю...' : 'Завершить'}
        <Send size={19} strokeWidth={1.8} />
      </button>
    </section>
  );
}
