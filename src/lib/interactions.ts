/*
  All client-side motion for the site, attached by data attributes to the
  server-rendered markup. One scroll loop (rAF), one IntersectionObserver.
  Everything respects prefers-reduced-motion. Returns a cleanup function.
*/

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const peso = (n: number) => "₱" + Math.round(n).toLocaleString("en-PH");

export function initInteractions(opts: { messenger: string; showcase?: string[] }) {
  const ac = new AbortController();
  const { signal } = ac;
  const timers: number[] = [];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T & Element>(s)) as unknown as T[];
  document.documentElement.classList.remove("no-js");

  /* ---------- Reveal on enter ---------- */
  const countEls = $$<HTMLElement>("[data-count]");
  if (!reduce) countEls.forEach((el) => (el.textContent = peso(0)));

  const runCount = (el: HTMLElement) => {
    const to = Number(el.dataset.count);
    if (reduce) { el.textContent = peso(to); return; }
    const t0 = performance.now();
    const dur = 1300;
    const step = (now: number) => {
      const t = clamp((now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 4);
      el.textContent = peso(to * e);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const runChat = (el: HTMLElement) => {
    $$<HTMLElement>("[data-at]", el).forEach((b) => {
      timers.push(window.setTimeout(() => b.classList.add("is-in"), reduce ? 0 : Number(b.dataset.at)));
      if (b.dataset.until) timers.push(window.setTimeout(() => (b.hidden = true), reduce ? 0 : Number(b.dataset.until)));
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add("is-in");
        if (el.dataset.count) runCount(el);
        if (el.hasAttribute("data-chat")) runChat(el);
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -4% 0px", threshold: 0 }
  );
  $$("[data-reveal], [data-lines], [data-inview], [data-count], [data-chat]").forEach((el) => io.observe(el));

  /* ---------- Scroll-driven effects ---------- */
  const header = document.querySelector<HTMLElement>(".site-header");
  const progress = document.querySelector<HTMLElement>("[data-progress]");
  const fab = document.querySelector<HTMLElement>(".fab");
  const hero = document.getElementById("hero");
  const device = document.querySelector<HTMLElement>("[data-device]");
  const scrubs = $$<HTMLElement>("[data-scrub]").map((el) => ({ el, words: $$<HTMLElement>(".w", el) }));
  const stacks = $$<HTMLElement>("[data-card]");
  const processes = $$<HTMLElement>("[data-process]").map((el) => ({ el, steps: $$<HTMLElement>("[data-step]", el) }));
  const wide = window.matchMedia("(min-width: 768px)");
  // Signature 3D builds: one pinned "turntable" on desktop, landing cards on phones.
  const tables = $$<HTMLElement>("[data-turntable]").map((el) => ({
    el,
    cards: $$<HTMLElement>("[data-sig-card]", el),
    count: el.querySelector<HTMLElement>("[data-sig-count]"),
  }));
  const pinned = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  let frame = 0;

  const onFrame = () => {
    frame = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;

    // Header stays put; it only gains a hairline once content scrolls under it.
    header?.classList.toggle("is-scrolled", y > 8);

    if (progress) progress.style.scale = `${clamp(y / Math.max(max, 1))} 1`;
    if (fab && hero) fab.classList.toggle("is-on", hero.getBoundingClientRect().bottom < vh * 0.35);
    if (device && hero && !reduce) {
      const hr = hero.getBoundingClientRect();
      device.style.setProperty("--h", clamp(-hr.top / Math.max(hr.height, 1)).toFixed(4));
    }

    for (const { el, words } of scrubs) {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      const n = words.length;
      words.forEach((w, i) => w.style.setProperty("--p", reduce ? "1" : clamp(p * n * 1.15 - i).toFixed(3)));
    }

    if (wide.matches && !reduce) {
      stacks.forEach((card, i) => {
        const next = stacks[i + 1];
        const inner = card.firstElementChild as HTMLElement | null;
        if (!inner) return;
        if (!next) { inner.style.transform = ""; inner.style.filter = ""; return; }
        const top = parseFloat(getComputedStyle(card).top) || 0;
        const t = clamp((vh - next.getBoundingClientRect().top) / Math.max(vh - top, 1));
        inner.style.transform = `scale(${1 - 0.07 * t})`;
        inner.style.filter = `brightness(${1 - 0.12 * t})`;
      });
    }

    for (const { el, cards, count } of tables) {
      const r = el.getBoundingClientRect();
      const n = cards.length;
      if (pinned.matches) {
        // 0 when the section's top reaches the header, 1 when its bottom leaves the screen.
        const p = clamp(-r.top / Math.max(r.height - vh, 1));
        el.style.setProperty("--p", p.toFixed(4));
        // Hold each card still for a moment: ease the position between whole numbers.
        const raw = p * (n - 1);
        const base = Math.floor(raw);
        const f = raw - base;
        const eased = base + clamp((f - 0.2) / 0.6) ** 2 * (3 - 2 * clamp((f - 0.2) / 0.6));
        let front = 0;
        cards.forEach((c, i) => {
          const o = i - eased;
          const ao = Math.min(Math.abs(o), 1.4);
          c.style.setProperty("--o", o.toFixed(4));
          c.style.setProperty("--ao", ao.toFixed(4));
          // Cards that have had their turn slide away less and fade out fast, so they never sit over the heading.
          c.style.setProperty("--x", `${(o < 0 ? o * 30 : o * 62).toFixed(2)}%`);
          c.style.setProperty("--a", clamp(o < 0 ? 1 - ao * 1.8 : 1 - ao * 0.85).toFixed(3));
          c.style.zIndex = String(100 - Math.round(ao * 50));
          c.style.pointerEvents = ao < 0.5 ? "" : "none";
          if (ao < 0.5) front = i;
        });
        if (count) count.textContent = String(front + 1).padStart(2, "0");
      } else {
        el.style.setProperty("--p", "1");
        cards.forEach((c) => {
          c.style.zIndex = ""; c.style.pointerEvents = "";
          const t = c.getBoundingClientRect().top;
          c.style.setProperty("--e", reduce ? "0" : clamp((t - vh * 0.55) / (vh * 0.45)).toFixed(4));
        });
      }
    }

    for (const { el, steps } of processes) {
      const r = el.getBoundingClientRect();
      const line = reduce ? 1 : clamp((vh * 0.75 - r.top) / (r.height * 0.9));
      el.style.setProperty("--line", line.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("is-lit", line >= i / Math.max(steps.length - 1, 1) - 0.02));
    }
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(onFrame); };
  window.addEventListener("scroll", request, { passive: true, signal });
  window.addEventListener("resize", request, { signal });
  onFrame();

  // Keyboard users: tabbing into a card that is turned away scrolls the turntable to it.
  for (const { el, cards } of tables) {
    cards.forEach((c, i) => c.addEventListener("focusin", () => {
      if (!pinned.matches) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (range * i) / Math.max(cards.length - 1, 1), behavior: "auto" });
    }, { signal }));
  }

  /* ---------- Pointer effects (mouse only) ---------- */
  if (fine && !reduce) {
    $$<HTMLElement>("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.32}px)`;
      }, { signal });
      el.addEventListener("pointerleave", () => (el.style.transform = ""), { signal });
    });

    $$<HTMLElement>("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${px * 8}deg`);
        el.style.setProperty("--rx", `${-py * 8}deg`);
      }, { signal });
      el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }, { signal });
    });

    $$<HTMLElement>(".spot").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }, { signal });
    });

    // Hero parallax: the devices and chips lean toward the mouse
    if (hero) {
      const layers = $$<HTMLElement>("[data-parallax]", hero);
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width - 0.5;
        const cy = (e.clientY - r.top) / r.height - 0.5;
        device?.style.setProperty("--ry", `${(cx * 18).toFixed(2)}deg`);
        device?.style.setProperty("--rx", `${(-cy * 10).toFixed(2)}deg`);
        layers.forEach((l) => {
          const f = Number(l.dataset.parallax);
          l.style.transform = `translate3d(${cx * f}px, ${cy * f}px, 0)`;
        });
      }, { signal });
      hero.addEventListener("pointerleave", () => {
        layers.forEach((l) => (l.style.transform = ""));
        device?.style.setProperty("--rx", "0deg");
        device?.style.setProperty("--ry", "0deg");
      }, { signal });
    }
  }


  /* ---------- Hero devices: cycle through every demo ---------- */
  if (device && !reduce) {
    const screens = $$<HTMLElement>("[data-screen]", device);
    const total = new Set(screens.map((el) => el.dataset.screen)).size;
    const label = document.querySelector<HTMLElement>("[data-device-name]");
    const names = (opts.showcase ?? []);
    let at = 0;
    let visible = true;
    // The new screen fades in ON TOP of the old one, and the old one stays fully visible
    // underneath until the fade is done. Before, both faded at once, so for a moment the
    // phone showed its empty background (the "blank" flash on iPhone).
    const show = (k: number) => {
      screens.forEach((el) => {
        const on = Number(el.dataset.screen) === k;
        if (el.classList.contains("is-active") && !on) {
          el.classList.add("is-prev");
          timers.push(window.setTimeout(() => el.classList.remove("is-prev"), 900));
        }
        el.classList.toggle("is-active", on);
      });
      if (label && names[k]) label.textContent = names[k];
    };
    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    watch.observe(device);
    const id = window.setInterval(() => { if (visible && !document.hidden) show((at = (at + 1) % total)); }, 3800);
    signal.addEventListener("abort", () => { clearInterval(id); watch.disconnect(); });
  }

  /* ---------- Active section in the header + gliding underline ---------- */
  const navLinks = $$<HTMLAnchorElement>("[data-nav]");
  // Each link row has one .nav-ind bar. We measure the current link and move the bar under it;
  // CSS animates translate + width, so it glides from link to link instead of jumping.
  const placeInd = () => {
    $$<HTMLElement>("[data-nav-ind]").forEach((ind) => {
      const row = ind.parentElement!;
      const cur = row.querySelector<HTMLElement>('[aria-current="true"]');
      if (!cur || !cur.offsetWidth) { ind.style.setProperty("--o", "0"); return; }
      const r = row.getBoundingClientRect(), c = cur.getBoundingClientRect();
      ind.style.setProperty("--x", `${c.left - r.left}px`);
      ind.style.setProperty("--w", `${c.width}px`);
      ind.style.setProperty("--o", "1");
    });
  };
  window.addEventListener("resize", placeInd, { signal });
  if (navLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        navLinks.forEach((a) => a.setAttribute("aria-current", String(a.dataset.nav === e.target.id)));
        placeInd();
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    new Set(navLinks.map((a) => a.dataset.nav!)).forEach((id) => { const sec = document.getElementById(id); if (sec) spy.observe(sec); });
    signal.addEventListener("abort", () => spy.disconnect());
  }

  /* ---------- Before / after slider ---------- */
  $$<HTMLElement>("[data-compare]").forEach((box) => {
    const input = box.querySelector<HTMLInputElement>("input[type=range]");
    if (!input) return;
    let touched = false;
    const apply = () => box.style.setProperty("--pos", `${input.value}%`);
    input.addEventListener("input", () => { touched = true; apply(); }, { signal });
    apply();
    if (reduce) return;
    // A one-time nudge so visitors see that it can be dragged.
    const hint = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      hint.disconnect();
      const keys = [50, 74, 28, 50];
      const t0 = performance.now();
      const dur = 2600;
      const step = (now: number) => {
        if (touched) return;
        const t = clamp((now - t0) / dur);
        const seg = Math.min(Math.floor(t * 3), 2);
        const lt = t * 3 - seg;
        const ease = lt < 0.5 ? 4 * lt ** 3 : 1 - (-2 * lt + 2) ** 3 / 2;
        input.value = String(keys[seg] + (keys[seg + 1] - keys[seg]) * ease);
        apply();
        if (t < 1) requestAnimationFrame(step);
      };
      timers.push(window.setTimeout(() => requestAnimationFrame(step), 500));
    }, { threshold: 0.5 });
    hint.observe(box);
    signal.addEventListener("abort", () => hint.disconnect());
  });

  /* ---------- "See your business online" live preview ---------- */
  const cfg = document.querySelector<HTMLElement>("[data-configurator]");
  if (cfg) {
    const kinds: Record<string, { label: string; badge: string; title: string; sub: string; cta: string; nav: string[]; items: [string, string][] }> = {
      cafe: {
        label: "cafe", badge: "Open now · until 9 PM", title: "Coffee worth the trip.",
        sub: "Freshly brewed coffee and homemade cakes, right here in Davao City.", cta: "See the menu",
        nav: ["Menu", "Visit", "Reserve"], items: [["Spanish Latte", "₱160"], ["Ube Cheesecake", "₱180"], ["Iced Americano", "₱120"]],
      },
      dental: {
        label: "dental clinic", badge: "Accepting new patients", title: "Gentle care for every smile.",
        sub: "Modern dental care for the whole family. Book online in a minute.", cta: "Book an appointment",
        nav: ["Services", "Dentists", "Book"], items: [["Cleaning", "from ₱800"], ["Whitening", "from ₱8,000"], ["Braces", "from ₱40,000"]],
      },
      clothing: {
        label: "clothing brand", badge: "New drop is live", title: "Made in Davao. Worn everywhere.",
        sub: "Limited runs, printed locally. Order online and pay with GCash or Maya.", cta: "Shop the drop",
        nav: ["Shop", "Sizes", "About"], items: [["Oversized Tee", "₱650"], ["Cargo Pants", "₱1,290"], ["Dad Cap", "₱450"]],
      },
    };
    const nameIn = cfg.querySelector<HTMLInputElement>("[data-cfg-input=name]")!;
    const stage = cfg.querySelector<HTMLElement>("[data-cfg-stage]")!;
    const swap = cfg.querySelector<HTMLElement>("[data-cfg-swap]")!;
    const text = (k: string, v: string) => $$<HTMLElement>(`[data-cfg="${k}"]`, cfg).forEach((el) => (el.textContent = v));
    const state = () => ({
      name: nameIn.value.trim() || "Your Business",
      kind: (cfg.querySelector<HTMLInputElement>("input[name=cfg-kind]:checked")?.value ?? "cafe"),
      color: (cfg.querySelector<HTMLInputElement>("input[name=cfg-color]:checked")?.value ?? "oklch(0.636 0.181 38)"),
    });
    const render = (animate: boolean) => {
      const st = state();
      const k = kinds[st.kind];
      stage.style.setProperty("--brand", st.color);
      text("name", st.name);
      text("initial", st.name.charAt(0).toUpperCase());
      text("badge", k.badge); text("title", k.title); text("sub", k.sub); text("cta", k.cta);
      k.nav.forEach((n, i) => text(`nav${i}`, n));
      k.items.forEach(([n, p], i) => { text(`item${i}`, n); text(`price${i}`, p); });
      if (animate && !reduce) {
        swap.classList.remove("cfg-swap");
        void swap.offsetWidth; // restart the fade
        swap.classList.add("cfg-swap");
      }
    };
    nameIn.addEventListener("input", () => render(false), { signal });
    cfg.addEventListener("change", (e) => { if ((e.target as HTMLInputElement).type === "radio") render(true); }, { signal });
    cfg.querySelector<HTMLAnchorElement>("[data-cfg-send]")?.addEventListener("click", (e) => {
      const st = state();
      const msg = `Hi! I tried the live preview on your website for ${st.name}, a ${kinds[st.kind].label}. I'd love a real site like that. Can we book a free call?`;
      (e.currentTarget as HTMLAnchorElement).href = `${opts.messenger}?text=${encodeURIComponent(msg)}`;
    }, { signal });
    render(false);
  }

  /* ---------- FAQ accordion ---------- */
  $$<HTMLButtonElement>("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", String(btn.getAttribute("aria-expanded") !== "true"));
    }, { signal });
  });

  /* ---------- Contact form → Messenger (no backend) ---------- */
  const form = document.querySelector<HTMLFormElement>("[data-contact]");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const text = [
      `Hi! I'm ${f.get("name")} from ${f.get("business")} (${f.get("type")}).`,
      String(f.get("message") || "").trim(),
      "I'd like to book a free call about a website.",
    ].filter(Boolean).join("\n\n");
    // Copy without awaiting so Messenger still opens inside the tap (Safari blocks it after an await).
    navigator.clipboard?.writeText(text).catch(() => { /* clipboard blocked */ });
    const out = form.querySelector<HTMLElement>("[data-out]");
    const status = form.querySelector<HTMLElement>("[data-status]");
    if (out) { out.textContent = text; out.hidden = false; }
    if (status) status.textContent = "Messenger should open with your message filled in. We copied it too, so you can paste it if the box is empty.";
    const url = `${opts.messenger}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- external m.me link
    else window.location.assign(url); // popup blocked: open in this tab instead
  }, { signal });

  /* ---------- Spotlight that follows the mouse in the dark 3D section ---------- */
  if (fine && !reduce) {
    $$<HTMLElement>(".sig").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--spot-o", "1");
      }, { signal });
      el.addEventListener("pointerleave", () => el.style.setProperty("--spot-o", "0"), { signal });
    });
  }

  /* ---------- Pricing filter: sliding pill + animated re-sort (FLIP) ---------- */
  const filter = document.querySelector<HTMLElement>("[data-filter]");
  if (filter) {
    const btns = $$<HTMLButtonElement>("button[data-kind]", filter);
    const pill = filter.querySelector<HTMLElement>("[data-filter-pill]")!;
    const items = $$<HTMLElement>("[data-kind-item]");
    const movePill = () => {
      const on = btns.find((b) => b.getAttribute("aria-pressed") === "true")!;
      pill.style.setProperty("--x", `${on.offsetLeft}px`);
      pill.style.setProperty("--w", `${on.offsetWidth}px`);
    };
    const apply = (kind: string) => {
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kind === kind)));
      movePill();
      // FLIP: First (measure), Last (change the layout), Invert (jump back), Play (animate to 0).
      const before = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
      items.forEach((el) => {
        const show = kind === "all" || el.dataset.kindItem === kind;
        el.classList.add("is-in");
        el.hidden = !show;
      });
      if (reduce) return;
      items.forEach((el) => {
        if (el.hidden) return;
        const a = before.get(el)!, b = el.getBoundingClientRect();
        if (!a.width) { el.animate([{ opacity: 0, transform: "scale(0.92)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(0.22,1,0.36,1)" }); return; }
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 550, easing: "cubic-bezier(0.22,1,0.36,1)" });
      });
    };
    btns.forEach((b) => b.addEventListener("click", () => apply(b.dataset.kind!), { signal }));
    window.addEventListener("resize", movePill, { signal });
    movePill();
  }

  /* ---------- Demo videos: play while on screen, with a visible play/pause button ---------- */
  // preload="none" means nothing downloads until the card comes near the screen.
  // Reduced motion: no autoplay, but the button still lets people start it themselves.
  const vids = $$<HTMLVideoElement>("video[data-autoplay]");
  if (vids.length) {
    const userPaused = new WeakSet<HTMLVideoElement>();
    const btnOf = (v: HTMLVideoElement) => v.closest("article")?.querySelector<HTMLButtonElement>("[data-vid-toggle]");
    const sync = (v: HTMLVideoElement) => {
      const b = btnOf(v); if (!b) return;
      const playing = !v.paused;
      b.setAttribute("aria-pressed", String(playing));
      b.querySelector(".vid-label")!.textContent = playing ? "Pause video" : "Play video";
    };
    vids.forEach((v) => {
      ["play", "pause", "playing"].forEach((ev) => v.addEventListener(ev, () => sync(v), { signal }));
      btnOf(v)?.addEventListener("click", () => {
        if (v.paused) { userPaused.delete(v); v.play().catch(() => sync(v)); }
        else { userPaused.add(v); v.pause(); }
      }, { signal });
    });
    if (!reduce) {
      const vio = new IntersectionObserver((entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && !userPaused.has(v)) v.play().catch(() => sync(v));
          else if (!e.isIntersecting) v.pause();
        }
      }, { threshold: 0.2 });
      vids.forEach((v) => vio.observe(v));
      signal.addEventListener("abort", () => vio.disconnect());
    }
  }

  /* ---------- Swipe carousels: keep dots + arrows in sync with the swipe ---------- */
  $$<HTMLElement>("[data-swipe]").forEach((box) => {
    const track = box.querySelector<HTMLElement>("[data-swipe-track]");
    if (!track) return;
    const items = $$<HTMLElement>("[data-swipe-item]", track);
    const dots = $$<HTMLButtonElement>("[data-swipe-dot]", box);
    const prev = box.querySelector<HTMLButtonElement>("[data-swipe-prev]");
    const next = box.querySelector<HTMLButtonElement>("[data-swipe-next]");
    const current = () => {
      // The card whose left edge is closest to the track's left edge is the one on show.
      const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft || "0");
      let best = 0, dist = Infinity;
      items.forEach((it, i) => { const d = Math.abs(it.getBoundingClientRect().left - left); if (d < dist) { dist = d; best = i; } });
      return best;
    };
    const go = (i: number) => {
      const it = items[Math.max(0, Math.min(items.length - 1, i))];
      const x = it.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - parseFloat(getComputedStyle(track).scrollPaddingLeft || "0");
      track.scrollTo({ left: x, behavior: reduce ? "auto" : "smooth" });
    };
    let raf = 0, start = track.scrollLeft;
    const sync = () => {
      raf = 0;
      const k = current();
      dots.forEach((d, i) => d.setAttribute("aria-current", String(i === k)));
      if (prev) prev.disabled = k === 0;
      if (next) next.disabled = k === items.length - 1;
      if (Math.abs(track.scrollLeft - start) > 40) box.classList.add("has-swiped");
    };
    track.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true, signal });
    dots.forEach((d, i) => d.addEventListener("click", () => go(i), { signal }));
    prev?.addEventListener("click", () => go(current() - 1), { signal });
    next?.addEventListener("click", () => go(current() + 1), { signal });
    window.addEventListener("resize", () => { start = track.scrollLeft; sync(); }, { signal });
    sync();
  });

  return () => {
    ac.abort();
    io.disconnect();
    timers.forEach(clearTimeout);
    cancelAnimationFrame(frame);
  };
}
