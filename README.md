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
| `img/screens/` | Реальные скриншоты новой вкладки ASTRA 1.2.3 (в зрачке — крошечный логотип ASTRA): `dark.png`, `light.png`, `amoled.png` (1400×900) |
| `img/og-astra.png`, `img/og-astra-en.png` | Картинки 1200×630 для Open Graph и Twitter Card, RU и EN |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Иконки ASTRA в стиле новой иконки приложения |
| `download/ASTRA-1.2.3-win-x64-setup.exe` | Установщик 1.2.3 для текущего пользователя, 50 329 821 байт |
| `download/ASTRA-1.2.3-win-x64-portable.zip` | Автономная сборка 1.2.3, 67 796 934 байт (профиль в `ASTRA-Data` рядом с `ASTRA.exe`) |
| `download/ASTRA-1.2.3-win-x64-lite.zip` | Лёгкая сборка 1.2.3, 1 542 357 байт (нужен .NET 8 Desktop Runtime) |
| `_headers` | CSP, HSTS, запрет фреймов, кеш и заголовки загрузок для Cloudflare Pages (GitHub Pages его игнорирует) |
| `_redirects` | Правила Cloudflare Pages: `/README.md` и `/sitemap.xml.template` → 301 на `/` |
| `robots.txt` | Индексация разрешена, указан `sitemap.xml` |
| `sitemap.xml`, `sitemap.xml.template` | Карта сайта и шаблон для другого домена |

## Данные релиза

Всё в `js/site.js`, объект `CONFIG`:

```js
version: "1.2.3",
repo: "https://github.com/pes74099-svg/ASTRA",
url: "download/ASTRA-1.2.3-win-x64-setup.exe",
sha256: "f1db197b75517a06a26b8fd6cf7771bdb741093e40f3a6e3d54847eac72f9445",
portable: "download/ASTRA-1.2.3-win-x64-portable.zip",
portableSha256: "9c21c09115c31558ab07a5cda107fac6d2db4d46d406669c7fcfdaec327a4f3f",
lite: "download/ASTRA-1.2.3-win-x64-lite.zip",
liteSha256: "4704523ce467a26c58d9799410d979093644bf5ca9196b82f5ddbe76bb2a7ced",
size: { ru: "около 48 МБ", en: "about 48 MB" }
```

Файлы в `download/` совпадают с ассетами релиза `https://github.com/pes74099-svg/ASTRA/releases/tag/v1.2.3` (сборка GitHub Actions). SHA-256 также лежит в `SHA256SUMS.txt` релиза. Сборки не подписаны сертификатом издателя, поэтому предупреждение SmartScreen на странице оставлено; подпись можно включить через секреты репозитория (см. `installer/SIGNING.md` в репозитории ASTRA).

### Как обновить релиз

1. Собрать новую версию ASTRA (или взять ассеты из GitHub Release) и положить новые файлы в `download/`, удалить старые.
2. Посчитать хеши: `Get-FileHash .\download\ASTRA-X.Y.Z-win-x64-setup.exe -Algorithm SHA256`, то же для `-portable.zip` и `-lite.zip`.
3. Обновить `CONFIG.version`, `CONFIG.url`, `CONFIG.sha256`, `CONFIG.portable`, `CONFIG.portableSha256`, `CONFIG.lite`, `CONFIG.liteSha256`, `CONFIG.size` в `js/site.js`.
4. Обновить статические запасные значения в `index.html`: `#dl`, `#ver`, `#sha`, `#psha`, `#lsha`, `#ver2`, команду `Get-FileHash`, шаги `s1`–`s3`, alt и подписи скриншотов, тексты шапки и FAQ.
5. Обновить `Content-Disposition` в `_headers` под новые имена файлов (setup, portable, lite).
6. Обновить блок «Что нового», скриншоты в `img/screens/`, картинки OG, иконки и `sitemap.xml`.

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

Архивы больше лимита Cloudflare Pages в 25 МБ на файл, поэтому основные загрузки (setup и portable) нужно выкладывать через GitHub Releases или R2, либо использовать GitHub Pages.

## Безопасность и доступность

- Строгий CSP в `_headers`: `default-src 'none'`, скрипты и стили только с этого сайта, `connect-src 'self'`, `frame-ancestors 'none'`.
- В разметке нет inline-стилей и inline-скриптов; `style-src-attr` не нужен.
- Шрифты, скриншоты, OG-картинки и архивы — с этого же домена. Запросов к Google Fonts, CDN и аналитике нет.
- Cookie и аналитики нет. Выбор языка хранится в `localStorage`.
- Есть skip-link, фокус-стили, `aria-pressed`, `aria-controls`, `aria-live`; скрытая верхняя панель получает `inert` и `aria-hidden`; интерактивные элементы на телефоне не меньше 44 px.
- Анимации — только `transform`/`opacity`; при `prefers-reduced-motion` вход отключён, снег рисуется статично и останавливается вне экрана и при скрытой вкладке.

## Проверки (20.12.2026)

- 243 автоматические проверки ASTRA (110 регрессионных + 62 по приватности и сети + 50 новых в v1.2 + 19 новых в v1.2.2 + 2 новые в v1.2.3 на ASCII-глаз и следование зрачка за курсором, изолированный офскрин-режим) — 243/243; сборка Release с `TreatWarningsAsErrors` — 0 предупреждений, 0 ошибок; smoke-тесты распакованных GitHub-ассетов portable, lite и установщика (включая полный цикл установки и удаления) — пройдены.
- SHA-256 файлов в `download/` совпадает с `CONFIG`, `SHA256SUMS.txt` и ассетами GitHub Release `v1.2.3`.
- RU/EN: ключи `data-i` и `data-aria` определены, meta и Open Graph обновляются, ссылки и изображения существуют.
- Макет проверен в headless-браузере на 1440×900, 1366×768 и 390×844: без горизонтальной прокрутки и ошибок консоли.

## Лицензии

Шрифт Onest — SIL Open Font License 1.1, текст в `fonts/OFL.txt`. Скриншоты, логотип, иконки и оформление — материалы проекта ASTRA.
