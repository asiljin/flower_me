import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distPath, 'index.html');

const app = express();
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';
const EMAIL_TO = process.env.EMAIL_TO || 'ab.akylbekov@gmail.com';

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'flower.me' });
});

function isSmtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function formatAnswers(data) {
  const answers = data.answers || {};

  return [
    'Новая анкета flower.me от Мадины',
    '',
    `Что выберешь: ${answers.drink || '-'}`,
    `Какая кухня ближе: ${answers.cuisine || '-'}`,
    `Комфортный формат: ${answers.format || '-'}`,
    `Не против встретиться: ${answers.meeting || '-'}`,
    '',
    `Дата: ${data.date || '-'}`,
    `Время: ${data.time || '-'}`,
    `Отправлено: ${data.submittedAt || '-'}`,
  ].join('\n');
}

app.post('/api/send-email', async (req, res) => {
  const formData = req.body;

  if (!isSmtpConfigured()) {
    console.log('SMTP credentials are not set. Email data:', formData);
    return res.json({ ok: true, skipped: true });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || 'true') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: EMAIL_TO,
    subject: 'Новая анкета flower.me от Мадины',
    text: formatAnswers(formData),
  });

  return res.json({ ok: true });
});

if (fs.existsSync(indexPath)) {
  app.use(express.static(distPath));

  app.get('*', (req, res) => {
    res.sendFile(indexPath);
  });
} else {
  app.get('/', (req, res) => {
    res.send('flower.me server is running. Build the frontend with `npm run build` to serve the site.');
  });
}

app.listen(PORT, HOST, () => {
  console.log(`flower.me server is running on http://${HOST}:${PORT}`);
});
