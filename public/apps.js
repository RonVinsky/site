/*
 * Shared apps bar.
 * To add a new app: add an entry to APPS below. It appears in the top bar
 * on every page and as a card on the home page.
 */
(function () {
  var SITE_NAME = "רון ס";

  var APPS = [
    {
      id: "truck-test",
      name: "מבחני רכב משא כבד",
      short: "מבחן משאית",
      description:
        "תרגול לקראת המבחן העיוני לרישיון רכב משא כבד שאלות משלושה מאגרים רשמיים, מצבי למידה ומבחן, ומעקב התקדמות.",
      href: "/truck-test/",
      icon: "truck",
    },
  ];

  var ICONS = {
    truck:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z" fill="currentColor"/><circle cx="6" cy="17.5" r="2" fill="currentColor"/><circle cx="17" cy="17.5" r="2" fill="currentColor"/></svg>',
    home:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
  };

  var css =
    ":root{--apps-page:#140b0e;--apps-surface:#22121a;--apps-border:#43202b;--apps-text:#fbeff1;--apps-chip:#4a1c26;--apps-chip-text:#ffc2c8;--apps-accent:#f04d55}" +
    ".apps-bar{position:sticky;top:0;z-index:1000;padding:16px 20px 0;background:linear-gradient(var(--apps-page) 70%,transparent);font-family:'Rubik','Segoe UI',Arial,sans-serif;direction:rtl}" +
    ".apps-bar--in-app{position:relative;background:var(--apps-page);padding-bottom:12px}" +
    ".apps-bar__inner{max-width:1100px;margin:0 auto;padding:8px 12px;min-height:56px;box-sizing:border-box;display:flex;align-items:center;gap:16px;background:var(--apps-surface);border:1px solid var(--apps-border);border-radius:999px}" +
    ".apps-bar__brand{display:flex;align-items:center;gap:8px;padding:0 8px;font-weight:700;font-size:18px;color:var(--apps-text);text-decoration:none;white-space:nowrap}" +
    ".apps-bar__brand svg{width:24px;height:24px;color:var(--apps-accent)}" +
    ".apps-bar__list{display:flex;gap:8px;list-style:none;margin:0;padding:0;overflow-x:auto;scrollbar-width:none}" +
    ".apps-bar__list::-webkit-scrollbar{display:none}" +
    ".apps-bar__link{display:flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;color:var(--apps-chip-text);text-decoration:none;font-size:15px;font-weight:500;white-space:nowrap}" +
    ".apps-bar__link svg{width:18px;height:18px}" +
    ".apps-bar__link:hover,.apps-bar__link[aria-current=page]{background:var(--apps-chip)}" +
    ".apps-bar__link:focus-visible,.apps-bar__brand:focus-visible{outline:2px solid var(--apps-accent);outline-offset:2px}" +
    "@media (max-width:560px){.apps-bar{padding:10px 10px 0}.apps-bar__inner{gap:8px}.apps-bar__brand span{display:none}}";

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

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=swap";
  document.head.appendChild(font);

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  window.SITE_APPS = { name: SITE_NAME, apps: APPS, icons: ICONS };

  if (document.body) renderBar();
  else document.addEventListener("DOMContentLoaded", renderBar);
})();
