/* L’DENT Clinic — site interactions. Vanilla JS, no dependencies. */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isProd = location.hostname.endsWith(body.dataset.prodHost || "ldentclinic.com.ua");
  let tracking = {};
  try { tracking = JSON.parse(body.dataset.tracking || "{}"); } catch (e) { /* noop */ }

  /* ---------------- UTM capture (kept for 24h, like the original site) ---------------- */
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
  const params = new URLSearchParams(location.search);
  try {
    const saved = JSON.parse(localStorage.getItem("ldent_utm") || "null");
    const fresh = {};
    UTM_KEYS.forEach((k) => { if (params.get(k)) fresh[k] = params.get(k); });
    if (Object.keys(fresh).length) localStorage.setItem("ldent_utm", JSON.stringify({ t: Date.now(), v: fresh }));
    else if (saved && Date.now() - saved.t > 864e5) localStorage.removeItem("ldent_utm");
  } catch (e) { /* storage unavailable */ }
  const getUtm = () => {
    try { return (JSON.parse(localStorage.getItem("ldent_utm") || "null") || {}).v || {}; } catch (e) { return {}; }
  };

  /* ---------------- Analytics (production domain only) ---------------- */
  function loadScript(src) { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function initAnalytics() {
    if (!isProd || window.__ldentAnalytics) return;
    window.__ldentAnalytics = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    if (tracking.gtm) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      loadScript("https://www.googletagmanager.com/gtm.js?id=" + tracking.gtm);
    }
    if (tracking.adsId) {
      loadScript("https://www.googletagmanager.com/gtag/js?id=" + tracking.adsId);
      window.gtag("js", new Date());
      window.gtag("config", tracking.adsId);
    }
    if (tracking.pixels && tracking.pixels.length) {
      /* Meta Pixel base code */
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      tracking.pixels.forEach((id) => window.fbq("init", id));
      window.fbq("track", "PageView");
    }
    if (tracking.binotel) loadScript("//widgets.binotel.com/getcall/widgets/" + tracking.binotel + ".js");
    if (body.dataset.page === "thanks") {
      let fresh = false;
      try { fresh = sessionStorage.getItem("ldent_lead") === "1"; sessionStorage.removeItem("ldent_lead"); } catch (e) { /* noop */ }
      if (fresh) trackLead();
    }
  }
  function trackLead() {
    if (window.gtag && tracking.leadConversion) window.gtag("event", "conversion", { send_to: tracking.leadConversion, value: 1.0, currency: "UAH" });
    if (window.fbq) window.fbq("track", "Lead");
    if (window.dataLayer) window.dataLayer.push({ event: "lead_submitted" });
  }
  if (isProd && body.dataset.page === "thanks") initAnalytics();
  else if (isProd) {
    // Defer third-party scripts until the page is interactive to keep first render fast.
    const start = () => { ["scroll", "pointerdown", "keydown", "touchstart"].forEach((e) => removeEventListener(e, start)); initAnalytics(); };
    ["scroll", "pointerdown", "keydown", "touchstart"].forEach((e) => addEventListener(e, start, { once: true, passive: true }));
    addEventListener("load", () => setTimeout(start, 2500));
  }
  // Phone-click conversion (non-blocking, the call starts immediately).
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-call]");
    if (!a) return;
    if (window.gtag && tracking.callConversion) window.gtag("event", "conversion", { send_to: tracking.callConversion });
    if (window.fbq) window.fbq("track", "Contact");
  });

  /* ---------------- Header & mobile bar ---------------- */
  const header = $("[data-header]");
  const mobileBar = $("[data-mobile-bar]");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("is-scrolled", y > 8);
    mobileBar && mobileBar.classList.toggle("is-visible", y > 420);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------------- Phone dropdown ---------------- */
  $$("[data-phone-menu]").forEach((menu) => {
    const btn = $("button", menu), panel = $(".phone-menu__panel", menu);
    const set = (open) => { btn.setAttribute("aria-expanded", open); panel.classList.toggle("is-open", open); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(btn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("click", (e) => { if (!menu.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  });

  /* ---------------- Mobile drawer ---------------- */
  const drawer = $("[data-drawer]");
  const openBtn = $("[data-drawer-open]");
  let lastFocus = null;
  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn && openBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("is-locked", open);
    if (open) { lastFocus = document.activeElement; setTimeout(() => $(".drawer__close", drawer).focus(), 50); }
    else if (lastFocus) lastFocus.focus();
  };
  openBtn && openBtn.addEventListener("click", () => setDrawer(true));
  $$("[data-drawer-close]").forEach((b) => b.addEventListener("click", () => setDrawer(false)));
  drawer && $$("a", drawer).forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) setDrawer(false); });
  drawer && drawer.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = $$("a, button, input, select", $(".drawer__panel", drawer)).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------------- Services accordion ---------------- */
  $$("[data-accordion]").forEach((acc) => {
    $$(".svc__toggle", acc).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".svc__item");
        const open = !item.classList.contains("is-open");
        $$(".svc__item", acc).forEach((it) => { it.classList.remove("is-open"); $(".svc__toggle", it).setAttribute("aria-expanded", "false"); });
        if (open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
      });
    });
  });

  /* ---------------- Lead modal ---------------- */
  const modal = $("#lead-modal");
  const openDialog = (dlg) => {
    if (!dlg) return;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.classList.add("is-locked");
  };
  const closeDialog = (dlg) => { if (dlg.open) (dlg.close ? dlg.close() : dlg.removeAttribute("open")); };
  $$("dialog").forEach((dlg) => {
    dlg.addEventListener("close", () => document.documentElement.classList.remove("is-locked"));
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) closeDialog(dlg); });
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lead]");
    if (!t || !modal) return;
    e.preventDefault();
    $("[data-lead-title]", modal).textContent = t.dataset.lead || "Запис на консультацію";
    $('input[name="service"]', modal).value = t.dataset.service || t.dataset.lead || "";
    $('input[name="source"]', modal).value = "modal: " + (t.dataset.lead || "") + " · " + location.pathname.split("/").pop();
    if (drawer && drawer.classList.contains("is-open")) setDrawer(false);
    openDialog(modal);
    setTimeout(() => { const i = $('input[name="name"]', modal); i && i.focus(); }, 60);
  });

  /* ---------------- Phone mask & validation ---------------- */
  const digitsOf = (v) => {
    let d = v.replace(/\D/g, "");
    // Drop the country code (+38 / 8), collapse the doubled leading 0 that appears
    // when someone types "0671234567" after the pre-filled "+38 (0".
    if (d.startsWith("38")) d = d.slice(2);
    else if (d.startsWith("80") && d.length > 10) d = d.slice(1);
    d = d.replace(/^0+/, "0");
    if (d && d[0] !== "0") d = "0" + d;
    return d.slice(0, 10);
  };
  const formatPhone = (d) => {
    if (!d) return "";
    let out = "+38 (" + d.slice(0, 3);
    if (d.length >= 3) out += ") " + d.slice(3, 6);
    if (d.length >= 6) out += "-" + d.slice(6, 8);
    if (d.length >= 8) out += "-" + d.slice(8, 10);
    return out;
  };
  $$("[data-phone]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const d = digitsOf(inp.value);
      inp.value = formatPhone(d);
      if (d.length === 10) inp.closest(".field").classList.remove("is-invalid");
    });
    inp.addEventListener("focus", () => { if (!inp.value) inp.value = "+38 (0"; });
    inp.addEventListener("blur", () => { if (digitsOf(inp.value).length <= 1) inp.value = ""; });
  });
  const validate = (form) => {
    let ok = true;
    const name = $('input[name="name"]', form), phone = $('input[name="phone"]', form);
    if (name) { const bad = name.value.trim().length < 2; name.closest(".field").classList.toggle("is-invalid", bad); if (bad) ok = false; }
    if (phone) { const bad = digitsOf(phone.value).length !== 10; phone.closest(".field").classList.toggle("is-invalid", bad); if (bad) ok = false; }
    if (!ok) { const first = $(".is-invalid input", form); first && first.focus(); }
    return ok;
  };
  $$("[data-lead-form]").forEach((form) => {
    $$("input", form).forEach((i) => i.addEventListener("input", () => { if (i.name === "name" && i.value.trim().length >= 2) i.closest(".field").classList.remove("is-invalid"); }));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const btn = $('button[type="submit"]', form);
      const status = $(".form__status", form);
      status.className = "form__status"; status.textContent = "";
      btn.classList.add("is-loading"); btn.disabled = true;
      const data = new FormData(form);
      const utm = getUtm();
      Object.keys(utm).forEach((k) => data.append(k, utm[k]));
      data.append("page", location.href.split("?")[0]);
      if (!isProd) { // Preview / staging: never send real data, show the flow.
        location.href = "thanks.html?demo=1";
        return;
      }
      try {
        const res = await fetch(form.getAttribute("action") || body.dataset.formEndpoint, { method: "POST", body: data, credentials: "same-origin" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        try { sessionStorage.setItem("ldent_lead", "1"); } catch (err) { /* noop */ }
        location.href = "thanks.html";
      } catch (err) {
        btn.classList.remove("is-loading"); btn.disabled = false;
        status.className = "form__status is-error";
        status.innerHTML = 'Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: <a href="tel:+380973102424" data-call>+38 (097) 310-24-24</a>.';
      }
    });
  });

  /* ---------------- Quiz ---------------- */
  $$("[data-quiz]").forEach((quiz) => {
    const form = $("[data-quiz-form]", quiz);
    const steps = $$(".quiz__step", quiz);
    const next = $("[data-quiz-next]", quiz), back = $("[data-quiz-back]", quiz);
    const bar = $("[data-quiz-bar]", quiz), label = $("[data-quiz-label]", quiz), summary = $("[data-quiz-summary]", quiz);
    let i = 0;
    const answered = () => !!$("input:checked", steps[i]);
    const render = () => {
      steps.forEach((s, k) => (s.hidden = k !== i));
      bar.style.width = ((i + 1) / steps.length) * 100 + "%";
      label.textContent = i < steps.length - 1 ? `Запитання ${i + 1} з ${steps.length - 1}` : "Останній крок";
      back.hidden = i === 0;
      next.hidden = i === steps.length - 1;
      next.disabled = !answered();
      if (i === steps.length - 1) {
        const picks = $$("input:checked", form).map((r) => r.value);
        summary.innerHTML = picks.map((p) => `<span class="tag">${p.replace(/</g, "&lt;")}</span>`).join("");
        $('input[name="service"]', form).value = "Тест: " + picks.join(" · ");
        setTimeout(() => $('input[name="name"]', form).focus({ preventScroll: true }), 50);
      }
    };
    const go = (d) => { i = Math.max(0, Math.min(steps.length - 1, i + d)); render(); };
    form.addEventListener("change", (e) => {
      if (e.target.type !== "radio") return;
      next.disabled = false;
      setTimeout(() => { if (i < steps.length - 1) go(1); }, reduceMotion ? 0 : 260);
    });
    next.addEventListener("click", () => answered() && go(1));
    back.addEventListener("click", () => go(-1));
    render();
  });

  /* ---------------- Horizontal scrollers ---------------- */
  $$("[data-scroller]").forEach((sc) => {
    const track = $("[data-track]", sc), prev = $("[data-prev]", sc), nextB = $("[data-next]", sc);
    if (!track) return;
    const step = () => { const c = track.firstElementChild; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24) : 300; };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 4;
      prev && (prev.disabled = track.scrollLeft <= 4);
      nextB && (nextB.disabled = track.scrollLeft >= max);
    };
    prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    nextB && nextB.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    addEventListener("resize", update);
    update();
  });

  /* ---------------- Review expand ---------------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-expand]");
    if (!b) return;
    const text = b.previousElementSibling;
    const clamped = text.classList.toggle("is-clamped");
    b.textContent = clamped ? "Читати повністю" : "Згорнути";
  });

  /* ---------------- Lightbox ---------------- */
  const lb = $("#lightbox");
  if (lb) {
    const lbImg = $("[data-lb-img]", lb), lbCap = $("[data-lb-cap]", lb), lbCount = $("[data-lb-count]", lb);
    const prevB = $("[data-lb-prev]", lb), nextB = $("[data-lb-next]", lb);
    let items = [], idx = 0;
    const show = () => {
      const a = items[idx];
      lbImg.src = a.getAttribute("href");
      lbImg.alt = a.dataset.caption || "";
      lbCap.textContent = a.dataset.caption || "";
      lbCount.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : "";
      prevB.hidden = nextB.hidden = items.length < 2;
    };
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-lightbox]");
      if (!a) return;
      e.preventDefault();
      items = $$(`[data-lightbox="${a.dataset.lightbox}"]`);
      idx = items.indexOf(a);
      show();
      openDialog(lb);
    });
    prevB.addEventListener("click", () => { idx = (idx - 1 + items.length) % items.length; show(); });
    nextB.addEventListener("click", () => { idx = (idx + 1) % items.length; show(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prevB.click();
      if (e.key === "ArrowRight") nextB.click();
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50 && items.length > 1) (dx > 0 ? prevB : nextB).click();
      x0 = null;
    });
  }

  /* ---------------- Locations + map facade ---------------- */
  $$("[data-map]").forEach((map) => {
    const root = map.parentElement;
    const tabs = $$(".loc", root);
    const title = $("[data-map-title]", map), hours = $("[data-map-hours]", map), route = $("[data-map-route]", map), load = $("[data-map-load]", map);
    let current = JSON.parse(tabs[0].dataset.loc);
    const showMap = () => {
      let frame = $("iframe", map);
      if (!frame) {
        frame = document.createElement("iframe");
        frame.loading = "lazy";
        frame.referrerPolicy = "no-referrer-when-downgrade";
        frame.allowFullscreen = true;
        map.appendChild(frame);
      }
      frame.title = "Карта: " + current.name;
      frame.src = current.map;
    };
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      current = JSON.parse(tab.dataset.loc);
      title.textContent = current.name; hours.textContent = current.hours; route.href = current.route;
      if ($("iframe", map)) showMap();
    }));
    root.addEventListener("keydown", (e) => {
      const k = tabs.indexOf(document.activeElement);
      if (k < 0 || !["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      const n = tabs[(k + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); n.click();
    });
    load.addEventListener("click", showMap);
  });

  /* ---------------- Doctor filters ---------------- */
  $$("[data-filters]").forEach((group) => {
    const cards = $$("[data-tags]");
    $$("[data-filter]", group).forEach((b) => b.addEventListener("click", () => {
      $$("[data-filter]", group).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const f = b.dataset.filter;
      cards.forEach((c) => { c.hidden = f !== "all" && !c.dataset.tags.split(" ").includes(f); if (!c.hidden) c.classList.add("is-in"); });
    }));
  });
  // Open the doctor's training list when arriving by anchor
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    const det = target && $("details", target);
    if (det) det.open = true;
  }

  /* ---------------- Thank-you page ---------------- */
  if (body.dataset.page === "thanks" && params.get("demo")) {
    const n = $("[data-demo-note]"); if (n) n.hidden = false;
  }

  /* ---------------- Reveal on scroll ---------------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();
