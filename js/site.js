/* Данные релиза 1.2.1 */
const CONFIG = {
  version: "1.2.1",
  repo: "https://github.com/pes74099-svg/ASTRA",
  url: "download/ASTRA-1.2.1-win-x64-setup.exe",
  sha256: "bbb2eac0d3800b31fa25041b3dbe17ad52ef665b435755e250f523ba1e55af0d",
  portable: "download/ASTRA-1.2.1-win-x64-portable.zip",
  portableSha256: "2e7980ab40d39fa68dbb86a831115f986a41cd1f3362f5c63768708a22c41c35",
  lite: "download/ASTRA-1.2.1-win-x64-lite.zip",
  liteSha256: "deefc9d4baff23a2131f671cbbbd7855844bcad26cc40235309b394874605a18",
  size: { ru: "около 48 МБ", en: "about 48 MB" },
  bench: null  /* только реальные замеры: {unit:"МБ", note:{ru:"...",en:"..."}, rows:[{name:"ASTRA",v:0},{name:"Chrome",v:0},{name:"Firefox",v:0}]} */
};

document.querySelectorAll("[data-dl]").forEach(a => { if (a.id === "dl") a.href = CONFIG.url; });
document.getElementById("portable").href = CONFIG.portable;
document.getElementById("psha").textContent = CONFIG.portableSha256;
document.getElementById("lite").href = CONFIG.lite;
document.getElementById("lsha").textContent = CONFIG.liteSha256;
document.getElementById("gith").href = CONFIG.repo;
document.getElementById("bugs").href = CONFIG.repo + "/issues";
const TXT = {
 ru:{title:"ASTRA: спокойный браузер для Windows",lang:"Язык",menu:"Меню",mock:"Окно браузера ASTRA с новой вкладкой",theme:"Тема окна",desc:"ASTRA — браузер для Windows на C# / .NET 8, WPF и WebView2. Живая новая вкладка со звёздным полем и ASCII-глазом, три темы, вкладки-острова, рабочие пространства, менеджер скриптов, режим «только HTTPS», очистка при выходе и портативный профиль.",
  nav:"Скачать",h1:"Спокойный браузер. Живая новая вкладка.",lead:"ASTRA — браузер для Windows на C# / .NET 8, WPF и WebView2. Звёздное поле, ASCII-глаз, три темы, вкладки-острова, рабочие пространства, менеджер пользовательских скриптов, режим «только HTTPS», очистка при выходе и портативный профиль.",
  btn:"Скачать для Windows",req:"Windows 10 и 11, 64-бит",newtab:"Новая вкладка",search:"Поиск или адрес сайта",dark:"Тёмная",light:"Светлая",snow:"Снег",
  r1h:"Живая новая вкладка",r1p:"Звёздное поле, ASCII-глаз с крошечным едва заметным логотипом ASTRA в зрачке, часы, поиск и плитки сайтов. Снег и частицы можно выключить, а тема и акцент меняются на лету.",
  r2h:"Три темы и десять акцентов",r2p:"Тёмный графит, светлая и AMOLED. Латунь, кость, терракота, шалфей и ещё пять акцентов — под любое настроение.",
  r3h:"Вкладки-острова и рабочие пространства",r3p:"Цветные группы вкладок, вертикальная панель, превью при наведении, разделённый экран и именованные наборы вкладок для разных занятий.",
  r4h:"Чтение, перевод и печать",r4p:"Режим чтения, список «Читать позже», озвучка, перевод, скорость видео, мини-плеер, QR-код, снимки страницы и области, PDF, MHTML, печать (Ctrl+P), обновление без кэша (Ctrl+Shift+R) и полноэкранный режим (F11).",
  r5h:"Скрипты и пароли",r5p:"Каталог пользовательских скриптов Greasy Fork с показом прав, собственный редактор и хранилище паролей с защитой локальным ключом.",
  r6h:"Три сборки и импорт данных",r6p:"Установщик для текущего пользователя, автономный архив или лёгкая версия с .NET 8 Desktop Runtime. Импорт закладок, истории и паролей из других браузеров и очистка данных по категориям.",
  r7h:"Приватность и сеть",r7p:"Режим «только HTTPS» с исключением для localhost, сигналы Global Privacy Control и Do Not Track, скрытие cookie-баннеров, блокировка ping-маяков и sendBeacon, лимитер скорости сети, энергосбережение, постоянное «без звука» для сайта, очистка при выходе, менеджер данных сайтов и семь кнопок быстрого доступа у адресной строки.",
  lh:"Как выглядит ASTRA",lp:"Настоящие окна ASTRA 1.2.1: одна новая вкладка в трёх темах.",shottheme:"Тема скриншота",
  capdark:"ASTRA 1.2.1, новая вкладка. Тёмная тема.",caplight:"ASTRA 1.2.1, новая вкладка. Светлая тема.",capamoled:"ASTRA 1.2.1, новая вкладка. AMOLED.",
  altdark:"Окно ASTRA 1.2.1 с новой вкладкой в тёмной теме",altlight:"Окно ASTRA 1.2.1 с новой вкладкой в светлой теме",altamoled:"Окно ASTRA 1.2.1 с новой вкладкой в теме AMOLED",
  nh:"Что нового",nd:"19 декабря 2026",n1:"Версия 1.2.1: в зрачке ASCII-глаза появился крошечный логотип ASTRA — четырёхлучевая звезда с тонкой орбитой и едва заметным свечением, которое почти не видно и мягко пульсирует.",n2:"Версия 1.2: очистка при выходе (cookies и данные сайтов, кэш, история), менеджер данных сайтов с поиском и выборочной очисткой, индикатор звука вкладок и умный омнибокс.",n3:"Портативный профиль: файл portable.flag рядом с ASTRA.exe переносит данные в папку ASTRA-Data. Усыплённые вкладки переходят в экономичный режим памяти WebView2, а новая иконка освежает облик приложения.",n4:"Защита от аварийного завершения (FailFast) при освобождении WebView2, установщик для текущего пользователя без прав администратора и автоматическая сборка релизов в GitHub Actions — 222 автоматические проверки.",nw:"Что нового",
  skip:"Перейти к содержимому",ogalt:"Окно браузера ASTRA с новой вкладкой в тёмной теме",ogimg:"https://pes74099-svg.github.io/img/og-astra.png",
  gh:"Скачать ASTRA",hl:"Контрольная сумма SHA-256 установщика",portable:"Автономный архив (ZIP)",portablenote:"— около 65 МБ; .NET 8 уже внутри. Распакуйте в любую папку и запустите ASTRA.exe — профиль будет храниться в папке ASTRA-Data рядом с программой.",phash:"SHA-256 автономного архива",lite:"Лёгкая сборка (ZIP)",litenote:"— около 1,5 МБ; нужен установленный .NET 8 Desktop Runtime (x64).",lshash:"SHA-256 лёгкой сборки",lite:"Лёгкая сборка (ZIP)",litenote:"— около 1,5 МБ; нужен установленный .NET 8 Desktop Runtime (x64).",lshash:"SHA-256 лёгкой сборки",
  warn:"Сборки пока не подписаны сертификатом издателя, поэтому Windows SmartScreen может предупредить при запуске установщика или программы. Сверьте SHA-256 с результатом команды: если суммы совпадают, файл не изменён. Для работы нужен Microsoft Edge WebView2 Runtime — обычно он уже установлен в Windows 11 и большинстве Windows 10.",
  copy:"Скопировать",copied:"Скопировано",failed:"Не удалось",ver:"Версия",soon:"Появится вместе с релизом",
  s1:"Скачайте установщик ASTRA-1.2.1-win-x64-setup.exe кнопкой выше.",s2:"По желанию сверьте SHA-256 командой ниже.",s3:"Запустите установщик: ASTRA встанет для текущего пользователя без прав администратора, с ярлыками и удалением через «Приложения».",
  fh:"Вопросы",q1:"На чём работает ASTRA?",a1:"Интерфейс написан на C# / .NET 8 и WPF, страницы показывает Microsoft Edge WebView2 (Chromium). В сборке нет Electron и внешних CDN.",
  q2:"Почему Windows предупреждает при запуске?",a2:"Файлы пока не подписаны сертификатом издателя. Сверьте SHA-256 установщика или архива: если сумма совпадает, файл не изменён.",
  q3:"Какая сборка мне нужна?",a3:"Установщик (около 48 МБ) ставит ASTRA для текущего пользователя с ярлыками и удалением. Автономный архив (около 65 МБ) уже содержит .NET 8 и запускается сразу. Лёгкой сборке (около 1,5 МБ) нужен установленный .NET 8 Desktop Runtime (x64). Во всех случаях нужен WebView2 Runtime.",
  q4:"Где хранятся мои данные?",a4:"Настройки, закладки, история, пароли и сессии лежат локально в %APPDATA%\\ASTRA (или в папке ASTRA-Data рядом с ASTRA.exe, если рядом лежит portable.flag). Встроенной телеметрии нет; сетевые запросы идут только при использовании поиска, перевода, фавиконок, каталога скриптов и открытых вами сайтов. В режиме «только HTTPS» внешние http-переходы поднимаются до https, а при включённых сигналах приватности к запросам добавляются заголовки Sec-GPC и DNT.",
  q5:"Как сообщить об ошибке?",a5:"Откройте обращение в разделе Issues репозитория на GitHub — ссылка внизу страницы.",
  q6:"Что случилось с ORVYN?",a6:"Прежний браузер на Rust остаётся доступен как ASTRA Classic в отдельном репозитории ORVYN. ASTRA — новая реализация на C# / .NET 8, WPF и WebView2.",
  t1:"Условия использования",ta:"ASTRA распространяется бесплатно и как есть, без гарантий. Автор не отвечает за потерю данных и другой ущерб от использования программы. Пользовательские скрипты написаны третьими лицами: устанавливая скрипт, вы сами решаете, доверять ли ему.",
  p1:"Политика данных",pa:"Сайт не использует cookie и аналитику; шрифт Onest загружается с этого сайта, а выбор языка хранится только в вашем браузере. Сам браузер ASTRA хранит профиль локально в %APPDATA%\\ASTRA (или в ASTRA-Data рядом с ASTRA.exe в портативном режиме) и не содержит встроенной телеметрии. Для перевода, фавиконок и каталога скриптов он обращается к соответствующим интернет-сервисам только при использовании этих функций.",
  gith:"GitHub",bugs:"Сообщить об ошибке",classic:"ASTRA Classic (ORVYN)",
  doc:"Так выглядит обычная страница внутри ASTRA.",mf:"Возможности",ml:"Условия и политика данных",bh:"Расход памяти"},
 en:{title:"ASTRA: a calm browser for Windows",lang:"Language",menu:"Menu",mock:"ASTRA browser window with a new tab",theme:"Window theme",desc:"ASTRA is a Windows browser built with C# / .NET 8, WPF and WebView2. A living new tab with a starfield and ASCII eye, three themes, tab islands, workspaces, a userscript manager, HTTPS-only mode, clear on exit and a portable profile.",
  nav:"Download",h1:"A calm browser. A living new tab.",lead:"ASTRA is a Windows browser built with C# / .NET 8, WPF and WebView2. A starfield, ASCII eye, three themes, tab islands, workspaces, a userscript manager, HTTPS-only mode, clear on exit and a portable profile.",
  btn:"Download for Windows",req:"Windows 10 & 11, 64-bit",newtab:"New tab",search:"Search or enter address",dark:"Dark",light:"Light",snow:"Snow",
  r1h:"A living new tab",r1p:"A starfield, ASCII eye with a tiny, barely visible ASTRA logo in its pupil, clock, search and site tiles. Snow and particles can be turned off, and the theme and accent change instantly.",
  r2h:"Three themes and ten accents",r2p:"Dark graphite, light and AMOLED. Brass, bone, terracotta, sage and five more accents for any mood.",
  r3h:"Tab islands and workspaces",r3p:"Colour tab groups, a vertical sidebar, hover previews, split screen and named tab sets for different activities.",
  r4h:"Reading, translation and printing",r4p:"Reader mode, a Read Later list, read aloud, translation, video speed, mini-player, QR code, page and region screenshots, PDF, MHTML, printing (Ctrl+P), hard reload (Ctrl+Shift+R) and fullscreen (F11).",
  r5h:"Scripts and passwords",r5p:"A Greasy Fork userscript catalog with permission prompts, a built-in editor and a password vault protected by a local key.",
  r6h:"Three builds and data import",r6p:"A per-user installer, a self-contained archive or a light build with .NET 8 Desktop Runtime. Import bookmarks, history and passwords from other browsers, and clear data by category.",
  r7h:"Privacy and network",r7p:"HTTPS-only mode with a localhost exception, Global Privacy Control and Do Not Track signals, cookie-banner hiding, ping beacon and sendBeacon blocking, a network speed limiter, battery saver, persistent per-site mute, clear on exit, a site data manager and seven quick-access toolbar buttons next to the address bar.",
  lh:"What ASTRA looks like",lp:"Real ASTRA 1.2 windows: one new tab in three themes.",shottheme:"Screenshot theme",
  capdark:"ASTRA 1.2.1, new tab. Dark theme.",caplight:"ASTRA 1.2.1, new tab. Light theme.",capamoled:"ASTRA 1.2.1, new tab. AMOLED.",
  altdark:"ASTRA 1.2.1 window with a new tab in the dark theme",altlight:"ASTRA 1.2.1 window with a new tab in the light theme",altamoled:"ASTRA 1.2.1 window with a new tab in the AMOLED theme",
  nh:"What's new",nd:"19 December 2026",n1:"Version 1.2.1: the ASCII eye's pupil now holds a tiny ASTRA logo — a four-point star with a thin orbit and a barely visible glow that softly pulses.",n2:"Version 1.2: clear on exit (cookies and site data, cache, history), a site data manager with search and selective clearing, a tab audio indicator and a smarter omnibox.",n3:"Portable profile: a portable.flag file next to ASTRA.exe keeps data in the ASTRA-Data folder. Suspended tabs switch to WebView2's low memory target, and the refreshed icon updates the app's look.",n4:"FailFast crash hardening around WebView2 disposal, a per-user installer without admin rights, and automated release builds in GitHub Actions — 222 automated checks in total.",nw:"What's new",
  skip:"Skip to content",ogalt:"ASTRA browser window with a new tab in the dark theme",ogimg:"https://pes74099-svg.github.io/img/og-astra-en.png",
  gh:"Download ASTRA",hl:"SHA-256 checksum of the installer",portable:"Self-contained archive (ZIP)",portablenote:"— about 65 MB; includes .NET 8. Unzip into any folder and run ASTRA.exe — the profile will be stored in the ASTRA-Data folder next to the app.",phash:"Self-contained archive SHA-256",lite:"Light build (ZIP)",litenote:"— about 1.5 MB; requires the .NET 8 Desktop Runtime (x64).",lshash:"Light build SHA-256",lite:"Light build (ZIP)",litenote:"— about 1.5 MB; requires the .NET 8 Desktop Runtime (x64).",lshash:"Light build SHA-256",
  warn:"The builds are not signed with a publisher certificate yet, so Windows SmartScreen may warn you when launching the installer or the app. Compare the SHA-256 with the command output: if they match, the file is unchanged. Microsoft Edge WebView2 Runtime is required; it is usually already installed on Windows 11 and most Windows 10 systems.",
  copy:"Copy",copied:"Copied",failed:"Failed",ver:"Version",soon:"Appears with the release",
  s1:"Download the installer ASTRA-1.2.1-win-x64-setup.exe with the button above.",s2:"If you like, check the SHA-256 with the command below.",s3:"Run the installer: ASTRA is installed for the current user without admin rights, with shortcuts and uninstall via Apps.",
  fh:"Questions",q1:"What does ASTRA run on?",a1:"The interface is written in C# / .NET 8 and WPF; pages are shown by Microsoft Edge WebView2 (Chromium). There is no Electron and no external CDN.",
  q2:"Why does Windows warn me on launch?",a2:"The files are not signed with a publisher certificate yet. Check the installer's or archive's SHA-256: if it matches, the file is unchanged.",
  q3:"Which build do I need?",a3:"The installer (about 48 MB) sets up ASTRA for the current user with shortcuts and uninstall support. The self-contained archive (about 65 MB) already includes .NET 8 and runs straight away. The light build (about 1.5 MB) requires the installed .NET 8 Desktop Runtime (x64). All of them need the WebView2 Runtime.",
  q4:"Where is my data stored?",a4:"Settings, bookmarks, history, passwords and sessions are stored locally in %APPDATA%\\ASTRA (or in the ASTRA-Data folder next to ASTRA.exe when portable.flag is present). There is no built-in telemetry; network requests happen only when you use search, translation, favicons, the script catalog and the sites you open. In HTTPS-only mode external http navigations are upgraded to https, and when privacy signals are enabled the Sec-GPC and DNT headers are added to requests.",
  q5:"How do I report a bug?",a5:"Open an issue in the repository’s Issues section on GitHub — the link is at the bottom of the page.",
  q6:"What happened to ORVYN?",a6:"The former Rust browser remains available as ASTRA Classic in the separate ORVYN repository. ASTRA is a new implementation built with C# / .NET 8, WPF and WebView2.",
  t1:"Terms of use",ta:"ASTRA is distributed free of charge and as is, without warranty. The author is not liable for data loss or other damage from using the program. Userscripts are written by third parties: when you install a script, you decide whether to trust it.",
  p1:"Data policy",pa:"This site uses no cookies and no analytics; the Onest font is served from this site, and your language choice is stored only in your browser. The ASTRA browser itself keeps its profile locally in %APPDATA%\\ASTRA (or in ASTRA-Data next to ASTRA.exe in portable mode) and contains no built-in telemetry. For translation, favicons and the script catalog it contacts the relevant online services only when you use those features.",
  gith:"GitHub",bugs:"Report a bug",classic:"ASTRA Classic (ORVYN)",
  doc:"This is how an ordinary page looks inside ASTRA.",mf:"Features",ml:"Terms and data policy",bh:"Memory use"}
};
let lang = (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
try { lang = localStorage.getItem("lang") || lang; } catch {}
const sha = document.getElementById("sha"), copy = document.getElementById("copy");
copy.hidden = !CONFIG.sha256;

let shot = "dark";
const shotimg = document.getElementById("shotimg");
const SHOTS = {
  dark: "img/screens/dark.png",
  light: "img/screens/light.png",
  amoled: "img/screens/amoled.png"
};
function applyShot() {
  const T = TXT[lang];
  shotimg.src = SHOTS[shot];
  shotimg.alt = T["alt" + shot];
  document.getElementById("shotcap").textContent = T["cap" + shot];
  document.querySelectorAll("[data-shot]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.shot === shot)));
}
function apply() {
  const T = TXT[lang];
  document.documentElement.lang = lang;
  document.title = T.title;
  const meta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  meta("meta[name=description]", T.desc);
  meta('meta[property="og:title"]', T.title);
  meta('meta[property="og:description"]', T.desc);
  meta('meta[property="og:locale"]', lang === "ru" ? "ru_RU" : "en_US");
  meta('meta[property="og:locale:alternate"]', lang === "ru" ? "en_US" : "ru_RU");
  meta('meta[property="og:image"]', T.ogimg);
  meta('meta[property="og:image:alt"]', T.ogalt);
  meta('meta[name="twitter:title"]', T.title);
  meta('meta[name="twitter:description"]', T.desc);
  meta('meta[name="twitter:image"]', T.ogimg);
  meta('meta[name="twitter:image:alt"]', T.ogalt);
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = T[el.dataset.i]);
  document.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", T[el.dataset.aria]));
  document.getElementById("ver").textContent = T.ver + " " + CONFIG.version + ", " + CONFIG.size[lang];
  document.getElementById("ver2").textContent = T.ver + " " + CONFIG.version;
  document.getElementById("newver").textContent = CONFIG.version;
  sha.textContent = CONFIG.sha256 || T.soon;
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  applyShot();
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch {} apply();
}));
copy.addEventListener("click", async () => {
  if (!CONFIG.sha256) return;
  try { await navigator.clipboard.writeText(CONFIG.sha256); copy.textContent = TXT[lang].copied; }
  catch { copy.textContent = TXT[lang].failed; }
  setTimeout(() => copy.textContent = TXT[lang].copy, 1600);
});
apply();

/* тема окна */
const mock = document.getElementById("mock");
document.querySelectorAll(".m-tab").forEach(t => {
  const go = () => { document.querySelectorAll(".m-tab").forEach(x => { const on = x === t; x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); }); mock.dataset.view = t.dataset.view; };
  t.addEventListener("click", go);
  t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});
document.querySelectorAll("[data-repo]").forEach(a => a.href = CONFIG.repo + a.dataset.repo);
const mb = document.getElementById("menubtn"), ml = document.getElementById("menulist");
const closeMenu = () => { ml.hidden = true; mb.setAttribute("aria-expanded", "false"); };
mb.addEventListener("click", e => { e.stopPropagation(); const open = ml.hidden; ml.hidden = !open; mb.setAttribute("aria-expanded", String(open)); });
ml.addEventListener("click", closeMenu);
document.addEventListener("click", e => { if (!ml.hidden && !ml.contains(e.target)) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !ml.hidden) { closeMenu(); mb.focus(); } });
const B = CONFIG.bench;
if (B && B.rows && B.rows.length) {
  const sec = document.getElementById("bench"), box = document.getElementById("benchrows"), max = Math.max(...B.rows.map(r => r.v));
  B.rows.forEach((r, i) => {
    const row = document.createElement("div"); row.className = "bar-row" + (i === 0 ? " me" : "");
    const n = document.createElement("span"); n.textContent = r.name;
    const t = document.createElement("span"); t.className = "track";
    const f = document.createElement("span"); f.className = "fill"; f.dataset.w = (r.v / max * 100).toFixed(1); t.appendChild(f);
    const v = document.createElement("span"); v.textContent = r.v + " " + B.unit;
    row.append(n, t, v); box.appendChild(row);
  });
  sec.hidden = false;
  const setNote = () => { document.getElementById("benchnote").textContent = (B.note && B.note[lang]) || ""; };
  setNote(); document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", setNote));
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { box.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"); o.disconnect(); } }, { threshold: .3 }).observe(sec);
}
const bar = document.getElementById("bar");
new IntersectionObserver(([e]) => { const on = !e.isIntersecting; bar.classList.toggle("on", on); bar.setAttribute("aria-hidden", String(!on)); bar.inert = !on; bar.querySelector(".btn").tabIndex = on ? 0 : -1; }).observe(document.getElementById("top"));
document.querySelectorAll(".switch button").forEach(b => b.addEventListener("click", () => {
  mock.dataset.theme = b.dataset.theme;
  document.querySelectorAll(".switch button").forEach(x => x.setAttribute("aria-pressed", x === b));
}));
document.querySelectorAll(".shots button").forEach(b => b.addEventListener("click", () => {
  shot = b.dataset.shot;
  applyShot();
}));

const sb = document.getElementById("snowbtn");
sb.addEventListener("click", () => { const v = sb.getAttribute("aria-pressed") !== "true"; sb.setAttribute("aria-pressed", v); window.setSnow(v); });
/* снег: реагирует на курсор, стоит на паузе вне экрана и в фоне */
(() => {
  const hero = document.getElementById("top"), cv = document.getElementById("snow"), cx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W, H, flakes = [], mx = -999, my = -999, raf = 0, visible = true, on = false;
  const mk = any => ({ x: Math.random() * W, y: any ? Math.random() * H : -6, r: .6 + Math.random() * 2, v: .25 + Math.random() * .7, p: Math.random() * 6.28, s: .3 + Math.random() * .6 });
  function size() {
    const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(W * H / 9000);
    while (flakes.length < n) flakes.push(mk(true));
    flakes.length = n;
    if (still) draw(0);
  }
  function draw(t) {
    cx.clearRect(0, 0, W, H); cx.fillStyle = "#e6d5b3";
    for (const f of flakes) {
      if (!still) {
        f.y += f.v * f.r * .6 + .15; f.x += Math.sin(t / 1800 + f.p) * f.s * .4;
        const dx = f.x - mx, dy = f.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const k = (1 - d2 / 9000) * 2.2, d = Math.sqrt(d2) + 1; f.x += dx / d * k; f.y += dy / d * k; }
        if (f.y > H + 6 || f.x < -12 || f.x > W + 12) { Object.assign(f, mk(false)); f.x = Math.random() * W; }
      }
      cx.globalAlpha = .35 + f.r / 3.2 * .55; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    }
  }
  function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
  function start() { if (!still && on && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mx = my = -999; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  addEventListener("resize", size);
  window.setSnow = v => { on = v; if (!v) { stop(); cx.clearRect(0, 0, W, H); } else if (still) draw(0); else start(); };
  size(); start();
})();
