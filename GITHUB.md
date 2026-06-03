# GitHub — 2 минуты

Репозиторий уже закоммичен локально. Осталось войти в GitHub и отправить код.

## 1. Вход в GitHub (один раз)

В терминале в папке `d:\Portfolio`:

```powershell
gh auth login
```

Выберите: **GitHub.com** → **HTTPS** → **Login with a web browser** → скопируйте код.

## 2. Создать репозиторий и отправить код

```powershell
cd d:\Portfolio
git branch -M main
gh repo create lumina-tale --public --source=. --remote=origin --push
```

Готово. Сайт будет на: `https://ВАШ_ЛОГИН.github.io/lumina-tale/` (если включите Pages)  
или подключите репозиторий к **Netlify** (рекомендуется).

## 3. Netlify (форма в Telegram)

1. [app.netlify.com](https://app.netlify.com) → Add new site → Import from Git → выберите `lumina-tale`
2. Build: `npm run build`, Publish: `dist`
3. **Site settings → Environment variables** — добавьте:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`

(те же значения, что в локальном `.env` — файл в Git не попадает)

## Без gh

Создайте пустой репозиторий `lumina-tale` на github.com, затем:

```powershell
git remote add origin https://github.com/ВАШ_ЛОГИН/lumina-tale.git
git branch -M main
git push -u origin main
```
