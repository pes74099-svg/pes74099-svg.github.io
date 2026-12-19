# ASTRA site

Статический лендинг браузера **ASTRA** для GitHub Pages: <https://pes74099-svg.github.io/>. Без сборки, без Node-рантайма в проде и без сторонних запросов. Исходник также подходит для Cloudflare Pages.

**Публикация:** репозиторий `pes74099-svg/pes74099-svg.github.io`, ветка `main`, корень сайта. GitHub Pages собирает его автоматически; `C:\orvyn-site` — локальная копия содержимого без `.git`.

## Что внутри

| Путь | Назначение |
|---|---|
| `index.html` | Главная страница, RU по умолчанию, EN переключается в шапке |
| `404.html` | Страница 404 в той же палитре |
| `css/site.css`, `css/animations.css` | Стили, локальные `@font-face` Onest и анимации |
| `js/site.js` | Язык, темы макета, скриншоты, снег, меню, копирование SHA-256 |
| `js/animations.js` | Появление блоков, параллакс, прогресс прокрутки (без inline-стилей) |
| `fonts/` | Onest woff2: кириллица и латиница, variable 400–700, лицензия OFL |
| `img/screens/` | Реальные скриншоты ASTRA 1.1.0: `dark.png`, `light.png`, `amoled.png` (1400×900) |
| `img/og-astra.png`, `img/og-astra-en.png` | Картинки 1200×630 для Open Graph и Twitter Card, RU и EN |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Иконки ASTRA |
| `download/ASTRA-1.1.0-win-x64-portable.zip` | Автономная сборка 1.1.0, 65 287 262 байт |
| `download/ASTRA-1.1.0-win-x64-lite.zip` | Лёгкая сборка 1.1.0, 1 278 750 байт (нужен .NET 8 Desktop Runtime) |
| `_headers` | CSP, HSTS, запрет фреймов, кеш и заголовки загрузок для Cloudflare Pages (GitHub Pages его игнорирует) |
| `_redirects` | Правила Cloudflare Pages: `/README.md` и `/sitemap.xml.template` → 301 на `/` |
| `robots.txt` | Индексация разрешена, указан `sitemap.xml` |
| `sitemap.xml`, `sitemap.xml.template` | Карта сайта и шаблон для другого домена |

## Данные релиза

Всё в `js/site.js`, объект `CONFIG`:

```js
version: "1.1.0",
repo: "https://github.com/pes74099-svg/ASTRA",
url: "download/ASTRA-1.1.0-win-x64-portable.zip",
sha256: "1765c5aaf7e4d5e6a8fb15a8a236c7d929f4131ce9b34b29272a22b66bec5ff3",
portable: "download/ASTRA-1.1.0-win-x64-lite.zip",
portableSha256: "3868dade08fd11758aaceb587c3b48853c65a5745b48dac1b667c4c8dce1d39a",
size: { ru: "около 62 МБ", en: "about 62 MB" }
```

Файлы в `download/` совпадают с ассетами релиза `https://github.com/pes74099-svg/ASTRA/releases/tag/v1.1.0`. SHA-256 также лежит в `SHA256SUMS.txt` релиза. Сборки не подписаны сертификатом издателя, поэтому предупреждение SmartScreen на странице оставлено.

### Как обновить релиз

1. Собрать новую версию ASTRA и положить новые ZIP в `download/`, удалить старые.
2. Посчитать хеши: `Get-FileHash .\download\ASTRA-X.Y.Z-win-x64-portable.zip -Algorithm SHA256` и для `-lite.zip`.
3. Обновить `CONFIG.version`, `CONFIG.url`, `CONFIG.sha256`, `CONFIG.portable`, `CONFIG.portableSha256`, `CONFIG.size` в `js/site.js`.
4. Обновить статические запасные значения в `index.html`: `#dl`, `#ver`, `#sha`, `#psha`, `#ver2`, команду `Get-FileHash`, шаг `s1`, alt и подписи скриншотов.
5. Обновить `Content-Disposition` в `_headers` под новые имена файлов.
6. Обновить блок «Что нового», скриншоты в `img/screens/`, картинки OG и `sitemap.xml`.

## Локальный просмотр

Простой статический сервер (заголовки `_headers` не применяются):

```powershell
python -m http.server 8099
```

Открыть `http://127.0.0.1:8099/`. Для проверки с заголовками Cloudflare Pages: `npx wrangler pages dev . --port 8099`.

Проверять на 1920×1080, 1366×768, 390×844 и с `prefers-reduced-motion`: горизонтальной прокрутки быть не должно, консоль без ошибок, внешних запросов нет.

## Cloudflare Pages (необязательно)

Проект статический: build command пустой, output directory — `/`. При прямом деплое:

```powershell
npx wrangler pages deploy . --project-name orvyn-browser
```

Архив 65 МБ больше лимита Cloudflare Pages в 25 МБ на файл, поэтому для Cloudflare Pages основной ZIP нужно выкладывать через GitHub Releases или R2, либо использовать GitHub Pages.

## Безопасность и доступность

- Строгий CSP в `_headers`: `default-src 'none'`, скрипты и стили только с этого сайта, `connect-src 'self'`, `frame-ancestors 'none'`.
- В разметке нет inline-стилей и inline-скриптов; `style-src-attr` не нужен.
- Шрифты, скриншоты, OG-картинки и архивы — с этого же домена. Запросов к Google Fonts, CDN и аналитике нет.
- Cookie и аналитики нет. Выбор языка хранится в `localStorage`.
- Есть skip-link, фокус-стили, `aria-pressed`, `aria-controls`, `aria-live`; скрытая верхняя панель получает `inert` и `aria-hidden`; интерактивные элементы на телефоне не меньше 44 px.
- Анимации — только `transform`/`opacity`; при `prefers-reduced-motion` вход отключён, снег рисуется статично и останавливается вне экрана и при скрытой вкладке.

## Проверки (19.12.2026)

- 172 автоматические проверки ASTRA (110 регрессионных + 62 новых, dev-сборка, изолированный офскрин-режим) — 172/172; офскрин-пробник базовых функций (F11, обновление без кэша) — 8/8; smoke распакованных `portable` и `lite` архивов — пройден.
- SHA-256 файлов в `download/` совпадает с `CONFIG` и ассетами GitHub Release `v1.1.0`.
- RU/EN: ключи `data-i` и `data-aria` определены, meta и Open Graph обновляются, ссылки и изображения существуют.
- Макет проверен в headless-браузере на 1440×900, 1366×768 и 390×844: без горизонтальной прокрутки и ошибок консоли.

## Лицензии

Шрифт Onest — SIL Open Font License 1.1, текст в `fonts/OFL.txt`. Скриншоты, логотип и оформление — материалы проекта ASTRA.
