// Single source of truth for the site's content.
// Every fact here comes from the original site ldentclinic.com.ua (December 2026).
// Do not add claims that the clinic has not published.

export const site = {
  name: "L’DENT Clinic",
  shortName: "L’DENT",
  domain: "https://www.ldentclinic.com.ua",
  city: "Львів",
  hours: "Пн–Сб 09:00–20:00",
  hoursShort: "09:00–20:00",
  openingHoursSpec: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" },
  callbackPromise: "Зателефонуємо протягом 30 хвилин",
  // Forms POST here on the production server (the original handler).
  formEndpoint: "thanks.php",
  productionHost: "ldentclinic.com.ua",
  phones: [
    { display: "+38 (097) 310-24-24", tel: "+380973102424" },
    { display: "+38 (067) 250-25-24", tel: "+380672502524" },
    { display: "+38 (097) 513-20-24", tel: "+380975132024" },
  ],
  socials: [
    { name: "Instagram", handle: "@ldent_clinic", url: "https://instagram.com/ldent_clinic", icon: "instagram" },
    { name: "Facebook", handle: "L’DENT Clinic", url: "https://www.facebook.com/profile.php?id=100076371273423", icon: "facebook" },
    { name: "TikTok", handle: "@ldentclinik", url: "https://www.tiktok.com/@ldentclinik", icon: "tiktok" },
  ],
  // Original "offer" chips from the hero of the old site.
  offers: {
    award: "Найкраща ортодонтична клініка Львова за версією UBA",
    awardNote: "Ukrainian Business Award — Business of the Year 2024",
    installments: "Оплата частинами від monobank та ПриватБанк",
    freeConsult: "Консультація спеціаліста до кінця місяця безкоштовна",
  },
  tracking: {
    gtm: "GTM-KTCT92GR",
    adsId: "AW-16638654596",
    leadConversion: "AW-16638654596/ULDeCKeIscIZEITx9v09",
    callConversion: "AW-16512164279/SVl4CJOOhaEZELfDzsE9",
    pixels: ["106745898213079", "942730260288159"],
    binotel: "d5alp9nam2sbv6j372s8",
    fbDomainVerification: "ra7t3p8eli3or4i0tommukl6hv7ddy",
  },
};

export const clinics = [
  {
    id: "lemkivska",
    name: "Лемківська",
    address: "вул. Лемківська, 26",
    full: "м. Львів, вул. Лемківська, 26",
    hours: "Пн–Сб 09:00–20:00",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2572.4163371100167!2d24.026263699999998!3d49.8534235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473add090ec259fb%3A0xd4e7f621f26040ec!2z0LLRg9C70LjRhtGPINCb0LXQvNC60ZbQstGB0YzQutCwLCAyNiwg0JvRjNCy0ZbQsiwg0JvRjNCy0ZbQstGB0YzQutCwINC-0LHQu9Cw0YHRgtGMLCDQo9C60YDQsNGX0L3QsCwgNzkwMDA!5e0!3m2!1suk!2spl!4v1699456295339!5m2!1suk!2spl",
    route: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вулиця Лемківська, 26"),
    geo: [49.8534235, 24.0262637],
  },
  {
    id: "stryiska",
    name: "Стрийська",
    address: "вул. Стрийська, 108",
    full: "м. Львів, вул. Стрийська, 108",
    hours: "Пн–Сб 09:00–20:00",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2574.6314502912633!2d24.015526599999994!3d49.81179609999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473ae739662d2a57%3A0x1468a848bc4e7754!2z0LLRg9C70LjRhtGPINCh0YLRgNC40LnRgdGM0LrQsCwgMTA4LCDQm9GM0LLRltCyLCDQm9GM0LLRltCy0YHRjNC60LAg0L7QsdC70LDRgdGC0YwsINCj0LrRgNCw0ZfQvdCwLCA3OTAwMA!5e0!3m2!1suk!2spl!4v1699456312775!5m2!1suk!2spl",
    route: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вулиця Стрийська, 108"),
    geo: [49.8117961, 24.0155266],
  },
  {
    id: "sknylivskyi",
    name: "Скнилівський",
    address: "6-й Скнилівський провулок, 7",
    full: "м. Львів, 6-й Скнилівський провулок, 7",
    hours: "Пн–Сб 09:00–20:00",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1478.7759539546412!2d24.015540038252333!3d49.81053666056428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473ae7eca611f075%3A0x7931d09f9326046d!2z0JbQmiDQndCw0YbRltC-0L3QsNC70YzQvdC40Lk!5e0!3m2!1suk!2spl!4v1730725683494!5m2!1suk!2spl",
    route: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, 6-й Скнилівський провулок, 7"),
    geo: [49.8105367, 24.01554],
  },
];

// Six treatment directions — wording from the original "Послуги" block.
export const services = [
  {
    id: "orthodontics",
    title: "Ортодонтія",
    lead: "Виправлення прикусу брекетами та елайнерами — для дітей і дорослих.",
    items: [
      "Лікування брекет-системами Damon, Pitts 21, American Orthodontics",
      "Цифрове ортодонтичне лікування капами Invisalign, Orthero",
      "Повна діагностика та лікування дітей і дорослих",
      "Лікування функціональними апаратами",
    ],
    price: { label: "Ортодонтичне лікування / вирівнювання зубів", value: "від 11 999 грн" },
    image: "clinic-12",
    url: "orthodontics.html",
  },
  {
    id: "prosthetics",
    title: "Протезування",
    lead: "Відновлення зубів коронками, накладками та вінірами.",
    items: [
      "Ортопедичні конструкції, накладки та коронки",
      "Встановлення вінірів",
      "Знімне протезування",
    ],
    price: { label: "Керамічні вініри", value: "300 $" },
    image: "clinic-08",
  },
  {
    id: "therapy",
    title: "Терапія, ендодонтія",
    lead: "Лікування карієсу, пульпіту та художня реставрація.",
    items: [
      "Лікування карієсу",
      "Художня реставрація",
      "Лікування пульпіту та періодонтиту",
    ],
    price: { label: "Композитна реставрація", value: "від 1 800 грн" },
    image: "clinic-09",
  },
  {
    id: "surgery",
    title: "Хірургія та імплантація",
    lead: "Імплантати провідних світових виробників і складні видалення.",
    items: [
      "Встановлення імплантатів провідних світових виробників Osstem, Neodent, Straumann",
      "Кісткова аугментація різного рівня складності",
      "Пластика м’яких тканин",
      "Імплантація зубів за системою All-on-4 / All-on-6",
      "Видалення зубів мудрості будь-якої складності",
      "Корекція вуздечок губи та язика",
    ],
    price: { label: "Зубні імплантати", value: "від 400 $" },
    image: "clinic-07",
  },
  {
    id: "hygiene",
    title: "Гігієна та відбілювання",
    lead: "Професійна чистка, відбілювання та догляд за яснами.",
    items: [
      "Комплексна чистка з використанням ультразвуку та апарату Prophyflex 4",
      "Відбілювання зубів",
      "Пародонтологічний супровід",
      "Закритий кюретаж",
      "Лікування захворювань ясен",
    ],
    price: { label: "Гігієна зубів", value: "від 2 000 грн" },
    image: "clinic-05",
  },
  {
    id: "gnathology",
    title: "Гнатологія",
    lead: "Лікування розладів скронево-нижньощелепних суглобів і бруксизму.",
    items: [
      "Лікування захворювань та розладів скронево-нижньощелепних суглобів",
      "Функціональна адаптація пацієнтів з м’язовими спазмами щелепно-лицевої ділянки та бруксизмом",
    ],
    price: null,
    image: "clinic-03",
  },
];

// Price list — current prices from the original "Ціни" block.
export const prices = [
  { title: "Ортодонтичне лікування / вирівнювання зубів", text: "Прозорі тонкі елайнери або звичні брекет-системи", value: "від 11 999 грн", service: "orthodontics" },
  { title: "Зубні імплантати", text: "Титанові імплантати корейської та швейцарської якості з гарантією", value: "від 400 $", service: "surgery" },
  { title: "Керамічні вініри", text: "Керамічні реставрації товщиною від 0,1 мм, які зроблять вашу посмішку ідеальною", value: "300 $", service: "prosthetics" },
  { title: "Композитна реставрація", text: "Лікування карієсу під мікроскопом з використанням матеріалів найвищої світової якості", value: "від 1 800 грн", service: "therapy" },
  { title: "Професійне відбілювання", text: "Відбілювання системами Opalescence Boost, Beyond, Philips Zoom", value: "від 4 000 грн", service: "hygiene" },
  { title: "Гігієна зубів", text: "Мануальне видалення зубного нальоту та каменю з підбором засобів гігієни", value: "від 2 000 грн", service: "hygiene" },
  { title: "Видалення зубів", text: "Безболісне видалення зуба з повним супроводом лікаря-хірурга після процедури", value: "від 2 000 грн", service: "surgery" },
];

// "Чому ми?" + "Консультація ортодонта" / "Матеріали найкращої якості".
export const reasons = [
  { title: "Індивідуальний план", text: "Розробка індивідуального плану лікування та реабілітації." },
  { title: "Комплексний підхід", text: "Застосування комплексного підходу до проблеми кожного пацієнта." },
  { title: "Новітня діагностика", text: "Використання новітніх методів діагностики та лікування. 3D-сканування дає точні дані в реальному часі." },
  { title: "Цифрові технології", text: "Застосування цифрових технологій, імплантатів та інновацій." },
];

export const brands = {
  orthodontics: ["Damon", "Pitts 21", "American Orthodontics", "3M", "Invisalign", "Orthero"],
  implants: ["Osstem", "Neodent", "Straumann"],
  whitening: ["Opalescence Boost", "Beyond", "Philips Zoom"],
};

export const doctors = [
  {
    id: "savchyn",
    surname: "Савчин",
    name: "Софія Вікторівна",
    role: "Засновниця L’DENT, головний лікар, ортодонт",
    tags: ["orthodontics"],
    experience: "15 років",
    bio: "Засновниця мережі клінік L’DENT. Викладач кафедри ортодонтії ЛНМУ ім. Данила Галицького, член асоціації ортодонтів України. Доктор філософії за спеціальністю «Стоматологія».",
    memberships: [],
    training: [],
    photo: "doctor-01",
  },
  {
    id: "halyant",
    surname: "Галянт",
    name: "Христина Романівна",
    role: "Лікар-стоматолог, хірург-імплантолог, ортопед",
    tags: ["surgery", "prosthetics"],
    experience: "15 років",
    bio: "Автор та співавтор наукових публікацій у вітчизняних та іноземних фахових виданнях.",
    memberships: ["Член асоціації імплантологів та пародонтологів України"],
    training: [
      "2015 — Acquaintance with cortical implantology",
      "2017 — Basal implantology university diploma course, Nice, France",
      "2019 — Інтернаціональна конференція Strategic Implantology Day, Chennai, India",
      "2019 — Оптимізація встановлення дентальних імплантів у проблемних ділянках with Robert Horowitz",
      "2019 — Anterior Implant Esthetics with Prof. Joseph Kan",
      "2020 — Менеджмент м’яких тканин з Roberto Abundo (Turin)",
      "2023 — Міжнародний симпозіум Osteology Symposium, Barcelona",
    ],
    photo: "doctor-02",
  },
  {
    id: "romanchuk",
    surname: "Романчук",
    name: "Олена Петрівна",
    role: "Ортодонт, стоматолог-гігієніст",
    tags: ["orthodontics", "hygiene"],
    experience: "6 років",
    bio: "",
    memberships: [],
    training: [
      "14.10.2017 — Конгрес студентів-стоматологів України",
      "27–28.11.2017 — Міжнародне стажування у Варшаві",
      "24.10.2018 — Естетична стоматологія. Філософія краси та здоров’я",
      "08.08.2020 — Мистецтво ортодонтії: просто про складне (32 год)",
      "4–5.12.2020 — Техніка прямої дуги (12 год)",
      "14–15.01.2022 — Сплінт-терапія (20 год)",
      "26.11.2022 — Філософія Damon System",
      "16.12.2022 — Особливості діагностики та принципи лікування патології 2-го класу",
      "27–28.01.2023 — Saving teeth perio concept",
      "20–21.02.2023 — Функціональна ортодонтія: протоколи діагностики та лікування патологій СНЩС",
      "25.05.2023 — Діагностичний протокол та лікування складних ортодонтичних патологій з використанням мікроімплантів",
      "8–9.09.2023 — Aligners, Brackets or Both, Mallorca",
    ],
    photo: "doctor-03",
  },
  {
    id: "hudyma",
    surname: "Гудима",
    name: "Роман Юрійович",
    role: "Стоматолог-ортопед, хірург-імплантолог",
    tags: ["surgery", "prosthetics"],
    experience: "10 років",
    bio: "",
    memberships: [],
    training: [
      "2020 — Базова хірургія програми Master Course OSSTEM",
      "2020 — Базова ортопедія Master Course OSSTEM",
      "2022 — UP&DO Academy. Мультиюніти",
    ],
    photo: "doctor-04",
  },
  {
    id: "andrunevchyn",
    surname: "Андруневчин",
    name: "Мар’яна Юріївна",
    role: "Стоматолог-гігієніст, ортодонт, гнатолог",
    tags: ["orthodontics", "hygiene", "gnathology"],
    experience: "5 років",
    bio: "",
    memberships: [],
    training: [
      "28.09.2019 — Теоретично-практичний семінар «Гігієна як невід’ємна складова сучасної стоматологічної практики»",
      "14.05.2020 — «Ortho School. Module 1»",
      "16.05.2021 — «Центральне співвідношення. Все про захворювання СНЩС»",
      "29.10.2021 — Науково-практична конференція «Гнатологічні підходи в ортодонтії»",
      "10.02.2022 — Вебінар «Міорелаксуючий сплінт: основний інструмент функціональної реабілітації»",
      "25.06–06.08.2022 — Онлайн-школа гнатології",
      "02.07–13.10.2022 — «Сучасні принципи ортодонтичного лікування. Основи діагностики. Успішний старт практики»",
      "26.11.2022 — Навчально-практичний курс «Філософія Damon System»",
      "09–11.12.2022 — Великий практичний курс «Шлях ортодонта»",
      "27–28.01.2023 — Практичний майстер-клас «Saving teeth perio concept»",
      "20–21.02.2023 — Семінар «Функціональна ортодонтія: зрозумілі протоколи діагностики та лікування патологій СНЩС»",
      "25.05.2023 — Симуляційний тренінг «Діагностичний протокол та лікування складних ортодонтичних патологій з використанням мікроімплантів»",
      "08–09.09.2023 — Symposium «Aligners, Brackets or Both?»",
    ],
    photo: "doctor-05",
  },
  {
    id: "ivasyshyn",
    surname: "Івасишин",
    name: "Христина Володимирівна",
    role: "Ендодонтист",
    tags: ["therapy"],
    experience: "15 років",
    bio: "",
    memberships: ["Член організацій АСС та УЕС"],
    training: [
      "2021 — Апікальна ендодонтія в стоматології, DEC, А. Половінщиков",
      "2019 — Передбачувана техніка видалення уламків інструментів із каналу зуба, Yoshi Terauchi",
      "2019 — 9-й з’їзд: Zvi Metzger, Marga Ree, С. Геранін, А. Геранін",
      "2018 — Biological aspects in prevention and treatment of pulp and periapical disease, Domenico Ricucci",
    ],
    photo: "doctor-06",
  },
  {
    id: "kaminska",
    surname: "Камінська",
    name: "Анастасія Олександрівна",
    role: "Ортодонт, стоматолог-гігієніст",
    tags: ["orthodontics", "hygiene"],
    experience: "6 років",
    bio: "",
    memberships: [],
    training: [
      "2023 — Діагностичний протокол та лікування складних ортодонтичних патологій з використанням мікроімплантів",
      "2023 — Функціональна ортодонтія: зрозумілі протоколи діагностики та лікування патології СНЩС",
      "2022 — Особливості діагностики та принципи лікування патології 2 класу",
      "2022 — Філософія Damon System",
      "2022 — Ефективне ортодонтичне лікування без видалення. Естетика та стабільність",
      "2021 — Багатопетлева дуга",
      "2021 — Основи цефалометричного аналізу",
      "2021 — Гнатологічні підходи в ортодонтії",
      "2020 — Професійна гігієна як складова комплексного стоматологічного лікування",
      "2020 — Мультидисциплінарний підхід в ортодонтії",
    ],
    photo: "doctor-07",
  },
];

export const doctorFilters = [
  { id: "all", label: "Усі лікарі" },
  { id: "orthodontics", label: "Ортодонтія" },
  { id: "surgery", label: "Хірургія та імплантація" },
  { id: "prosthetics", label: "Протезування" },
  { id: "therapy", label: "Ендодонтія" },
  { id: "hygiene", label: "Гігієна" },
  { id: "gnathology", label: "Гнатологія" },
];

// Clinic & team photos ("Наша клініка та працівники").
export const gallery = [
  { img: "clinic-10", alt: "Команда лікарів L’DENT Clinic у холі клініки", wide: true },
  { img: "clinic-07", alt: "Лікарка показує пацієнтці знімок зубів" },
  { img: "clinic-06", alt: "Лікар аналізує 3D-знімок щелепи на моніторі" },
  { img: "clinic-01", alt: "Лікарки L’DENT разом розглядають знімок" },
  { img: "clinic-08", alt: "Лікар пояснює пацієнту план лікування за знімком" },
  { img: "clinic-09", alt: "Лікарка L’DENT під час прийому пацієнта" },
  { img: "clinic-14", alt: "Лікарки L’DENT Clinic у формі клініки" },
  { img: "clinic-02", alt: "Стоматологічний кабінет клініки L’DENT", wide: true },
  { img: "clinic-04", alt: "Команда L’DENT Clinic на сходах клініки" },
  { img: "clinic-11", alt: "Лікарка L’DENT показує жест серця" },
];

export const results = Array.from({ length: 8 }, (_, i) => ({
  img: `result-${String(i + 1).padStart(2, "0")}`,
  alt: `Результат лікування в L’DENT Clinic: фото до та після, випадок ${i + 1}`,
}));

// Questions from the original (disabled) quiz on the old site.
export const quiz = {
  reason: ["Вирівнювання зубного ряду (брекети, елайнери)", "Імплантація зубів", "Лікування зубів", "Консультація"],
  age: ["До 12 років", "12–17 років", "18–35 років", "36–55 років", "Понад 55 років"],
  when: ["Чим швидше, тим краще", "Протягом тижня", "Протягом місяця", "Через місяць і більше"],
};

// FAQ — answers are composed strictly from facts published on the original site.
export const faq = [
  {
    q: "Скільки коштує консультація?",
    a: "До кінця місяця консультація спеціаліста безкоштовна. Залиште заявку — адміністратор зателефонує протягом 30 хвилин і підбере зручний час.",
  },
  {
    q: "Чи можна оплатити лікування частинами?",
    a: "Так, доступна оплата частинами від monobank та ПриватБанку.",
  },
  {
    q: "Що краще: брекети чи елайнери?",
    a: "Ми працюємо з обома методами: брекет-системами Damon, Pitts 21, American Orthodontics, 3M та капами Invisalign і Orthero. Ортодонт добере найбільш ефективний спосіб лікування саме для вас після діагностики.",
  },
  {
    q: "Чи лікуєте ви прикус у дітей?",
    a: "Так. Ми проводимо повну діагностику та лікування дітей і дорослих, зокрема функціональними апаратами.",
  },
  {
    q: "Які імплантати ви встановлюєте?",
    a: "Імплантати провідних світових виробників Osstem, Neodent, Straumann — корейської та швейцарської якості, з гарантією. Також виконуємо імплантацію за системою All-on-4 / All-on-6 і кісткову аугментацію.",
  },
  {
    q: "Де розташовані клініки та який графік?",
    a: "У Львові працюють три клініки L’DENT: вул. Лемківська, 26; вул. Стрийська, 108; 6-й Скнилівський провулок, 7. Графік — Пн–Сб з 09:00 до 20:00.",
  },
];
