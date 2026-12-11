import { site, clinics, services } from "../data/site.mjs";
import { esc, icon } from "./helpers.mjs";

export const NAV = [
  { id: "services", label: "Послуги", href: "services.html" },
  { id: "orthodontics", label: "Виправлення прикусу", href: "orthodontics.html" },
  { id: "prices", label: "Ціни", href: "services.html#prices" },
  { id: "doctors", label: "Лікарі", href: "doctors.html" },
  { id: "results", label: "Результати", href: "results.html" },
  { id: "contacts", label: "Контакти", href: "contacts.html" },
];

const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12h15m-6-6 6 6-6 6"/></symbol>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 12H5m6-6-6 6 6 6"/></symbol>
<symbol id="i-chevron" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></g></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-zoom" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5"/></g></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path fill="currentColor" d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3L2.9 9.4l6.3-.8z"/></symbol>
<symbol id="i-calendar" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></g></symbol>
<symbol id="i-card" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></g></symbol>
<symbol id="i-gift" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8S10.5 3.5 8 4.2 8.6 8 12 8zm0 0s1.5-4.5 4-3.8S15.4 8 12 8z"/></g></symbol>
<symbol id="i-award" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.3-1.5 7.2 5-2.6 5 2.6-1.5-7.2"/></g></symbol>
<symbol id="i-scan" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M3 12h18"/></g></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M4 5.5h16v11H9l-5 4z"/></symbol>
<symbol id="i-tooth" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M7.5 3.5c1.7 0 2.7.9 4.5.9s2.8-.9 4.5-.9c2.6 0 4 2.2 4 4.6 0 3-1.6 4.4-2.2 7.6-.4 2.4-.9 4.8-2.4 4.8-1.8 0-1.6-5.5-3.9-5.5s-2.1 5.5-3.9 5.5c-1.5 0-2-2.4-2.4-4.8-.6-3.2-2.2-4.6-2.2-7.6 0-2.4 1.4-4.6 4-4.6zM2 10h20M10.5 8.5h3v3h-3z"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></g></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4.3c-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21z"/></symbol>
<symbol id="i-tiktok" viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 3c.3 2.3 1.6 3.8 3.9 4v2.7c-1.4.1-2.7-.3-3.9-1v5.6c0 7.1-7.7 9.3-10.8 4.3-2-3.2-.8-8.8 5.6-9v2.9c-.5.1-1 .2-1.4.4-1.4.5-2.2 1.4-2 3 .4 3 6 3.9 5.5-2V3z"/></symbol>
</svg>`;

export const phoneLinks = (cls = "") =>
  site.phones.map((p) => `<a href="tel:${p.tel}" class="${cls}" data-call>${p.display}</a>`).join("");

export function head(meta) {
  const url = site.domain + "/" + (meta.path === "index.html" ? "" : meta.path);
  const ogImage = site.domain + "/assets/img/brand/og-image.jpg";
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
${meta.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#f4f3ef">
<meta name="format-detection" content="telephone=no">
<meta name="facebook-domain-verification" content="${site.tracking.fbDomainVerification}">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(meta.ogTitle || meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/brand/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="assets/img/brand/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/unbounded-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/montserrat-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${meta.preload || ""}
<link rel="stylesheet" href="assets/css/main.css?v=${meta.version}">
<script>document.documentElement.classList.add('js')</script>
${meta.schema ? `<script type="application/ld+json">${JSON.stringify(meta.schema)}</script>` : ""}
</head>`;
}

export function header(active) {
  const nav = NAV.map(
    (n) => `<li><a class="nav__link" href="${n.href}"${n.id === active ? ' aria-current="page"' : ""}>${n.label}</a></li>`
  ).join("");
  const drawerNav = [{ id: "home", label: "Головна", href: "index.html" }, ...NAV]
    .map((n) => `<a href="${n.href}"${n.id === active ? ' aria-current="page"' : ""}>${n.label}${icon("arrow")}</a>`)
    .join("");
  const socials = site.socials
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name} ${esc(s.handle)}">${icon(s.icon)}</a>`)
    .join("");
  return `${SPRITE}
<a class="skip-link" href="#main">Перейти до змісту</a>
<div class="topbar" role="region" aria-label="Графік та адреси">
  <div class="container topbar__inner">
    <div class="topbar__info">
      <span>${icon("clock")}${site.hours}</span>
      <span>${icon("pin")}3 клініки у Львові: ${clinics.map((c) => c.address).join(" · ")}</span>
    </div>
    <div class="topbar__links">
      <div class="topbar__social">${socials}</div>
    </div>
  </div>
</div>
<header class="header" data-header>
  <div class="container header__inner">
    <a class="logo" href="index.html" aria-label="L’DENT Clinic — на головну">
      <img src="assets/img/brand/logo-dark.webp" width="519" height="113" alt="L’DENT Clinic">
    </a>
    <nav class="nav" aria-label="Основна навігація"><ul class="nav__list">${nav}</ul></nav>
    <div class="header__actions">
      <div class="phone-menu" data-phone-menu>
        <button class="phone-menu__btn" type="button" aria-expanded="false" aria-controls="phone-panel">
          ${icon("phone")}<span class="phone-menu__label">${site.phones[0].display}</span>${icon("chevron")}
        </button>
        <div class="phone-menu__panel" id="phone-panel">
          ${site.phones.map((p) => `<a href="tel:${p.tel}" data-call>${p.display}<span>Подзвонити</span></a>`).join("")}
          <p class="phone-menu__note">${site.hours}</p>
        </div>
      </div>
      <button class="btn btn--sm" type="button" data-lead="Запис на консультацію">Записатися</button>
      <a class="header__call" href="tel:${site.phones[0].tel}" data-call aria-label="Подзвонити ${site.phones[0].display}">${icon("phone")}</a>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer" data-drawer-open><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" data-drawer aria-hidden="true">
  <div class="drawer__backdrop" data-drawer-close></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню сайту">
    <div class="drawer__head">
      <a class="logo" href="index.html"><img src="assets/img/brand/logo-dark.webp" width="519" height="113" alt="L’DENT Clinic" style="height:32px;width:auto"></a>
      <button class="drawer__close" type="button" aria-label="Закрити меню" data-drawer-close>${icon("close")}</button>
    </div>
    <nav class="drawer__nav" aria-label="Мобільна навігація">${drawerNav}</nav>
    <div class="drawer__foot">
      <button class="btn btn--lg btn--block" type="button" data-lead="Запис на консультацію">Записатися на консультацію</button>
      <div class="drawer__phones">${phoneLinks()}</div>
      <p class="drawer__meta">${site.hours} · 3 клініки у Львові</p>
      <div class="topbar__social" style="gap:.5rem">${socials}</div>
    </div>
  </div>
</div>`;
}

export function footer() {
  const socials = site.socials
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name} ${esc(s.handle)}">${icon(s.icon)}</a>`)
    .join("");
  const year = new Date().getFullYear();
  return `<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <img src="assets/img/brand/logo-light.webp" width="519" height="113" alt="L’DENT Clinic" loading="lazy">
        <p>Мережа стоматологічних клінік у Львові. Спеціалізуємося на виправленні прикусу, а також лікуванні, відновленні та протезуванні зубів — в одному місці.</p>
        <div class="footer__social">${socials}</div>
      </div>
      <div>
        <h2>Пацієнтам</h2>
        <ul>
          <li><a href="services.html">Послуги</a></li>
          <li><a href="orthodontics.html">Виправлення прикусу</a></li>
          <li><a href="services.html#prices">Ціни</a></li>
          <li><a href="doctors.html">Лікарі</a></li>
          <li><a href="results.html">Результати та відгуки</a></li>
          <li><a href="contacts.html">Контакти</a></li>
        </ul>
      </div>
      <div>
        <h2>Напрями</h2>
        <ul>${services.map((s) => `<li><a href="${s.url || "services.html#" + s.id}">${s.title}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>Контакти</h2>
        <ul>
          ${site.phones.map((p) => `<li><a href="tel:${p.tel}" data-call>${p.display}</a></li>`).join("")}
          <li style="margin-top:.5rem">${site.hours}</li>
          ${clinics.map((c) => `<li>${c.full}</li>`).join("")}
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2021–${year} L’DENT Clinic. Всі права захищено. Львів.</span>
      <a href="privacy.html">Політика конфіденційності</a>
    </div>
  </div>
</footer>`;
}

export function mobileBar() {
  return `<div class="mobile-bar" data-mobile-bar>
  <a class="btn btn--ghost" href="tel:${site.phones[0].tel}" data-call>${icon("phone")}Подзвонити</a>
  <button class="btn" type="button" data-lead="Запис на консультацію">Записатися</button>
</div>`;
}

/** Name + phone (+ clinic) lead form, reused in modal, CTA bands, quiz. */
export function leadForm({ id, service = "", button = "Записатися на прийом", compact = false, clinic = true, source = "" } = {}) {
  const clinicField = clinic
    ? `<div class="field">
        <label for="${id}-clinic">Зручна клініка</label>
        <select id="${id}-clinic" name="clinic">
          <option value="">Будь-яка</option>
          ${clinics.map((c) => `<option value="${esc(c.full)}">${c.address}</option>`).join("")}
        </select>
      </div>`
    : "";
  return `<form class="form${compact ? " form--row" : ""}" action="${site.formEndpoint}" method="post" novalidate data-lead-form>
    <input type="hidden" name="service" value="${esc(service)}">
    <input type="hidden" name="source" value="${esc(source)}">
    <div class="field">
      <label for="${id}-name">Ваше ім’я</label>
      <input id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Як до вас звертатися?" required minlength="2">
      <span class="field__error">Вкажіть, будь ласка, ім’я</span>
    </div>
    <div class="field">
      <label for="${id}-phone">Телефон</label>
      <input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone>
      <span class="field__error">Перевірте номер телефону</span>
    </div>
    ${compact ? "" : clinicField}
    <button class="btn btn--lg${compact ? "" : " btn--block"}" type="submit">${button}${icon("arrow")}</button>
    <p class="form__status" role="alert" aria-live="assertive"></p>
    <p class="form__consent"${compact ? ' style="grid-column:1/-1"' : ""}>Натискаючи кнопку, ви погоджуєтесь з <a href="privacy.html">умовами обробки персональних даних</a>. ${site.callbackPromise}.</p>
  </form>`;
}

export function leadModal() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-title">
  <div class="modal__box">
    <button class="modal__close" type="button" aria-label="Закрити" data-close>${icon("close")}</button>
    <h2 id="lead-title" data-lead-title>Запис на консультацію</h2>
    <p class="modal__lead">Залиште контакти — адміністратор зателефонує, відповість на запитання та підбере зручний час.</p>
    <ul class="modal__perks">
      <li>${icon("check")}${site.offers.freeConsult}</li>
      <li>${icon("check")}${site.callbackPromise}</li>
      <li>${icon("check")}${site.offers.installments}</li>
    </ul>
    ${leadForm({ id: "modal", button: "Відправити заявку", source: "modal" })}
  </div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд фото">
  <div class="lightbox__bar"><span data-lb-count></span><button class="icon-btn" type="button" aria-label="Закрити" data-close>${icon("close")}</button></div>
  <div class="lightbox__stage"><img alt="" data-lb-img></div>
  <p class="lightbox__cap" data-lb-cap></p>
  <button class="icon-btn lightbox__prev" type="button" aria-label="Попереднє фото" data-lb-prev>${icon("arrow-left")}</button>
  <button class="icon-btn lightbox__next" type="button" aria-label="Наступне фото" data-lb-next>${icon("arrow")}</button>
</dialog>`;
}

export function ctaBand({ title = "Запишіться на консультацію", text, service = "", id = "cta" } = {}) {
  return `<div class="cta-band reveal">
    <div>
      <span class="eyebrow"><i class="wire"></i>Перший крок</span>
      <h2 class="mt-1">${title}</h2>
      <p class="lead">${text || "Залиште номер — адміністратор зателефонує протягом 30 хвилин, відповість на запитання та запише до потрібного спеціаліста."}</p>
      <div class="cta-band__perks">
        <span>${icon("gift")}Консультація безкоштовна до кінця місяця</span>
        <span>${icon("card")}Оплата частинами</span>
        <span>${icon("clock")}${site.hours}</span>
      </div>
    </div>
    ${leadForm({ id, service, button: "Записатися", source: id })}
  </div>`;
}

export function pageHero({ crumbs = [], eyebrow, title, lead, aside = "" }) {
  const bc = crumbs.length
    ? `<ol class="breadcrumbs"><li><a href="index.html">Головна</a></li>${crumbs
        .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${c.label}</li>` : `<li><a href="${c.href}">${c.label}</a></li>`))
        .join("")}</ol>`
    : "";
  return `<section class="page-hero">
  <div class="container">
    <nav aria-label="Хлібні крихти">${bc}</nav>
    <div class="page-hero__grid">
      <div>
        ${eyebrow ? `<span class="eyebrow"><i class="wire"></i>${eyebrow}</span>` : ""}
        <h1 class="${eyebrow ? "mt-1" : ""}">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ""}
      </div>
      <div>${aside}</div>
    </div>
  </div>
</section>`;
}

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Головна", path: "" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: site.domain + "/" + it.path,
    })),
  };
}

export function orgSchema() {
  return {
    "@type": "Dentist",
    "@id": site.domain + "/#organization",
    name: site.name,
    url: site.domain + "/",
    logo: site.domain + "/assets/img/brand/logo-dark.png",
    image: site.domain + "/assets/img/brand/og-image.jpg",
    telephone: site.phones.map((p) => p.tel),
    priceRange: "₴₴",
    sameAs: site.socials.map((s) => s.url),
    department: clinics.map((c) => ({
      "@type": "Dentist",
      name: `${site.name} — ${c.address}`,
      telephone: site.phones[0].tel,
      address: { "@type": "PostalAddress", streetAddress: c.address, addressLocality: "Львів", addressCountry: "UA" },
      geo: { "@type": "GeoCoordinates", latitude: c.geo[0], longitude: c.geo[1] },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openingHoursSpec.days,
        opens: site.openingHoursSpec.opens,
        closes: site.openingHoursSpec.closes,
      },
    })),
  };
}

export function layout(meta, body) {
  return `${head(meta)}
<body data-form-endpoint="${site.formEndpoint}" data-prod-host="${site.productionHost}" data-tracking='${JSON.stringify(site.tracking)}'${meta.bodyAttrs ? " " + meta.bodyAttrs : ""}>
${header(meta.nav)}
<main id="main">
${body}
</main>
${footer()}
${mobileBar()}
${leadModal()}
<script src="assets/js/main.js?v=${meta.version}" defer></script>
</body>
</html>
`;
}
