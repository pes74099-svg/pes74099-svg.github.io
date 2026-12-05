# ORVYN site

Статический лендинг ORVYN для Cloudflare Pages. Без сборки, без Node-рантайма в проде, без сторонних запросов.

**Статус:** всё лежит локально в `C:\orvyn-site`. Публикации, push и настройки домена не выполнялись.

## Что внутри

| Путь | Назначение |
|---|---|
| `index.html` | Главная страница, RU по умолчанию, EN переключается в шапке |
| `404.html` | Страница 404 в той же палитре |
| `css/site.css` | Все стили и локальные `@font-face` Onest |
| `js/site.js` | Язык, темы, скриншоты, снег, меню, копирование SHA-256 |
| `fonts/` | Onest woff2: кириллица и латиница, variable 400–700, лицензия OFL |
| `img/screens/` | Реальные скриншоты ORVYN 1.3.2: dark, light, amoled, по два размера |
| `img/og-orvyn.png`, `img/og-orvyn-en.png` | Картинки 1200×630 для Open Graph и Twitter Card, RU и EN |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Иконки |
| `download/OrvynSetup-1.3.2.exe` | Установщик 1.3.2, 10 818 048 байт |
| `download/ORVYN-1.3.2.zip` | Портативная сборка 1.3.2, 10 954 012 байт |
| `_headers` | CSP, HSTS, запрет фреймов, кеш, заголовки для установщика и архива |
| `_redirects` | Закрывает `/README.md` и шаблон sitemap от публичной выдачи |
| `robots.txt` | Индексация разрешена; sitemap добавить после домена |
| `sitemap.xml.template` | Шаблон карты сайта, требует реального домена |

`index.new.html` и `index.pre-aria.html` — старые локальные копии, вынесены из папки деплоя в `D:\build\qa\site\legacy`.

## Локальный просмотр

Правильный вариант, с заголовками из `_headers`:

```powershell
cd C:\orvyn-site
npx wrangler pages dev . --port 8099
```

Открыть `http://127.0.0.1:8099/`.

Простой статический сервер тоже подойдёт для визуальной проверки, но он **не применит** `_headers`, поэтому CSP и HSTS не будут проверены:

```powershell
cd C:\orvyn-site
python -m http.server 8099
```

Проверять на 1920×1080, 1366×768, 390×844 и с включённым `prefers-reduced-motion`. Горизонтальной прокрутки быть не должно.

## Данные релиза

Всё в `js/site.js`, объект `CONFIG`:

```js
version: "1.3.2",
repo: "https://github.com/pes74099-svg/ORVYN",
url: "download/OrvynSetup-1.3.2.exe",
sha256: "ae6e906f92464b1bf779c3c4722081ffc3446a7d771dfce5e8e86530475986a5",
portable: "download/ORVYN-1.3.2.zip",
portableSha256: "0a6a888ca1998b3e17657f79423bd3b65b12966d333748bfdedc4b07cfd3c35d",
size: { ru: "около 10 МБ", en: "about 10 MB" }
```

SHA-256 совпадает с файлом в `download/` и с `SHA256.txt` из релизного архива. Установщик не подписан, поэтому предупреждение SmartScreen на странице оставлено.

**Важно:** релиз 1.3.2 опубликован на GitHub: `https://github.com/pes74099-svg/ORVYN/releases/tag/v1.3.2`. Сайт отдаёт тот же установщик из `download/`.

### Как обновить установщик

1. Положить новый файл в `download/` и удалить старый.
2. Посчитать хеш: `Get-FileHash .\download\OrvynSetup-X.Y.Z.exe -Algorithm SHA256`.
3. Обновить `CONFIG.version`, `CONFIG.url`, `CONFIG.sha256`, `CONFIG.portable`, `CONFIG.portableSha256`, `CONFIG.size` в `js/site.js`.
4. Обновить статические запасные значения в `index.html`: ссылку `#dl`, текст `#ver`, хеш `#sha`, `#ver2`, команду `Get-FileHash` и шаг `s1`.
5. Обновить `Content-Disposition` в `_headers` под новые имена файлов (установщик и архив).
6. Обновить блок «Что нового» и скриншоты, если интерфейс изменился.

## Cloudflare Pages

Проект статический: **нет** build command, **нет** Functions, **нет** переменных окружения. Output directory — корень проекта.

### Вариант 1: через Git

1. Залить содержимое `C:\orvyn-site` в отдельный репозиторий (не в `C:\orbit`).
2. В Cloudflare Dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Выбрать репозиторий, branch `main`.
4. Build command оставить пустым, output directory — `/`.
5. Save and Deploy.

### Вариант 2: прямой upload

```powershell
cd C:\orvyn-site
npx wrangler pages deploy . --project-name orvyn-browser
```

Wrangler попросит войти в Cloudflare. Установщик 10,8 МБ и архив 11,0 МБ меньше лимита Cloudflare Pages в 25 МБ на файл.

После деплоя проверить:

- `https://<project>.pages.dev/` открывается, шрифт Onest локальный.
- `https://<project>.pages.dev/download/OrvynSetup-1.3.2.exe` скачивается, размер и SHA-256 совпадают.
- `https://<project>.pages.dev/404.html` и несуществующий адрес отдают 404.
- В консоли нет ошибок CSP, сторонних запросов нет.
- `_headers` применились: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `Content-Disposition` у установщика и архива.
- `/README.md` и `/sitemap.xml.template` отдают 301 на `/` по `_redirects`.

## Домен

Домен и DNS не настраивались. Порядок, когда домен будет:

1. Добавить домен в Cloudflare (**Add a site**), сменить NS у регистратора на выданные Cloudflare, дождаться статуса Active.
2. В проекте Pages: **Custom domains → Set up a custom domain**.
3. Добавить основной домен, например `orvyn.example`, и `www.orvyn.example`.
4. Если домен уже в Cloudflare, CNAME-записи создадутся сами. Если DNS внешний: `www` → CNAME на `<project>.pages.dev`; apex-домен — через CNAME flattening или перенос NS в Cloudflare.
5. Выбрать один канонический адрес: либо `https://orvyn.example`, либо `https://www.orvyn.example`. Второй — 301-редирект через **Rules → Redirect Rules**.
6. HTTPS Cloudflare включает сам. После проверки HTTPS включить **Always Use HTTPS**. HSTS уже отдаётся заголовком; не включать HSTS до того, как HTTPS заработал.
7. После домена обновить в `index.html`:
   - добавить `rel="canonical"` с абсолютным URL;
   - `og:image` и `twitter:image` — абсолютный URL вида `https://orvyn.example/img/og-orvyn.png`;
   - при желании добавить `og:url`.
8. Скопировать `sitemap.xml.template` в `sitemap.xml`, заменить `__SITE_URL__` на домен, добавить строку `Sitemap:` в `robots.txt`.
9. Проверить `https://orvyn.example/robots.txt` и `https://orvyn.example/sitemap.xml`.

Пока домена нет, `og:image` и `canonical` относительные: это работает не во всех соцсетях, поэтому перед публикацией их нужно сделать абсолютными.

## Безопасность и приватность

- Строгий CSP: `default-src 'none'`, скрипты и стили только с этого сайта, `connect-src 'self'` (без сторонних хостов), `frame-ancestors 'none'`.
- В разметке нет inline-стилей и inline-скриптов; `style-src-attr` не нужен.
- Шрифты, скриншоты и установщик — с этого же домена. Запросов к Google Fonts, CDN и аналитике нет.
- Cookie и аналитики нет. Выбор языка хранится в `localStorage`.
- Установщик отдаётся с `Content-Disposition: attachment` и `application/octet-stream`.
- CSP не ослаблять ради удобства. Если понадобится inline-стиль, лучше добавить класс, а не `'unsafe-inline'`.

## Доступность

- Есть skip-link, фокус-стили, `aria-pressed` у переключателей, `aria-controls` у кнопок скриншотов, `aria-live` у подписи.
- Скрытая верхняя панель получает `inert` и `aria-hidden`.
- Анимации — только `transform`/`opacity`; при `prefers-reduced-motion` вход отключён, снег рисуется статично.
- Снег останавливается вне экрана и при скрытой вкладке.
- Все интерактивные элементы на телефоне не меньше 44 px.

## Проверки (05.12.2026)

- Lighthouse на локальном сервере с CSP: performance 100, accessibility 100, best practices 100, SEO 100.
- Playwright: 1920×1080, 390×844, 320×844; горизонтальной прокрутки нет, консоль без ошибок, запросы только на локальный сервер.
- RU/EN: язык, meta, Open Graph, alt и подписи скриншотов обновляются; CSP не блокирует шрифты, стили и скрипт.
- Установщик: 10 818 048 байт, SHA-256 совпадает с `CONFIG.sha256`.
- Портативный архив: 10 954 012 байт, SHA-256 совпадает с `CONFIG.portableSha256`.

## Что осталось внешним

- **Домен** — нужен ваш домен и доступ к Cloudflare; в репозитории только инструкция.
- **Отзывы** — нет бэкенда, D1/Turnstile и реальных отзывов; фейковые не добавлялись.
- **Бенчмарк памяти** — `CONFIG.bench` пуст; цифры не выдумывались, секция скрыта.
- **Подпись установщика** — сертификата издателя нет, SmartScreen предупреждает; это написано на странице.

## Лицензии

Шрифт Onest — SIL Open Font License 1.1, текст в `fonts/OFL.txt`. Скриншоты и логотип — материалы проекта ORVYN.
