/* Данные релиза 1.3.3 */
const CONFIG = {
  version: "1.3.3",
  repo: "https://github.com/pes74099-svg/ORVYN",
  url: "download/OrvynSetup-1.3.3.exe",
  sha256: "7bfdfddbb98a2f408ac9f36e052718c3bcdebed66114659fc7b4917a1f65b505",
  portable: "download/ORVYN-1.3.3.zip",
  portableSha256: "cc3ca33ae2549acb3f8f1beee177308ca9e7713ce152a2f26ef10a6e00ae6312",
  size: { ru: "около 10 МБ", en: "about 10 MB" },
  bench: null  /* только реальные замеры: {unit:"МБ", note:{ru:"...",en:"..."}, rows:[{name:"ORVYN",v:0},{name:"Chrome",v:0},{name:"Firefox",v:0}]} */
};

document.querySelectorAll("[data-dl]").forEach(a => { if (a.id === "dl") a.href = CONFIG.url; });
document.getElementById("portable").href = CONFIG.portable;
document.getElementById("psha").textContent = CONFIG.portableSha256;
document.getElementById("gith").href = CONFIG.repo;
document.getElementById("bugs").href = CONFIG.repo + "/issues";
const TXT = {
 ru:{title:"ORVYN: браузер для Windows",lang:"Язык",menu:"Меню",mock:"Окно браузера ORVYN с новой вкладкой",theme:"Тема окна",desc:"ORVYN: браузер для Windows на Rust и WebView2. Три темы, зимний набор, закладки, панель загрузок и каталог скриптов Greasy Fork.",
  nav:"Скачать",h1:"Новая вкладка, в которой идёт снег",lead:"ORVYN: браузер для Windows на Rust и WebView2. Темы, закладки, панель загрузок и каталог пользовательских скриптов.",
  btn:"Скачать для Windows",req:"Windows 10 и 11, 64-бит",newtab:"Новая вкладка",search:"Поиск или адрес сайта",dark:"Тёмная",light:"Светлая",
  lh:"Как выглядит ORVYN",lp:"Настоящие окна браузера: одна новая вкладка в трёх темах.",shottheme:"Тема скриншота",
  capdark:"ORVYN 1.3.3, новая вкладка. Тёмная тема.",caplight:"ORVYN 1.3.3, новая вкладка. Светлая тема.",capamoled:"ORVYN 1.3.3, новая вкладка. AMOLED.",
  altdark:"Окно ORVYN 1.3.3 с новой вкладкой в тёмной теме",altlight:"Окно ORVYN 1.3.3 с новой вкладкой в светлой теме",altamoled:"Окно ORVYN 1.3.3 с новой вкладкой в теме AMOLED",
  nh:"Что нового",nd:"5 декабря 2026",n1:"Маршруты VPN: Tor, WARP и свой прокси с kill switch.",n2:"Приватность: командная палитра, GPC и очистка трекинговых параметров.",n3:"Загрузки: пузырёк Chrome и несколько файлов с сайта по настройке.",n4:"F11: панель выезжает поверх страницы, подвал загрузок больше не обрезается.",nw:"Что нового",
  skip:"Перейти к содержимому",ogalt:"Окно браузера ORVYN с новой вкладкой в тёмной теме",ogimg:"img/og-orvyn.png",
  r1h:"Три темы и два стиля интерфейса",r1p:"Тёмная, светлая и AMOLED. Верхняя строка выглядит как в Chrome или как в Firefox, это выбирается в настройках.",
  r2h:"Каталог скриптов Greasy Fork внутри браузера",r2p:"Больше 300 скриптов под рукой. Перед установкой браузер показывает, какие права просит скрипт.",
  r3h:"Зимний набор",r3p:"Снег и частицы на новой вкладке и в верхней строке. Это оформление, оно не мешает странице.",
  r4h:"Закладки, загрузки и меню правой кнопки",r4p:"Полоса закладок, панель загрузок со списком и контекстные меню для страниц, ссылок, картинок и полей ввода.",
  gh:"Скачать ORVYN",hl:"Контрольная сумма SHA-256 установщика",portable:"Портативная сборка (ZIP)",portablenote:"— распакуйте и запустите ORVYN.exe. В архиве также установщик и исходники.",phash:"SHA-256 архива",
  warn:"Установщик пока не подписан сертификатом издателя, поэтому Windows SmartScreen может показать предупреждение. Сверьте сумму выше с результатом команды: если они совпадают, файл не изменён.",
  copy:"Скопировать",copied:"Скопировано",failed:"Не удалось",ver:"Версия",soon:"Появится вместе с релизом",snow:"Снег",
  s1:"Скачайте OrvynSetup-1.3.3.exe кнопкой выше.",s2:"По желанию сверьте SHA-256 командой ниже.",s3:"Запустите установщик. Если SmartScreen предупредит, нажмите «Подробнее», затем «Выполнить в любом случае».",
  fh:"Вопросы",q1:"На чём работает ORVYN?",a1:"Страницы показывает Microsoft Edge WebView2, интерфейс и логика браузера написаны на Rust и HTML.",
  q2:"Почему Windows предупреждает при запуске?",a2:"Установщик пока не подписан сертификатом издателя. Сверьте контрольную сумму: если она совпадает, файл не изменён.",
  q3:"Где хранятся мои данные?",a3:"Закладки и настройки лежат в папке профиля ORVYN на вашем компьютере.",
  q4:"Как сообщить об ошибке?",a4:"Откройте обращение в разделе Issues репозитория на GitHub, ссылка внизу страницы.",
  t1:"Условия использования",ta:"ORVYN распространяется бесплатно и как есть, без гарантий. Автор не отвечает за потерю данных и другой ущерб от использования программы. Скрипты из каталога Greasy Fork написаны третьими лицами: устанавливая скрипт, вы сами решаете, доверять ли ему.",
  p1:"Политика данных",pa:"Этот сайт не использует cookie и аналитику. Шрифт Onest загружается с этого сайта, без Google Fonts, поэтому страница не отправляет данные третьим лицам. Выбранный язык хранится только в вашем браузере. Сетевую активность самого ORVYN мы сейчас проверяем, подробное описание появится здесь после проверки.",
  gith:"GitHub",bugs:"Сообщить об ошибке",
  doc:"Так выглядит обычная страница внутри ORVYN.",mf:"Возможности",ml:"Условия и политика данных",bh:"Расход памяти",r5h:"Лёгкий установщик",r5p:"Около 10 МБ одним файлом. Страницы показывает Microsoft Edge WebView2, он уже есть в Windows 11 и в большинстве Windows 10."},
 en:{title:"ORVYN: a browser for Windows",lang:"Language",menu:"Menu",mock:"ORVYN browser window with a new tab",theme:"Window theme",desc:"ORVYN is a Windows browser built on Rust and WebView2. Three themes, a winter set, bookmarks, a downloads panel and a Greasy Fork script catalog.",
  nav:"Download",h1:"A new tab where it snows",lead:"ORVYN is a Windows browser built on Rust and WebView2. Themes, bookmarks, a downloads panel and a catalog of userscripts.",
  btn:"Download for Windows",req:"Windows 10 and 11, 64-bit",newtab:"New tab",search:"Search or enter address",dark:"Dark",light:"Light",
  r1h:"Three themes and two interface styles",r1p:"Dark, light and AMOLED. The top bar looks like Chrome or like Firefox, chosen in settings.",
  r2h:"The Greasy Fork script catalog inside the browser",r2p:"Over 300 scripts at hand. Before installing, the browser shows which permissions a script asks for.",
  r3h:"Winter set",r3p:"Snow and particles on the new tab and in the top bar. It is decoration and stays out of the page’s way.",
  r4h:"Bookmarks, downloads and right-click menus",r4p:"A bookmarks bar, a downloads panel with a list, and context menus for pages, links, images and input fields.",
  lh:"What ORVYN looks like",lp:"Real browser windows: the same new tab in three themes.",shottheme:"Screenshot theme",
  capdark:"ORVYN 1.3.3, new tab. Dark theme.",caplight:"ORVYN 1.3.3, new tab. Light theme.",capamoled:"ORVYN 1.3.3, new tab. AMOLED.",
  altdark:"ORVYN 1.3.3 window with a new tab in the dark theme",altlight:"ORVYN 1.3.3 window with a new tab in the light theme",altamoled:"ORVYN 1.3.3 window with a new tab in the AMOLED theme",
  nh:"What's new",nd:"5 December 2026",n1:"VPN routes: Tor, WARP and a custom proxy with a kill switch.",n2:"Privacy: command palette, GPC and tracking-parameter stripping.",n3:"Downloads: a Chrome bubble and multiple files per site by opt-in.",n4:"F11: the toolbar slides over the page; the downloads footer is no longer clipped.",nw:"What's new",
  skip:"Skip to content",ogalt:"ORVYN browser window with a new tab in the dark theme",ogimg:"img/og-orvyn-en.png",
  gh:"Download ORVYN",hl:"SHA-256 checksum of the installer",portable:"Portable build (ZIP)",portablenote:"— unzip and run ORVYN.exe. The archive also includes the installer and source.",phash:"ZIP SHA-256",
  warn:"The installer is not signed with a publisher certificate yet, so Windows SmartScreen may show a warning. Compare the checksum above with the result of the command: if they match, the file is unchanged.",
  copy:"Copy",copied:"Copied",failed:"Failed",ver:"Version",soon:"Appears with the release",snow:"Snow",
  s1:"Download OrvynSetup-1.3.3.exe with the button above.",s2:"If you like, check the SHA-256 with the command below.",s3:"Run the installer. If SmartScreen warns you, click “More info”, then “Run anyway”.",
  fh:"Questions",q1:"What does ORVYN run on?",a1:"Pages are shown by Microsoft Edge WebView2. The browser’s interface and logic are written in Rust and HTML.",
  q2:"Why does Windows warn me on launch?",a2:"The installer is not signed with a publisher certificate yet. Check the checksum: if it matches, the file is unchanged.",
  q3:"Where is my data stored?",a3:"Bookmarks and settings live in the ORVYN profile folder on your computer.",
  q4:"How do I report a bug?",a4:"Open an issue in the repository’s Issues section on GitHub, the link is at the bottom of the page.",
  t1:"Terms of use",ta:"ORVYN is distributed free of charge and as is, without warranty. The author is not liable for data loss or other damage from using the program. Scripts in the Greasy Fork catalog are written by third parties: when you install a script, you decide whether to trust it.",
  p1:"Data policy",pa:"This site uses no cookies and no analytics. The Onest font is served from this site, not Google Fonts, so the page sends no data to third parties. Your language choice is stored only in your browser. We are currently checking the network activity of ORVYN itself; a detailed description will appear here after the check.",
  gith:"GitHub",bugs:"Report a bug",
  doc:"This is how an ordinary page looks inside ORVYN.",mf:"Features",ml:"Terms and data policy",bh:"Memory use",r5h:"A light installer",r5p:"About 10 MB in one file. Pages are shown by Microsoft Edge WebView2, which is already part of Windows 11 and most Windows 10 installs."}
};
let lang = (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
try { lang = localStorage.getItem("lang") || lang; } catch {}
const sha = document.getElementById("sha"), copy = document.getElementById("copy");
copy.hidden = !CONFIG.sha256;

let shot = "dark";
const shotimg = document.getElementById("shotimg");
const SHOTS = {
  dark: { src: "img/screens/dark.webp", srcset: "img/screens/dark.webp 1400w, img/screens/dark-2x.webp 1920w" },
  light: { src: "img/screens/light.webp", srcset: "img/screens/light.webp 1400w, img/screens/light-2x.webp 1920w" },
  amoled: { src: "img/screens/amoled.webp", srcset: "img/screens/amoled.webp 1400w, img/screens/amoled-2x.webp 1920w" }
};
function applyShot() {
  const T = TXT[lang], s = SHOTS[shot];
  shotimg.src = s.src;
  shotimg.srcset = s.srcset;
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
    cx.clearRect(0, 0, W, H); cx.fillStyle = "#eaeefa";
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
