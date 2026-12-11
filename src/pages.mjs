import { site, clinics, services, doctors, doctorFilters, brands, gallery } from "./data/site.mjs";
import { esc, icon, img } from "./lib/helpers.mjs";
import { ctaBand, pageHero, breadcrumbSchema, orgSchema } from "./lib/layout.mjs";
import * as S from "./lib/sections.mjs";

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

/* ============================== HOME ============================== */
const home = {
  path: "index.html",
  nav: "home",
  title: "L’DENT Clinic — виправлення прикусу та стоматологія у Львові",
  description:
    "Спеціалізована клініка з виправлення прикусу у Львові: брекети та елайнери, імплантація, лікування і протезування зубів. 3 клініки, Пн–Сб 9:00–20:00. Безкоштовна консультація до кінця місяця.",
  preload: `<link rel="preload" as="image" href="assets/img/clinic/hero-853.webp" imagesrcset="assets/img/clinic/hero-560.webp 560w, assets/img/clinic/hero-853.webp 853w" imagesizes="(min-width: 1000px) 38vw, 90vw" fetchpriority="high">`,
  schema: graph(orgSchema(), { "@type": "WebSite", name: site.name, url: site.domain + "/", inLanguage: "uk" }, S.faqSchema()),
  body: () => `
<section class="hero">
  <div class="container hero__grid">
    <div>
      <span class="eyebrow hero__eyebrow"><i class="wire"></i>Стоматологія у Львові · 3 клініки</span>
      <h1>Спеціалізована клініка з <span class="mark">виправлення прикусу</span></h1>
      <p class="lead hero__lead">Брекети та елайнери, імплантація, лікування і протезування зубів — в одному місці. Ортодонт добере найбільш ефективний спосіб лікування саме для вас.</p>
      <div class="hero__ctas">
        <button class="btn btn--lg" type="button" data-lead="Безкоштовна консультація ортодонта" data-service="Консультація ортодонта">Записатися на безкоштовну консультацію${icon("arrow")}</button>
        <a class="btn btn--lg btn--ghost" href="#quiz">Пройти тест за 1 хв</a>
      </div>
      <div class="hero__facts">
        <div class="hero__fact"><strong>Консультація безкоштовна</strong><span>до кінця місяця</span></div>
        <div class="hero__fact"><strong>Оплата частинами</strong><span>від monobank та ПриватБанку</span></div>
        <div class="hero__fact"><strong>Досвід лікарів до 15 років</strong><span>ортодонти, хірурги, ортопеди</span></div>
      </div>
    </div>
    <div class="hero__media">
      <div class="hero__photo">
        ${img("clinic/hero", { widths: [560, 853], sizes: "(min-width: 1000px) 38vw, 90vw", alt: "Пацієнтка усміхається під час прийому в L’DENT Clinic", eager: true, priority: true })}
        <span class="hero__chip"><i></i>Пн–Сб 09:00–20:00</span>
      </div>
      <div class="hero__badge">
        <img src="assets/img/brand/uba-200.webp" width="200" height="202" alt="Ukrainian Business Award — Business of the Year 2024">
        <p>${site.offers.award}<small>${site.offers.awardNote}</small></p>
      </div>
    </div>
  </div>
</section>

${S.brandStrip()}

<section class="section" id="services">
  <div class="container">${S.servicesAccordion()}</div>
</section>

<section class="section section--dark" id="orthodontics">
  <div class="container">${S.orthoFeature()}</div>
</section>

<section class="section section--mint">
  <div class="container">${S.quizSection()}</div>
</section>

<section class="section" id="results">
  <div class="container">
    <div class="head-row">
      ${S.head({ eyebrow: "Результати", title: "Наші результати: до та після", lead: "Реальні роботи лікарів L’DENT — ортодонтія, реставрації, протезування." })}
      <a class="btn btn--ghost" href="results.html">Усі результати${icon("arrow")}</a>
    </div>
    ${S.resultsGrid()}
  </div>
</section>

<section class="section section--ivory" id="why">
  <div class="container">
    ${S.whySection()}
    ${S.stepsSection()}
  </div>
</section>

<section class="section" id="prices">
  <div class="container">${S.priceList()}</div>
</section>

<section class="section section--white" id="doctors">
  <div class="container">${S.doctorsScroller()}</div>
</section>

<section class="section section--ivory" id="reviews">
  <div class="container">${S.reviewsScroller()}</div>
</section>

<section class="section" id="about">
  <div class="container">
    ${S.aboutSection()}
    ${S.galleryGrid(gallery.slice(0, 7))}
  </div>
</section>

<section class="section section--white" id="faq">
  <div class="container">${S.faqSection()}</div>
</section>

<section class="section section--ivory" id="contacts">
  <div class="container">
    ${S.locationsSection()}
  </div>
</section>

<section class="section">
  <div class="container">${ctaBand({ title: "Запишіться на безкоштовну консультацію ортодонта", id: "cta-home" })}</div>
</section>`,
};

/* ============================== SERVICES ============================== */
const servicesPage = {
  path: "services.html",
  nav: "services",
  title: "Послуги та ціни — L’DENT Clinic, стоматологія у Львові",
  description:
    "Ортодонтія, протезування, терапія та ендодонтія, хірургія та імплантація, гігієна та відбілювання, гнатологія. Ціни на стоматологічні послуги L’DENT Clinic у Львові.",
  schema: graph(
    orgSchema(),
    breadcrumbSchema([{ name: "Послуги та ціни", path: "services.html" }]),
    {
      "@type": "OfferCatalog",
      name: "Послуги L’DENT Clinic",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: s.title, description: s.items.join("; ") } })),
    }
  ),
  body: () => `
${pageHero({
  crumbs: [{ label: "Послуги та ціни" }],
  eyebrow: "Послуги та ціни",
  title: "Усе для здорової та рівної посмішки — в одній клініці",
  lead: "Виправлення прикусу, лікування, відновлення та протезування зубів. Оберіть напрям або залиште заявку — адміністратор підкаже, до якого лікаря звернутися.",
  aside: `<div class="svc-nav">${services.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("")}<a href="#prices">Ціни</a></div>`,
})}
<section class="section">
  <div class="container">
    ${services
      .map(
        (s, i) => `<article class="svc-block" id="${s.id}">
      <div class="svc-block__media reveal">${img(`clinic/${s.image}`, { widths: [480, 1000], sizes: "(min-width: 960px) 45vw, 100vw", alt: s.title })}</div>
      <div class="reveal" style="--d:.08s">
        <span class="svc-block__num">0${i + 1} / 0${services.length}</span>
        <h2>${s.title}</h2>
        <p class="lead">${s.lead}</p>
        <ul class="checklist">${s.items.map((it) => `<li>${it}</li>`).join("")}</ul>
        ${s.id === "orthodontics" ? `<div class="compare__brands">${brands.orthodontics.map((b) => `<span class="tag">${b}</span>`).join("")}</div>` : ""}
        ${s.id === "surgery" ? `<div class="compare__brands">${brands.implants.map((b) => `<span class="tag">${b}</span>`).join("")}</div>` : ""}
        ${s.id === "hygiene" ? `<div class="compare__brands">${brands.whitening.map((b) => `<span class="tag">${b}</span>`).join("")}</div>` : ""}
        <div class="svc-block__foot">
          ${s.price ? `<span class="price-tag">${s.price.label}: <b>${s.price.value}</b></span>` : `<span class="price-tag">Вартість — після консультації</span>`}
          <button class="btn" type="button" data-lead="Запис: ${esc(s.title)}" data-service="${esc(s.title)}">Записатися</button>
          ${s.url ? `<a class="link-arrow" href="${s.url}">Детальніше${icon("arrow")}</a>` : ""}
        </div>
      </div>
    </article>`
      )
      .join("")}
  </div>
</section>
<section class="section section--ivory" id="prices">
  <div class="container">${S.priceList()}</div>
</section>
<section class="section">
  <div class="container">${ctaBand({ title: "Не знаєте, який лікар вам потрібен?", text: "Залиште номер — адміністратор розпитає про ситуацію та запише до потрібного спеціаліста. Зателефонуємо протягом 30 хвилин.", id: "cta-services" })}</div>
</section>`,
};

/* ============================== ORTHODONTICS ============================== */
const orthoDoctors = doctors.filter((d) => d.tags.includes("orthodontics"));
const orthoPage = {
  path: "orthodontics.html",
  nav: "orthodontics",
  title: "Виправлення прикусу у Львові: брекети та елайнери — L’DENT Clinic",
  description:
    "Спеціалізована клініка з виправлення прикусу у Львові. Брекет-системи Damon, Pitts 21, American Orthodontics, 3M та елайнери Invisalign, Orthero. Від 11 999 грн. Безкоштовна консультація ортодонта.",
  schema: graph(orgSchema(), breadcrumbSchema([{ name: "Виправлення прикусу", path: "orthodontics.html" }]), {
    "@type": "MedicalProcedure",
    name: "Ортодонтичне лікування / виправлення прикусу",
    procedureType: "https://schema.org/NoninvasiveProcedure",
    description: "Лікування брекет-системами та елайнерами для дітей і дорослих.",
  }),
  body: () => `
${pageHero({
  crumbs: [{ label: "Виправлення прикусу" }],
  eyebrow: "Ортодонтія · наша спеціалізація",
  title: "Виправлення прикусу брекетами та елайнерами",
  lead: "Найкраща ортодонтична клініка Львова за версією UBA. Виправимо неправильний прикус або дефект зубного ряду — дітям і дорослим.",
  aside: `<div class="contact-card">
      <span class="eyebrow">Вартість</span>
      <p style="font-family:var(--font-display);font-size:2rem;letter-spacing:-.02em;line-height:1.1">від 11 999 грн</p>
      <p class="muted" style="font-size:var(--fs-sm)">Ортодонтичне лікування / вирівнювання зубів. ${site.offers.installments}.</p>
      <button class="btn btn--block" type="button" data-lead="Безкоштовна консультація ортодонта" data-service="Ортодонтія">Безкоштовна консультація ортодонта</button>
    </div>`,
})}
<section class="section section--dark">
  <div class="container">${S.orthoFeature({ withLink: false })}</div>
</section>
<section class="section">
  <div class="container">
    ${S.head({ eyebrow: "Що ми лікуємо", title: "Повна ортодонтична допомога для дітей і дорослих" })}
    <div class="contact-cards">
      <div class="contact-card reveal"><span class="icon-wrap">${icon("scan")}</span><h3>Діагностика</h3><p class="muted">Повна діагностика та 3D-сканування: лікар одразу аналізує моделі та планує лікування.</p></div>
      <div class="contact-card reveal" style="--d:.06s"><span class="icon-wrap">${icon("tooth")}</span><h3>Брекети та елайнери</h3><p class="muted">Брекет-системи Damon, Pitts 21, American Orthodontics, 3M. Цифрове лікування капами Invisalign, Orthero.</p></div>
      <div class="contact-card reveal" style="--d:.12s"><span class="icon-wrap">${icon("award")}</span><h3>Функціональні апарати</h3><p class="muted">Лікування функціональними апаратами — зокрема для дітей. За потреби — гнатологічний супровід.</p></div>
    </div>
  </div>
</section>
<section class="section section--mint">
  <div class="container">${S.quizSection({ title: "Брекети чи елайнери? Підберемо за 1 хвилину", id: "quiz" })}</div>
</section>
<section class="section">
  <div class="container">
    <div class="head-row">
      ${S.head({ eyebrow: "Результати", title: "До та після лікування", lead: "Роботи лікарів L’DENT. Усі фото — за згодою пацієнтів." })}
      <a class="btn btn--ghost" href="results.html">Усі результати та відгуки${icon("arrow")}</a>
    </div>
    ${S.resultsGrid()}
  </div>
</section>
<section class="section section--white">
  <div class="container">${S.doctorsScroller({ list: orthoDoctors, eyebrow: "Ортодонти", title: "Ортодонти L’DENT", lead: "Лікарі, які ведуть ортодонтичне лікування в наших клініках." })}</div>
</section>
<section class="section section--ivory">
  <div class="container">${S.reviewsScroller()}</div>
</section>
<section class="section">
  <div class="container">${ctaBand({ title: "Запишіться на безкоштовну консультацію ортодонта", service: "Ортодонтія", id: "cta-ortho" })}</div>
</section>`,
};

/* ============================== DOCTORS ============================== */
const doctorsPage = {
  path: "doctors.html",
  nav: "doctors",
  title: "Лікарі L’DENT Clinic — ортодонти, імплантологи, ендодонтисти у Львові",
  description:
    "Команда L’DENT Clinic: ортодонти, хірурги-імплантологи, ортопеди, ендодонтисти, гігієністи та гнатолог. Досвід, членство у професійних асоціаціях і навчання кожного лікаря.",
  schema: graph(
    orgSchema(),
    breadcrumbSchema([{ name: "Лікарі", path: "doctors.html" }]),
    ...doctors.map((d) => ({ "@type": "Person", name: `${d.surname} ${d.name}`, jobTitle: d.role, worksFor: { "@id": site.domain + "/#organization" } }))
  ),
  body: () => `
${pageHero({
  crumbs: [{ label: "Лікарі" }],
  eyebrow: "Команда",
  title: "Лікарі L’DENT Clinic",
  lead: "Знайомтеся з лікарями до першого візиту: спеціалізація, досвід та курси, на яких вони вдосконалюють навички.",
})}
<section class="section section--tight">
  <div class="container">
    <div class="filters" role="group" aria-label="Фільтр за напрямом" data-filters>
      ${doctorFilters.map((f, i) => `<button class="chip-btn" type="button" aria-pressed="${i === 0}" data-filter="${f.id}">${f.label}</button>`).join("")}
    </div>
    <div class="doctor-list">
      ${doctors
        .map(
          (d) => `<article class="doctor-card reveal" id="${d.id}" data-tags="${d.tags.join(" ")}">
        <div class="doctor-card__photo">${img(`doctors/${d.photo}`, { widths: [360, 600], sizes: "(min-width: 820px) 300px, 100vw", alt: `${d.surname} ${d.name} — ${d.role}` })}</div>
        <div class="doctor-card__body">
          <h2>${d.surname}<span>${d.name}</span></h2>
          <p class="doctor-card__role">${d.role}</p>
          <div class="doctor-card__meta"><span class="tag">Досвід роботи ${d.experience}</span>${d.memberships.map((m) => `<span class="tag">${m}</span>`).join("")}</div>
          ${d.bio ? `<p class="muted">${d.bio}</p>` : ""}
          ${
            d.training.length
              ? `<details class="training"><summary>Удосконалення навичок (${d.training.length})${icon("chevron")}</summary><ul>${d.training.map((t) => `<li>${t}</li>`).join("")}</ul></details>`
              : ""
          }
          <div class="doctor-card__actions">
            <button class="btn" type="button" data-lead="Запис до лікаря: ${esc(d.surname + " " + d.name)}" data-service="Лікар: ${esc(d.surname + " " + d.name)}">Записатися до лікаря</button>
          </div>
        </div>
      </article>`
        )
        .join("")}
    </div>
  </div>
</section>
<section class="section section--ivory">
  <div class="container">
    ${S.head({ eyebrow: "Наша клініка та працівники", title: "Команда, з якою не страшно лікувати зуби" })}
    ${S.galleryGrid()}
  </div>
</section>
<section class="section">
  <div class="container">${ctaBand({ title: "Не знаєте, до кого записатися?", text: "Опишіть ситуацію адміністратору — він підбере лікаря потрібної спеціалізації та зручну клініку.", id: "cta-doctors" })}</div>
</section>`,
};

/* ============================== RESULTS & REVIEWS ============================== */
const resultsPage = {
  path: "results.html",
  nav: "results",
  title: "Результати лікування та відгуки пацієнтів — L’DENT Clinic Львів",
  description:
    "Фото до та після лікування в L’DENT Clinic та відгуки пацієнтів з Google Maps. Ортодонтія, реставрації, протезування.",
  schema: graph(orgSchema(), breadcrumbSchema([{ name: "Результати та відгуки", path: "results.html" }])),
  body: () => `
${pageHero({
  crumbs: [{ label: "Результати та відгуки" }],
  eyebrow: "Результати та відгуки",
  title: "Посмішки, якими пишаються наші лікарі",
  lead: "Фото до та після лікування й відгуки пацієнтів — без редагування.",
  aside: `<div class="svc-nav"><a href="#results">До та після</a><a href="#reviews">Відгуки</a></div>`,
})}
<section class="section" id="results">
  <div class="container">
    ${S.head({ eyebrow: "До та після", title: "Наші результати" })}
    ${S.resultsGrid()}
  </div>
</section>
<section class="section section--ivory" id="reviews">
  <div class="container">
    ${S.head({ eyebrow: "Відгуки з Google Maps", title: "Відгуки пацієнтів", lead: "Тексти наведено дослівно, з відповідями клініки. Натисніть «Оригінал», щоб побачити скриншот відгуку." })}
    ${S.reviewsGrid()}
  </div>
</section>
<section class="section">
  <div class="container">${ctaBand({ title: "Хочете такий самий результат?", text: "Почніть з безкоштовної консультації: лікар оцінить ситуацію та запропонує план лікування.", id: "cta-results" })}</div>
</section>`,
};

/* ============================== CONTACTS ============================== */
const contactsPage = {
  path: "contacts.html",
  nav: "contacts",
  title: "Контакти L’DENT Clinic — 3 клініки у Львові, телефони та графік",
  description:
    "L’DENT Clinic у Львові: вул. Лемківська, 26; вул. Стрийська, 108; 6-й Скнилівський провулок, 7. Пн–Сб 09:00–20:00. Телефони: +38 (097) 310-24-24, +38 (067) 250-25-24, +38 (097) 513-20-24.",
  schema: graph(orgSchema(), breadcrumbSchema([{ name: "Контакти", path: "contacts.html" }])),
  body: () => `
${pageHero({
  crumbs: [{ label: "Контакти" }],
  eyebrow: "Контакти",
  title: "Три клініки L’DENT у Львові",
  lead: `Працюємо з понеділка по суботу з 09:00 до 20:00. Зателефонуйте або залиште заявку — ${site.callbackPromise.toLowerCase()}.`,
})}
<section class="section section--tight">
  <div class="container">
    <div class="contact-cards">
      <div class="contact-card reveal">
        <span class="icon-wrap">${icon("phone")}</span>
        <h2>Телефони</h2>
        <div class="contact-lines">${site.phones.map((p) => `<a href="tel:${p.tel}" data-call>${p.display}</a>`).join("")}</div>
      </div>
      <div class="contact-card reveal" style="--d:.06s">
        <span class="icon-wrap">${icon("clock")}</span>
        <h2>Графік роботи</h2>
        <p>Понеділок — субота<br>09:00–20:00</p>
        <p class="muted" style="font-size:var(--fs-sm)">Однаковий для всіх трьох клінік</p>
      </div>
      <div class="contact-card reveal" style="--d:.12s">
        <span class="icon-wrap">${icon("chat")}</span>
        <h2>Соцмережі</h2>
        <div class="contact-lines">${site.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.name} ${esc(s.handle)}</a>`).join("")}</div>
      </div>
    </div>
  </div>
</section>
<section class="section section--ivory">
  <div class="container">
    ${S.head({ eyebrow: "Адреси", title: "Оберіть зручну клініку на карті" })}
    ${S.locationsSection({ heading: false, phones: false })}
  </div>
</section>
<section class="section">
  <div class="container">${ctaBand({ title: "Залиште заявку на прийом", id: "cta-contacts" })}</div>
</section>`,
};

/* ============================== PRIVACY ============================== */
const privacyPage = {
  path: "privacy.html",
  nav: "",
  title: "Політика конфіденційності — L’DENT Clinic",
  description: "Як L’DENT Clinic обробляє персональні дані, залишені через форми на сайті.",
  body: () => `
${pageHero({ crumbs: [{ label: "Політика конфіденційності" }], title: "Політика конфіденційності" })}
<section class="section section--tight">
  <div class="container prose">
    <!-- Текст політики підлягає перевірці та погодженню клінікою. -->
    <p>Ця політика пояснює, які дані ви залишаєте через форми на сайті L’DENT Clinic і як вони використовуються.</p>
    <h2>Які дані ми отримуємо</h2>
    <ul>
      <li>ім’я та номер телефону, які ви вказуєте у формі заявки;</li>
      <li>додаткову інформацію, яку ви обираєте у формі або тесті: бажану клініку, напрям лікування, вік пацієнта, бажані терміни;</li>
      <li>технічні дані про джерело переходу на сайт (UTM-мітки) та знеособлену статистику відвідувань.</li>
    </ul>
    <h2>Для чого ми використовуємо дані</h2>
    <p>Дані використовуються лише для того, щоб зв’язатися з вами, відповісти на запитання та записати на прийом, а також для покращення роботи сайту.</p>
    <h2>Передача третім особам</h2>
    <p>Ми не продаємо та не передаємо ваші персональні дані третім особам, окрім випадків, передбачених законодавством України. Для аналітики сайт може використовувати сервіси Google та Meta.</p>
    <h2>Ваші права</h2>
    <p>Ви можете попросити уточнити, змінити або видалити свої дані, зателефонувавши за номером <a href="tel:${site.phones[0].tel}">${site.phones[0].display}</a>.</p>
  </div>
</section>`,
};

/* ============================== THANKS ============================== */
const thanksPage = {
  path: "thanks.html",
  nav: "",
  noindex: true,
  bodyAttrs: 'data-page="thanks"',
  title: "Дякуємо, заявку прийнято — L’DENT Clinic",
  description: "Ваша заявка прийнята. Адміністратор L’DENT Clinic зателефонує найближчим часом.",
  body: () => `
<section class="center-page">
  <div class="container center-page__box">
    <span class="center-page__icon">${icon("check")}</span>
    <h1>Дякуємо, вашу заявку прийнято</h1>
    <p class="lead">Ми зв’яжемося з вами найближчим часом — зазвичай протягом 30 хвилин у робочий час (${site.hours}).</p>
    <p class="demo-note" data-demo-note hidden>Демо-режим: на тестовому домені форма не надсилає дані. На сайті ldentclinic.com.ua заявка потрапить до адміністратора.</p>
    <p class="muted">Хочете швидше? Зателефонуйте нам:</p>
    <div class="contact-lines">${site.phones.map((p) => `<a href="tel:${p.tel}" data-call>${p.display}</a>`).join("")}</div>
    <div class="btn-row">
      <a class="btn btn--dark" href="index.html">На головну</a>
      <a class="btn btn--ghost" href="doctors.html">Познайомитися з лікарями</a>
    </div>
  </div>
</section>`,
};

/* ============================== 404 ============================== */
const notFound = {
  path: "404.html",
  nav: "",
  noindex: true,
  title: "Сторінку не знайдено — L’DENT Clinic",
  description: "Сторінку не знайдено.",
  body: () => `
<section class="center-page">
  <div class="container center-page__box">
    <span class="center-page__icon">${icon("tooth")}</span>
    <h1>Сторінку не знайдено</h1>
    <p class="lead">Можливо, посилання застаріло. Оберіть потрібний розділ або залиште заявку — ми допоможемо.</p>
    <div class="btn-row">
      <a class="btn btn--dark" href="index.html">На головну</a>
      <a class="btn btn--ghost" href="services.html">Послуги та ціни</a>
      <button class="btn" type="button" data-lead="Запис на консультацію">Записатися</button>
    </div>
  </div>
</section>`,
};

export const pages = [home, servicesPage, orthoPage, doctorsPage, resultsPage, contactsPage, privacyPage, thanksPage, notFound];
