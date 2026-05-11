# Как вывести flower.me в интернет

Есть два рабочих варианта.

## Вариант 1: Через Docker и открытый порт 80

Подходит, если у сервера есть публичный IP или можно сделать port forwarding на роутере.

На сервере:

```bash
cd ~/flowerme
docker compose up -d --build
```

Проверка на сервере:

```bash
curl http://127.0.0.1/health
```

Открыть в браузере:

```text
http://PUBLIC_IP
```

Если сервер дома за роутером:

1. Откройте настройки роутера.
2. Сделайте Port Forwarding:
   - внешний порт: `80`
   - внутренний IP: `192.168.1.102`
   - внутренний порт: `80`
   - протокол: `TCP`
3. Откройте firewall:

```bash
sudo ufw allow 80/tcp
```

## Вариант 2: Cloudflare Tunnel

Подходит, если нет белого IP или не хочется открывать порты.

Сайт в контейнере будет работать локально на сервере:

```bash
cd ~/flowerme
docker compose up -d --build
```

Потом установите cloudflared и создайте туннель:

```bash
cloudflared tunnel --url http://127.0.0.1:80
```

Cloudflare выдаст временную публичную ссылку вида:

```text
https://something.trycloudflare.com
```

Её можно сразу открыть с телефона.

Для постоянного домена лучше привязать домен к Cloudflare и создать named tunnel.

## Обновление сайта

С Windows заново отправить проект:

```powershell
tar --exclude=node_modules --exclude=dist -czf flowerme.tar.gz .
scp flowerme.tar.gz bottg-islam@192.168.1.102:~/
```

На сервере:

```bash
cd ~/flowerme
tar -xzf ~/flowerme.tar.gz -C ~/flowerme
docker compose up -d --build
```
