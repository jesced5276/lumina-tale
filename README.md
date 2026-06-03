# Lumina Tale (Astro)

## Локально

```bash
npm install
npm run dev
```

## Перед публикацией

1. **`src/config/site.ts`** — Telegram, видео, соцсети
2. **`src/config/legal.ts`** — ФИО/ИП для политики ПДн
3. **`.env`** (на Netlify — Environment variables):
   - `TELEGRAM_BOT_TOKEN` — от @BotFather
   - `TELEGRAM_CHAT_ID` — ваш ID от @userinfobot

## Публикация (Netlify)

1. Репозиторий на GitHub → Import в Netlify
2. Build: `npm run build`, Publish: `dist`
3. Добавить env-переменные бота
4. Custom domain → `luminatale.studio`

Или: `npm run build` → папку `dist` на Netlify Drop (API формы работает только с env на Netlify).

## SEO

- `robots.txt`, sitemap (авто)
- Open Graph, Twitter Card, Schema.org
- Canonical URLs

## Видео

Файлы в `public/videos/` или YouTube ID в `src/config/site.ts`.
