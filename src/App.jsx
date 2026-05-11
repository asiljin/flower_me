import { useEffect, useMemo, useRef, useState } from 'react';
import DateStep from './components/DateStep.jsx';
import FinalScreen from './components/FinalScreen.jsx';
import QuestionStep from './components/QuestionStep.jsx';
import WelcomeCard from './components/WelcomeCard.jsx';
import { questions } from './data/questions.js';

const TELEGRAM_BOT_TOKEN = "PASTE_TOKEN_HERE";
const TELEGRAM_CHAT_ID = "PASTE_CHAT_ID_HERE";
const EMAIL_API_URL = '/api/send-email';
const STORAGE_KEY = 'flower.me.answers';

const initialForm = {
  answers: {},
  date: '',
  time: '',
  submittedAt: '',
};

const backgroundItems = [
  { value: '🐱', className: 'floating-cat left-6 top-10 text-4xl opacity-15' },
  { value: '🐾', className: 'floating-cat bottom-20 right-8 text-3xl opacity-15 [animation-delay:1.4s]' },
  { value: '·', className: 'floating-heart right-[12%] top-[24%] text-6xl text-[#d96789] opacity-20' },
  { value: '·', className: 'floating-heart bottom-10 left-[18%] text-5xl text-[#d96789] opacity-15 [animation-delay:1.8s]' },
];

function getSavedForm() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialForm, ...JSON.parse(saved) } : initialForm;
  } catch {
    return initialForm;
  }
}

function shouldAskForDate(meetingAnswer) {
  return Boolean(meetingAnswer?.includes('можно кофе') || meetingAnswer?.includes('можно ужин'));
}

function formatTelegramMessage(data) {
  const lines = [
    'Новая анкета flower.me',
    '',
    ...questions.map((question) => `${question.title} ${data.answers[question.id] || '-'}`),
    '',
    `Дата: ${data.date || '-'}`,
    `Время: ${data.time || '-'}`,
    `Отправлено: ${data.submittedAt}`,
  ];

  return lines.join('\n');
}

async function sendToTelegram(data) {
  const isTokenFilled = TELEGRAM_BOT_TOKEN && TELEGRAM_BOT_TOKEN !== 'PASTE_TOKEN_HERE';
  const isChatFilled = TELEGRAM_CHAT_ID && TELEGRAM_CHAT_ID !== 'PASTE_CHAT_ID_HERE';

  if (!isTokenFilled || !isChatFilled) {
    console.log('Telegram credentials are not set. Form data:', data);
    return;
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: formatTelegramMessage(data),
    }),
  });
}

async function sendToEmail(data) {
  const response = await fetch(EMAIL_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Email request failed');
  }
}

export default function App() {
  const [form, setForm] = useState(getSavedForm);
  const [screen, setScreen] = useState(form.submittedAt ? 'final' : 'welcome');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const currentQuestion = questions[questionIndex];
  const needsDate = useMemo(() => shouldAskForDate(form.answers.meeting), [form.answers.meeting]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  const updateForm = (nextValue) => {
    setForm((current) => {
      const nextForm = typeof nextValue === 'function' ? nextValue(current) : nextValue;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextForm));
      return nextForm;
    });
  };

  const finishForm = async (formToSubmit = form) => {
    if (isSubmittingRef.current || formToSubmit.submittedAt) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    const completedForm = {
      ...formToSubmit,
      submittedAt: new Date().toLocaleString('ru-RU', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    updateForm(completedForm);
    setScreen('final');

    try {
      await sendToTelegram(completedForm);
    } catch (error) {
      console.error('Telegram send failed:', error);
    }

    try {
      await sendToEmail(completedForm);
    } catch (error) {
      console.error('Email send failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const restartForm = () => {
    isSubmittingRef.current = false;
    setIsSubmitting(false);
    localStorage.removeItem(STORAGE_KEY);
    setForm(initialForm);
    setQuestionIndex(0);
    setScreen('welcome');
  };

  const goBack = () => {
    if (screen === 'questions') {
      if (questionIndex === 0) {
        setScreen('welcome');
        return;
      }

      setQuestionIndex((index) => Math.max(0, index - 1));
      return;
    }

    if (screen === 'date') {
      setQuestionIndex(questions.length - 1);
      setScreen('questions');
      return;
    }

    if (screen === 'final') {
      setScreen(shouldAskForDate(form.answers.meeting) ? 'date' : 'questions');
      setQuestionIndex(questions.length - 1);
    }
  };

  const handleAnswer = (answer) => {
    const nextForm = {
      ...form,
      answers: {
        ...form.answers,
        [currentQuestion.id]: answer,
      },
    };

    updateForm(nextForm);

    if (questionIndex < questions.length - 1) {
      window.setTimeout(() => setQuestionIndex((index) => index + 1), 170);
      return;
    }

    if (shouldAskForDate(answer)) {
      window.setTimeout(() => setScreen('date'), 170);
      return;
    }

    window.setTimeout(() => finishForm(nextForm), 170);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#fbf4f1_0%,#f5e8e8_48%,#efe4df_100%)] px-4 py-6 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.7),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(255,255,255,0.42),transparent_26%)]" />
      <div className="animated-bg-wash pointer-events-none absolute inset-0" />
      <div className="animated-bg-shine pointer-events-none absolute -inset-x-24 top-0 h-full" />
      {backgroundItems.map((item, index) => (
        <span key={`${item.value}-${index}`} className={item.className} aria-hidden="true">
          {item.value}
        </span>
      ))}
      <div className="relative mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-xl items-center">
        <div className="w-full">
          {screen === 'welcome' && <WelcomeCard onContinue={() => setScreen('questions')} />}

          {screen === 'questions' && (
            <QuestionStep
              question={currentQuestion}
              current={questionIndex + 1}
              total={questions.length}
              selectedAnswer={form.answers[currentQuestion.id]}
              onAnswer={handleAnswer}
              onBack={goBack}
            />
          )}

          {screen === 'date' && (
            <DateStep
              date={form.date}
              time={form.time}
              onDateChange={(date) => updateForm((current) => ({ ...current, date }))}
              onTimeChange={(time) => updateForm((current) => ({ ...current, time }))}
              onSubmit={() => finishForm(form)}
              onBack={goBack}
              isSubmitting={isSubmitting}
            />
          )}

          {screen === 'final' && <FinalScreen onRestart={restartForm} onBack={goBack} />}

          {screen !== 'welcome' && screen !== 'final' && (
            <p className="mt-5 text-center text-sm font-medium text-ink/50">
              {needsDate ? 'Можно выбрать дату после вопросов.' : 'Ответы сохраняются автоматически.'}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
