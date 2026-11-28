# Klar C1

Личный тренер немецкого для учёбы в TU Wien и жизни в Вене: лексика по сферам (кибербезопасность, математика, IT, жизнь в Вене), уровни A1.1–A2.2, тексты с переводом при наведении, озвучка (Piper), интервальное повторение. Исходное задание: `prompt.txt`, методика: `docs/`.

Статический сайт (Next.js `output: 'export'`) на GitHub Pages. Сервера нет: прогресс хранится в `localStorage` браузера, перенос между устройствами — «Мой прогресс → Резервная копия» (JSON-файл).

## Запуск

Node.js 22.18+.

```sh
npm install
npm run dev        # http://localhost:3000
npm test && npm run typecheck
```

## Деплой

`git push` в `main` → GitHub Actions (`.github/workflows/pages.yml`) собирает `out/` с `NEXT_PUBLIC_BASE_PATH=/<repo>` и публикует на Pages.
Локальная проверка сборки: `NEXT_PUBLIC_BASE_PATH=/KlarC1 npm run build`, затем раздать папку так, чтобы `out/` открывался по `/KlarC1/`.

## Контент

Модули: `src/content/modules/<id>.ts` (+ `.icons.ts`), после добавления — `node scripts/gen-content-index.mjs`. Английский перевод курса — `src/content/i18n/en.json` (`scripts/i18n-merge.mjs`). Озвучка: `node --experimental-strip-types scripts/gen-audio.mjs --prune` (нужен Piper и голос de_DE-thorsten-high; ресурсоёмко).
