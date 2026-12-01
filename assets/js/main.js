(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const WA = "905322306122";

  /* ---------- nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 24);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));

  // active section highlight
  const links = $$('.menu a[href^="#"]');
  const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => spy.observe(s));

  /* ---------- viewfinder clock ---------- */
  const clock = $("#vf-clock");
  const pad = n => String(n).padStart(2, "0");
  const tick = () => {
    const d = new Date();
    clock.textContent = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick(); setInterval(tick, 1000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- reveal ---------- */
  const rv = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); rv.unobserve(e.target); }
    });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => {
    // stagger siblings
    const sib = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
    el.style.transitionDelay = (Math.min(sib.indexOf(el), 5) * 70) + "ms";
    rv.observe(el);
  });

  /* ---------- counters ---------- */
  const fmt = n => n.toLocaleString("tr-TR");
  const co = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.to, suf = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = fmt(v) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  }, { threshold: .5 });
  $$(".count").forEach(c => co.observe(c));

  /* ---------- quote wizard ---------- */
  const wiz = $("#wiz");
  const steps = $$(".wiz__step", wiz);
  const back = $("#wiz-back"), next = $("#wiz-next"), send = $("#wiz-send");
  const err = $("#wiz-err"), bar = $("#wiz-progress"), no = $("#wiz-step-no");
  let cur = 0;

  $$(".chips", wiz).forEach(group => {
    const single = group.hasAttribute("data-single");
    group.addEventListener("click", e => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      if (single) {
        $$(".chip", group).forEach(c => { c.classList.remove("is-on"); c.setAttribute("aria-pressed", "false"); });
        chip.classList.add("is-on");
        chip.setAttribute("aria-pressed", "true");
        err.textContent = "";
        setTimeout(() => { if (cur < steps.length - 1) go(cur + 1); }, 260);
      } else {
        chip.classList.toggle("is-on");
        chip.setAttribute("aria-pressed", chip.classList.contains("is-on"));
        err.textContent = "";
      }
    });
  });

  const picked = name => $$(`.chips[data-name="${name}"] .chip.is-on`, wiz).map(c => c.dataset.v);

  const valid = i => {
    if (i === 0 && !picked("mekan").length) return "Lütfen bir mekân türü seçin.";
    if (i === 1 && !picked("sistem").length) return "En az bir sistem seçin.";
    if (i === 2 && !picked("buyukluk").length) return "Lütfen bir seçenek işaretleyin.";
    if (i === 3) {
      const ad = wiz.ad, tel = wiz.tel;
      ad.classList.toggle("is-bad", !ad.value.trim());
      const digits = tel.value.replace(/\D/g, "");
      const telBad = digits.length < 10;
      tel.classList.toggle("is-bad", telBad);
      if (!ad.value.trim()) return "Adınızı yazın.";
      if (telBad) return "Geçerli bir telefon numarası yazın.";
    }
    return "";
  };

  function go(i) {
    steps[cur].classList.remove("is-active");
    cur = i;
    steps[cur].classList.add("is-active");
    bar.style.width = ((cur + 1) / steps.length * 100) + "%";
    no.textContent = cur + 1;
    back.hidden = cur === 0;
    next.hidden = cur === steps.length - 1;
    send.hidden = cur !== steps.length - 1;
    err.textContent = "";
    if (cur === steps.length - 1) setTimeout(() => wiz.ad.focus({ preventScroll: true }), 300);
  }

  next.addEventListener("click", () => {
    const m = valid(cur);
    if (m) { err.textContent = m; return; }
    go(cur + 1);
  });
  back.addEventListener("click", () => go(cur - 1));

  wiz.addEventListener("submit", e => {
    e.preventDefault();
    const m = valid(3);
    if (m) { err.textContent = m; return; }
    const lines = [
      "Merhaba, web sitenizden ücretsiz keşif talebi:",
      "",
      `• Mekân: ${picked("mekan").join(", ")}`,
      `• Sistem: ${picked("sistem").join(", ")}`,
      `• Büyüklük: ${picked("buyukluk").join(", ")}`,
      `• Ad Soyad: ${wiz.ad.value.trim()}`,
      `• Telefon: ${wiz.tel.value.trim()}`
    ];
    if (wiz.ilce.value.trim()) lines.push(`• İlçe: ${wiz.ilce.value.trim()}`);
    if (wiz.not.value.trim()) lines.push(`• Not: ${wiz.not.value.trim()}`);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  // segment cards → preselect in wizard
  $$(".seg").forEach(seg => {
    seg.querySelector(".seg__go").addEventListener("click", () => {
      const v = seg.dataset.seg;
      const chip = $$('.chips[data-name="mekan"] .chip', wiz).find(c => c.dataset.v === v);
      $$('.chips[data-name="mekan"] .chip', wiz).forEach(c => c.classList.remove("is-on"));
      if (chip) chip.classList.add("is-on");
      go(1);
      $("#teklif").scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------- gallery filter + more ---------- */
  const items = $$(".gi");
  const moreBtn = $("#gal-more");
  const INITIAL = innerWidth < 640 ? 8 : 12;
  let filter = "all", expanded = false;

  const render = () => {
    let shown = 0;
    items.forEach(it => {
      const match = filter === "all" || it.dataset.c === filter;
      const visible = match && (expanded || filter !== "all" || shown < INITIAL);
      it.classList.toggle("is-hidden", !visible);
      if (visible) shown++;
    });
    moreBtn.parentElement.hidden = expanded || filter !== "all";
  };
  render();
  moreBtn.addEventListener("click", () => { expanded = true; render(); });
  $$(".filter").forEach(b => b.addEventListener("click", () => {
    $$(".filter").forEach(x => { x.classList.remove("is-on"); x.setAttribute("aria-selected", "false"); });
    b.classList.add("is-on"); b.setAttribute("aria-selected", "true");
    filter = b.dataset.f; render();
  }));

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap");
  let li = 0, list = [], lastFocus = null;
  const show = i => {
    li = (i + list.length) % list.length;
    const img = $("img", list[li]);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = $("figcaption", list[li])?.textContent || "";
  };
  const open = it => {
    list = items.filter(x => !x.classList.contains("is-hidden"));
    lastFocus = document.activeElement;
    show(list.indexOf(it));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lb-x").focus();
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus?.focus(); };
  items.forEach(it => {
    it.tabIndex = 0;
    it.setAttribute("role", "button");
    it.addEventListener("click", () => open(it));
    it.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(it); } });
  });
  $("#lb-x").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", () => show(li - 1));
  $("#lb-next").addEventListener("click", () => show(li + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => {
    if (lb.hidden) { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); return; }
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(li - 1);
    if (e.key === "ArrowRight") show(li + 1);
  });
  // swipe
  let sx = 0;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(li + (dx < 0 ? 1 : -1));
  });
})();
