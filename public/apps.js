/*
 * Shared apps bar.
 * To add a new app: add an entry to APPS below. It appears in the top bar
 * on every page and as a card on the home page.
 */
(function () {
  var SITE_NAME = "האפליקציות שלי";

  var APPS = [
    {
      id: "truck-test",
      name: "מבחני רכב משא כבד",
      short: "מבחן משאית",
      description:
        "תרגול לקראת המבחן העיוני לרישיון רכב משא כבד: 2,144 שאלות משלושה מאגרים רשמיים, מצבי למידה ומבחן, ומעקב התקדמות.",
      href: "/truck-test/",
      icon: "truck",
    },
  ];

  var ICONS = {
    truck:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z" fill="currentColor"/><circle cx="6" cy="17.5" r="2" fill="currentColor" stroke="var(--apps-surface)" stroke-width="1.2"/><circle cx="17" cy="17.5" r="2" fill="currentColor" stroke="var(--apps-surface)" stroke-width="1.2"/></svg>',
    home:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
  };

  var css =
    ":root{--apps-bg:#ffffff;--apps-surface:#ffffff;--apps-border:#dde3ea;--apps-text:#17212b;--apps-muted:#5b6b7b;--apps-accent:#1f5fa8;--apps-accent-soft:#e6eef8}" +
    "@media (prefers-color-scheme:dark){:root{--apps-bg:#121a22;--apps-surface:#17202a;--apps-border:#2b3946;--apps-text:#e8eef4;--apps-muted:#9fb0c0;--apps-accent:#5b9be0;--apps-accent-soft:#1b3047}}" +
    ".apps-bar{position:sticky;top:0;z-index:1000;background:var(--apps-bg);border-bottom:1px solid var(--apps-border);font-family:'Assistant','Segoe UI','Arial Hebrew',Arial,sans-serif;direction:rtl}" +
    ".apps-bar__inner{max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:20px;padding:0 20px;height:56px}" +
    ".apps-bar__brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px;color:var(--apps-text);text-decoration:none;white-space:nowrap}" +
    ".apps-bar__brand svg{width:22px;height:22px;color:var(--apps-accent)}" +
    ".apps-bar__list{display:flex;gap:6px;list-style:none;margin:0;padding:0;overflow-x:auto;scrollbar-width:none}" +
    ".apps-bar__list::-webkit-scrollbar{display:none}" +
    ".apps-bar__link{display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;color:var(--apps-muted);text-decoration:none;font-size:15px;font-weight:600;white-space:nowrap}" +
    ".apps-bar__link svg{width:18px;height:18px}" +
    ".apps-bar__link:hover{background:var(--apps-accent-soft);color:var(--apps-text)}" +
    ".apps-bar__link[aria-current=page]{background:var(--apps-accent-soft);color:var(--apps-accent)}" +
    ".apps-bar__link:focus-visible,.apps-bar__brand:focus-visible{outline:2px solid var(--apps-accent);outline-offset:2px}" +
    ".apps-bar--in-app{position:relative}" +
    "@media (max-width:560px){.apps-bar__inner{gap:12px;padding:0 14px}.apps-bar__brand span{display:none}}";

  function currentAppId() {
    var path = window.location.pathname;
    for (var i = 0; i < APPS.length; i++) {
      if (path.indexOf(APPS[i].href) === 0) return APPS[i].id;
    }
    return null;
  }

  function renderBar() {
    var active = currentAppId();
    var nav = document.createElement("nav");
    nav.className = "apps-bar" + (active ? " apps-bar--in-app" : "");
    nav.setAttribute("aria-label", "אפליקציות");
    var items = APPS.map(function (a) {
      return (
        '<li><a class="apps-bar__link" href="' + a.href + '"' +
        (a.id === active ? ' aria-current="page"' : "") + ">" +
        (ICONS[a.icon] || "") + "<span>" + a.short + "</span></a></li>"
      );
    }).join("");
    nav.innerHTML =
      '<div class="apps-bar__inner">' +
      '<a class="apps-bar__brand" href="/"' + (active ? "" : ' aria-current="page"') + ">" +
      ICONS.home + "<span>" + SITE_NAME + "</span></a>" +
      '<ul class="apps-bar__list">' + items + "</ul></div>";
    document.body.insertBefore(nav, document.body.firstChild);
  }

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  window.SITE_APPS = { name: SITE_NAME, apps: APPS, icons: ICONS };

  if (document.body) renderBar();
  else document.addEventListener("DOMContentLoaded", renderBar);
})();
