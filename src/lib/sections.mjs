import { site, clinics, services, prices, reasons, brands, doctors, gallery, results, quiz, faq } from "../data/site.mjs";
import { esc, icon, img, initials } from "./helpers.mjs";
import { leadForm } from "./layout.mjs";
import { readFileSync } from "node:fs";

const reviews = JSON.parse(readFileSync(new URL("../data/reviews.json", import.meta.url)));

export const head = ({ eyebrow, title, lead, cls = "", tag = "h2" }) => `<div class="section-head ${cls} reveal">
  ${eyebrow ? `<span class="eyebrow"><i class="wire"></i>${eyebrow}</span>` : ""}
  <${tag} class="h2">${title}</${tag}>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
</div>`;

/* ---------- Brands strip ---------- */
export function brandStrip() {
  const all = [...brands.orthodontics, ...brands.implants, ...brands.whitening];
  const group = (hidden) =>
    `<div class="marquee__group"${hidden ? ' aria-hidden="true"' : ""}>${all.map((b) => `<span class="marquee__item">${b}</span>`).join("")}</div>`;
  return `<section class="brands" aria-label="Системи та матеріали, з якими ми працюємо">
  <div class="container brands__inner">
    <p class="brands__label">Системи та матеріали, з якими працюємо</p>
    <div class="marquee"><div class="marquee__track">${group(false)}${group(true)}</div></div>
  </div>
</section>`;
}

/* ---------- Services accordion (home) ---------- */
export function servicesAccordion() {
  const rows = services
    .map((s, i) => {
      const open = i === 0;
      const more = s.url || `services.html#${s.id}`;
      return `<div class="svc__item${open ? " is-open" : ""}">
      <h3>
        <button class="svc__toggle" type="button" aria-expanded="${open}" aria-controls="svc-${s.id}" id="svc-btn-${s.id}">
          <span class="svc__num">0${i + 1}</span>
          <span class="svc__title">${s.title}<span class="svc__sub">${s.lead}</span></span>
          <span class="svc__plus" aria-hidden="true"></span>
        </button>
      </h3>
      <div class="svc__panel" id="svc-${s.id}" role="region" aria-labelledby="svc-btn-${s.id}">
        <div>
          <div class="svc__body">
            <div>
              <ul class="checklist">${s.items.map((it) => `<li>${it}</li>`).join("")}</ul>
              <div class="svc__foot">
                ${s.price ? `<span class="price-tag">${s.price.label.split(" / ")[0]}: <b>${s.price.value}</b></span>` : ""}
                <button class="btn btn--sm" type="button" data-lead="Запис: ${esc(s.title)}" data-service="${esc(s.title)}">Записатися</button>
                <a class="link-arrow" href="${more}">Детальніше${icon("arrow")}</a>
              </div>
            </div>
            ${img(`clinic/${s.image}`, { widths: [480], sizes: "200px", alt: s.title })}
          </div>
        </div>
      </div>
    </div>`;
    })
    .join("");
  return `<div class="services">
    <div class="services__aside reveal">
      <span class="eyebrow"><i class="wire"></i>Напрями лікування</span>
      <h2 class="h2">Виправлення прикусу, лікування, відновлення та протезування зубів <span class="mark">в одному місці</span></h2>
      <p class="lead">Усі спеціалісти — під одним дахом: від першої консультації до готової посмішки. Не потрібно шукати різних лікарів у різних клініках.</p>
      <div class="flex-cta mt-2">
        <button class="btn btn--dark" type="button" data-lead="Запис на консультацію">Записатися на консультацію</button>
        <a class="link-arrow" href="services.html">Усі послуги та ціни${icon("arrow")}</a>
      </div>
    </div>
    <div class="svc" data-accordion>${rows}</div>
  </div>`;
}

/* ---------- Orthodontics feature (dark) ---------- */
export function orthoFeature({ withLink = true } = {}) {
  return `<div class="feature">
    <div class="feature__media reveal">
      ${img("clinic/clinic-12", { widths: [480, 1000], sizes: "(min-width: 1000px) 45vw, 100vw", alt: "Ортодонт L’DENT тримає прозорі елайнери" })}
      <div class="feature__price"><span>Ортодонтичне лікування</span><b>від 11 999 грн</b></div>
    </div>
    <div class="reveal" style="--d:.1s">
      <span class="eyebrow"><i class="wire"></i>Наша спеціалізація</span>
      <h2 class="h2 mt-1">Виправимо неправильний прикус або дефект зубного ряду — брекетами чи елайнерами</h2>
      <p class="lead mt-1">Наш ортодонт добере найбільш ефективний спосіб лікування саме ваших зубів. За можливості відновимо форму та функціональність зуба без використання імплантів.</p>
      <div class="compare">
        <div class="compare__col">
          <h3>Брекет-системи</h3>
          <p>Звичні брекет-системи американського виробництва — для дітей і дорослих.</p>
          <ul class="checklist"><li>Damon, Pitts 21, American Orthodontics, 3M</li><li>Лікування функціональними апаратами</li></ul>
        </div>
        <div class="compare__col">
          <h3>Елайнери (капи)</h3>
          <p>Прозорі тонкі елайнери — цифрове ортодонтичне лікування.</p>
          <ul class="checklist"><li>Invisalign, Orthero</li><li>Повна цифрова діагностика та 3D-сканування</li></ul>
        </div>
      </div>
      <div class="flex-cta mt-2">
        <a class="btn btn--lg" href="#quiz">Підібрати метод лікування${icon("arrow")}</a>
        ${withLink ? `<a class="btn btn--lg btn--ghost" href="orthodontics.html">Про виправлення прикусу</a>` : ""}
      </div>
    </div>
  </div>`;
}

/* ---------- Quiz (questions from the original site's quiz) ---------- */
export function quizSection({ title = "Підберемо лікування за 1 хвилину", id = "quiz" } = {}) {
  const opts = (name, arr, cols2 = false) =>
    `<div class="options${cols2 ? " options--2" : ""}">${arr
      .map(
        (o, i) =>
          `<div class="option"><input type="radio" name="${name}" id="${id}-${name}-${i}" value="${esc(o)}"><label for="${id}-${name}-${i}">${o}</label></div>`
      )
      .join("")}</div>`;
  return `<div class="quiz-wrap" id="${id}">
    <div class="quiz-wrap__aside reveal">
      <span class="eyebrow"><i class="wire"></i>Тест · 3 запитання</span>
      <h2 class="h2">${title}</h2>
      <p class="lead">Дайте відповідь на 3 короткі запитання та отримайте безкоштовну консультацію нашого лікаря.</p>
      <ul class="quiz-perks">
        <li>${icon("gift")}<span>${site.offers.freeConsult}</span></li>
        <li>${icon("phone")}<span>${site.callbackPromise} та підберемо зручний час</span></li>
        <li>${icon("card")}<span>${site.offers.installments}</span></li>
      </ul>
    </div>
    <div class="quiz reveal" style="--d:.1s" data-quiz>
      <div class="quiz__top"><span data-quiz-label>Запитання 1 з 4</span><span>~1 хв</span></div>
      <div class="quiz__progress" aria-hidden="true"><i data-quiz-bar></i></div>
      <form action="${site.formEndpoint}" method="post" novalidate data-lead-form data-quiz-form>
        <input type="hidden" name="source" value="quiz">
        <input type="hidden" name="service" value="">
        <fieldset class="quiz__step" data-step="1">
          <legend>Яка причина звернення в клініку?</legend>
          ${opts("reason", quiz.reason)}
        </fieldset>
        <fieldset class="quiz__step" data-step="2" hidden>
          <legend>Вкажіть вік пацієнта</legend>
          ${opts("age", quiz.age, true)}
        </fieldset>
        <fieldset class="quiz__step" data-step="3" hidden>
          <legend>Коли вам потрібні наші послуги?</legend>
          ${opts("when", quiz.when, true)}
        </fieldset>
        <fieldset class="quiz__step" data-step="4" hidden>
          <legend>Куди надіслати запрошення на безкоштовну консультацію?</legend>
          <div class="quiz__summary" data-quiz-summary></div>
          <div class="form">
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
            <button class="btn btn--lg btn--block" type="submit">Отримати безкоштовну консультацію${icon("arrow")}</button>
            <p class="form__status" role="alert" aria-live="assertive"></p>
            <p class="form__consent">Натискаючи кнопку, ви погоджуєтесь з <a href="privacy.html">умовами обробки персональних даних</a>.</p>
          </div>
        </fieldset>
        <div class="quiz__nav">
          <button class="quiz__back" type="button" data-quiz-back hidden>${icon("arrow-left")}Назад</button>
          <button class="btn" type="button" data-quiz-next disabled>Далі${icon("arrow")}</button>
        </div>
      </form>
    </div>
  </div>`;
}

/* ---------- Before / after ---------- */
export function resultsGrid({ limit = 8 } = {}) {
  return `<div class="results-grid" data-gallery="results">${results
    .slice(0, limit)
    .map(
      (r, i) => `<a class="result reveal" style="--d:${(i % 4) * 0.06}s" href="assets/img/results/${r.img}-1000.webp" data-lightbox="results" data-caption="${esc(r.alt)}">
        ${img(`results/${r.img}`, { widths: [480, 1000], sizes: "(min-width: 900px) 25vw, 50vw", alt: r.alt })}
        <span class="result__zoom">${icon("zoom")}</span>
      </a>`
    )
    .join("")}</div>
  <p class="note mt-2">${icon("check")}Усі фото викладені за згодою пацієнтів.</p>`;
}

/* ---------- Why us + steps ---------- */
export function whySection() {
  return `<div class="why">
    <div class="why__media reveal">
      ${img("clinic/clinic-06", { widths: [480, 1000], sizes: "(min-width: 1000px) 28vw, 55vw", alt: "Лікар аналізує 3D-знімок щелепи" })}
      ${img("clinic/clinic-08", { widths: [480, 1000], sizes: "(min-width: 1000px) 22vw, 45vw", alt: "Лікар пояснює пацієнту план лікування" })}
    </div>
    <div class="reveal" style="--d:.1s">
      <span class="eyebrow"><i class="wire"></i>Чому L’DENT</span>
      <h2 class="h2 mt-1">Лікуємо не окремий зуб, а посмішку та здоров’я ротової порожнини в цілому</h2>
      <p class="lead mt-1">Наша головна мета — виходити за рамки звичайного лікування та створити комфортне й комплексне середовище для вашої посмішки.</p>
      <ol class="why__list">${reasons.map((r) => `<li><div><h3>${r.title}</h3><p>${r.text}</p></div></li>`).join("")}</ol>
    </div>
  </div>`;
}

export function stepsSection() {
  const steps = [
    { t: "Заявка", d: "Залиште номер або зателефонуйте. Адміністратор передзвонить протягом 30 хвилин." },
    { t: "Консультація та діагностика", d: "Огляд спеціаліста та 3D-сканування — точні дані в реальному часі. Консультація безкоштовна до кінця місяця." },
    { t: "Індивідуальний план", d: "Лікар пояснює план лікування та реабілітації і добирає найбільш ефективний спосіб." },
    { t: "Лікування", d: "Усі спеціалісти в одному місці, 3 клініки у Львові. Можлива оплата частинами від monobank та ПриватБанку." },
  ];
  return `<ol class="steps">${steps
    .map((s, i) => `<li class="step reveal" style="--d:${i * 0.08}s"><span class="step__mark">0${i + 1}</span><h3>${s.t}</h3><p>${s.d}</p></li>`)
    .join("")}</ol>`;
}

/* ---------- Prices ---------- */
export function priceList({ withAside = true, title = "Ціни на стоматологічні послуги в L’DENT Clinic" } = {}) {
  const list = `<ul class="price-list">${prices
    .map(
      (p) => `<li class="price-row reveal">
      <div><h3>${p.title}</h3><p>${p.text}</p></div>
      <div class="price-row__value"><b>${p.value}</b><button class="link-arrow" type="button" data-lead="Запис: ${esc(p.title)}" data-service="${esc(p.title)}">Записатися${icon("arrow")}</button></div>
    </li>`
    )
    .join("")}</ul>
    <p class="price-foot">Остаточна вартість залежить від клінічної ситуації та визначається лікарем після консультації і діагностики.</p>`;
  if (!withAside) return list;
  return `<div class="prices">
    <div class="prices__aside reveal">
      <span class="eyebrow"><i class="wire"></i>Ціни</span>
      <h2 class="h2">${title}</h2>
      <p class="lead">Точний план і вартість лікування лікар складає після консультації — безкоштовної до кінця місяця.</p>
      <div class="pay-card">
        ${icon("card")}
        <strong>Оплата частинами</strong>
        <p>Лікування можна оплатити частинами від monobank та ПриватБанку.</p>
      </div>
      <button class="btn btn--dark mt-2" type="button" data-lead="Дізнатися вартість лікування">Дізнатися вартість мого лікування</button>
    </div>
    <div>${list}</div>
  </div>`;
}

/* ---------- Doctors ---------- */
export function doctorCard(d, { link = true } = {}) {
  return `<article class="doc">
    <div class="doc__photo">
      ${img(`doctors/${d.photo}`, { widths: [360, 600], sizes: "(min-width: 1100px) 22vw, (min-width: 760px) 30vw, 75vw", alt: `${d.surname} ${d.name} — ${d.role}` })}
      <span class="doc__exp">Досвід ${d.experience}</span>
    </div>
    <div class="doc__body">
      <h3 class="doc__name">${d.surname}<span>${d.name}</span></h3>
      <p class="doc__role">${d.role}</p>
    </div>
    ${link ? `<a class="doc__link" href="doctors.html#${d.id}" aria-label="Детальніше про лікаря: ${d.surname} ${d.name}"></a>` : ""}
  </article>`;
}

export function doctorsScroller({ list = doctors, title = "Лікарі, яким довіряють свою посмішку", eyebrow = "Команда", lead = "Ортодонти, хірурги-імплантологи, ортопеди, ендодонтисти, гігієністи та гнатолог — постійно вдосконалюють навички на профільних курсах в Україні та за кордоном." } = {}) {
  return `<div class="scroller" data-scroller>
    <div class="head-row">
      ${head({ eyebrow, title, lead })}
      <div class="scroller__ctrl">
        <button class="icon-btn" type="button" aria-label="Попередні" data-prev>${icon("arrow-left")}</button>
        <button class="icon-btn" type="button" aria-label="Наступні" data-next>${icon("arrow")}</button>
      </div>
    </div>
    <div class="scroller__track" data-track tabindex="0" aria-label="Лікарі клініки">${list.map((d) => doctorCard(d)).join("")}</div>
    <div class="flex-cta mt-2"><a class="btn btn--ghost" href="doctors.html">Усі лікарі та їхнє навчання${icon("arrow")}</a></div>
  </div>`;
}

/* ---------- Reviews ---------- */
export function reviewCard(r, { reply = false } = {}) {
  const long = r.text.length > 330;
  return `<article class="review">
    <div class="review__head">
      <span class="stars" role="img" aria-label="Оцінка ${r.rating} з 5">${icon("star").repeat(r.rating)}</span>
      <span class="review__src">Відгук з ${r.source}</span>
    </div>
    <p class="review__text${long ? " is-clamped" : ""}">${esc(r.text)}</p>
    ${long ? `<button class="review__more" type="button" data-expand>Читати повністю</button>` : ""}
    ${reply && r.reply ? `<p class="review__reply"><b>Відповідь клініки:</b> ${esc(r.reply)}</p>` : ""}
    <div class="review__foot">
      <span class="avatar" aria-hidden="true">${initials(r.author)}</span>
      <span class="review__author">${esc(r.author)}<small>Пацієнт L’DENT</small></span>
      <a class="review__proof" href="${r.screenshot}" data-lightbox="proof-${r.id}" data-caption="Скриншот відгуку: ${esc(r.author)}, ${r.source}">Оригінал</a>
    </div>
  </article>`;
}

// Strongest, most specific reviews first (selection only, texts are verbatim).
const FEATURED = [10, 13, 8, 3, 7, 9, 1, 11, 2];

export function reviewsScroller() {
  const list = FEATURED.map((id) => reviews.find((r) => r.id === id));
  return `<div class="scroller reviews" data-scroller>
    <div class="head-row">
      ${head({ eyebrow: "Відгуки пацієнтів", title: "Що кажуть пацієнти після лікування", lead: "Реальні відгуки з Google Maps — без редагування. Біля кожного є скриншот оригіналу." })}
      <div class="scroller__ctrl">
        <button class="icon-btn" type="button" aria-label="Попередні відгуки" data-prev>${icon("arrow-left")}</button>
        <button class="icon-btn" type="button" aria-label="Наступні відгуки" data-next>${icon("arrow")}</button>
      </div>
    </div>
    <div class="scroller__track" data-track tabindex="0" aria-label="Відгуки пацієнтів">${list.map((r) => reviewCard(r)).join("")}</div>
    <div class="flex-cta mt-2"><a class="btn btn--ghost" href="results.html#reviews">Усі відгуки (${reviews.length})${icon("arrow")}</a></div>
  </div>`;
}

export function reviewsGrid() {
  return `<div class="reviews-grid">${reviews.map((r) => reviewCard(r, { reply: true })).join("")}</div>`;
}

/* ---------- About + gallery ---------- */
export function aboutSection() {
  return `<div class="about">
    <div class="reveal">
      <span class="eyebrow"><i class="wire"></i>Про клініку</span>
      <h2 class="h2 mt-1">Вас вітає стоматологічна клініка L’DENT</h2>
      <p class="lead mt-1">Наша головна мета — виходити за рамки звичайного лікування, намагаючись створити комфортне та комплексне середовище для вашої посмішки та здоров’я ротової порожнини в цілому.</p>
      <p class="about__quote">Завдяки 3D-скануванню стоматолог одразу аналізує моделі, за потреби виправляє їх та планує ефективне лікування.</p>
      <div class="flex-cta mt-2">
        <button class="btn" type="button" data-lead="Запис на консультацію">Записатися на консультацію</button>
        <a class="link-arrow" href="contacts.html">Адреси клінік${icon("arrow")}</a>
      </div>
    </div>
    <div class="about__media reveal" style="--d:.1s">
      ${img("clinic/team", { widths: [600, 1000], sizes: "(min-width: 1000px) 45vw, 100vw", alt: "Команда лікарів та асистентів L’DENT Clinic" })}
    </div>
  </div>`;
}

export function galleryGrid(list = gallery) {
  return `<div class="gallery">${list
    .map(
      (g, i) => `<a class="reveal${g.wide ? " is-wide" : ""}" style="--d:${(i % 4) * 0.05}s" href="assets/img/clinic/${g.img}-1000.webp" data-lightbox="clinic" data-caption="${esc(g.alt)}">
      ${img(`clinic/${g.img}`, { widths: [480, 1000], sizes: g.wide ? "(min-width: 760px) 50vw, 100vw" : "(min-width: 760px) 25vw, 50vw", alt: g.alt })}
    </a>`
    )
    .join("")}</div>`;
}

/* ---------- FAQ ---------- */
export function faqSection(list = faq) {
  return `<div class="faq">
    <div class="reveal">
      <span class="eyebrow"><i class="wire"></i>Часті запитання</span>
      <h2 class="h2 mt-1">Відповіді на запитання перед першим візитом</h2>
      <p class="lead mt-1">Не знайшли відповідь? Зателефонуйте — адміністратор усе пояснить.</p>
      <div class="contact-lines mt-2">${site.phones.map((p) => `<a href="tel:${p.tel}" data-call>${p.display}</a>`).join("")}</div>
    </div>
    <div class="faq__list reveal" style="--d:.1s">${list
      .map((f) => `<details class="faq__item"><summary>${f.q}<span class="svc__plus" aria-hidden="true"></span></summary><p>${f.a}</p></details>`)
      .join("")}</div>
  </div>`;
}

export function faqSchema(list = faq) {
  return {
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/* ---------- Locations ---------- */
export function locationsSection({ heading = true, phones = true } = {}) {
  const first = clinics[0];
  const tabs = clinics
    .map(
      (c, i) => `<button class="loc" type="button" role="tab" aria-selected="${i === 0}" aria-controls="map-panel" data-loc='${esc(
        JSON.stringify({ name: c.full, address: c.address, map: c.map, route: c.route, hours: c.hours })
      )}'>
      <span class="loc__pin">${icon("pin")}</span>
      <span><span class="loc__title">${c.address}</span><span class="loc__meta" style="display:block">${c.hours}</span></span>
      ${icon("arrow")}
    </button>`
    )
    .join("");
  return `${heading ? head({ eyebrow: "Контакти", title: "3 клініки у Львові — оберіть зручну", lead: `Працюємо ${site.hours.replace("Пн–Сб", "з понеділка по суботу,")}.`, cls: "" }) : ""}
  <div class="locations">
    <div class="loc-list reveal">
      <div class="loc-list" role="tablist" aria-label="Адреси клінік">${tabs}</div>
      ${phones ? `<div class="contact-card" style="margin-top:.5rem">
        <h3>Телефони</h3>
        <div class="contact-lines">${site.phones.map((p) => `<a href="tel:${p.tel}" data-call>${p.display}</a>`).join("")}</div>
      </div>` : ""}
    </div>
    <div class="map reveal" id="map-panel" role="tabpanel" data-map>
      <div class="map__card">
        <span class="eyebrow">${icon("pin")}L’DENT Clinic</span>
        <h3 data-map-title>${first.full}</h3>
        <p class="muted" data-map-hours>${first.hours}</p>
        <div class="map__actions">
          <button class="btn btn--sm btn--dark" type="button" data-map-load>Показати на карті</button>
          <a class="btn btn--sm btn--ghost" href="${first.route}" target="_blank" rel="noopener" data-map-route>Прокласти маршрут</a>
        </div>
      </div>
    </div>
  </div>`;
}
