# flower.me

Романтичный одностраничный сайт-визитка на React + Vite + Tailwind CSS.

## Запуск проекта

```bash
npm install
npm run dev
```

Для отправки ответов на почту по SMTP откройте второй терминал и запустите:

```bash
npm run server
```

Для production-сборки:

```bash
npm run build
```

## Telegram Bot

В файле `src/App.jsx` найдите переменные:

```js
const TELEGRAM_BOT_TOKEN = 'PASTE_TOKEN_HERE';
const TELEGRAM_CHAT_ID = 'PASTE_CHAT_ID_HERE';
```

Вставьте token вашего Telegram Bot вместо `PASTE_TOKEN_HERE`.
Вставьте chat id вместо `PASTE_CHAT_ID_HERE`.

Если token или chat id не заполнены, форма не покажет ошибку, а данные будут выведены в `console.log`.

## Email по SMTP

Ответы отправляются на `ab.akylbekov@gmail.com` через небольшой Node-сервер в `server/index.js`.

1. Создайте файл `.env` в корне проекта.
2. Скопируйте в него значения из `.env.example`.
3. Заполните SMTP-данные.

Пример для Gmail:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
EMAIL_FROM=your_email@gmail.com
EMAIL_TO=ab.akylbekov@gmail.com
```

Для Gmail нужен app password, обычный пароль от аккаунта не подойдет.

Если SMTP-данные не заполнены, сервер не покажет ошибку пользователю, а выведет данные формы в консоль.

## Ссылки на соцсети

В файле `src/components/SocialLinks.jsx` замените временные ссылки:

```js
https://wa.me/77000000000
https://t.me/username
https://instagram.com/username
```

на ваши реальные WhatsApp, Telegram и Instagram.

## Фото

Фото на первом экране лежит в `src/assets/profile.svg`.
Чтобы поставить реальное фото, замените этот файл на своё изображение или положите рядом `profile.jpg` / `profile.png` и обновите импорт в `src/components/WelcomeCard.jsx`.

## Где сохраняются ответы

Все ответы, дата и время сохраняются в `localStorage` браузера под ключом `flower.me.answers`.
