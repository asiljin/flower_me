# Деплой flower.me на сервер

## 1. Подключиться к серверу

```bash
ssh bottg-islam@192.168.1.102
```

## 2. Установить Node.js

Проверьте версию:

```bash
node -v
npm -v
```

Если Node.js нет, для Ubuntu/Debian:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

## 3. Скопировать проект на сервер

С Windows из папки проекта:

```powershell
scp -r . bottg-islam@192.168.1.102:~/flowerme
```

## 4. Настроить `.env`

На сервере:

```bash
cd ~/flowerme
nano .env
```

Нужные переменные:

```env
PORT=3001
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
EMAIL_FROM=your_email@gmail.com
EMAIL_TO=ab.akylbekov@gmail.com
```

## 5. Собрать и запустить

```bash
cd ~/flowerme
npm install
npm run build
npm start
```

После этого сайт будет доступен по:

```text
http://192.168.1.102:3001
```

## 6. Запуск в фоне через PM2

```bash
sudo npm install -g pm2
pm2 start server/index.js --name flowerme
pm2 save
pm2 startup
```

После изменений:

```bash
pm2 restart flowerme
```
