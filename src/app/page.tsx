import type { CSSProperties } from "react";
import Link from "next/link";
import { site, demos, signatureDemos, packages, addons, peso } from "@/site.config";
import Interactions from "@/components/Interactions";
import { Lines, Settle, Words } from "@/components/text";
import { ArrowIcon, CheckIcon, CubeArrowIcon, MessengerIcon, PlusIcon } from "@/components/icons";

const founderFacts = [
  ["1st Runner-Up", "Best Start-Up, LIFTOFF SBG Expo 2026"],
  ["Fastest Solver", "Region XI IT Olympiad programming contest"],
  ["Speaks your language", "English, Filipino and Bisaya"],
];

// The hero devices lead with our best work: the signature 3D builds.
const showcase = signatureDemos.map((dm) => ({ slug: dm.slug, name: dm.name, desktop: dm.image, phone: dm.phone, long: false }));

// Which pricing filter tab a package belongs to.
const kindOf = (niche: string) => (niche.startsWith("Cafe") ? "cafe" : niche.startsWith("Dental") ? "clinic" : "clothing");

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const steps = [
  ["Free call", "A short online call on Messenger or Google Meet. Tell us about your business, and we'll show you the demos."],
  ["Clear quote", "A fixed price and timeline in writing before any work starts. No surprises later."],
  ["We build it", "Most sites are ready in 1–2 weeks. You review a private preview and ask for changes before anything goes live."],
  ["Launch and care", "We put it live on your domain, then handle hosting, updates and fixes every month."],
] as const;

const faqs = [
  ["How much does a website cost?", "Cafe and clinic sites start at ₱15,000 and clothing stores at ₱25,000. After a free call, we give you a fixed quote based on what you actually need."],
  ["How much is a 3D website like Tagay or Shitomai?", "There's no list price, because every 3D site is built around a different idea. Tell us what you have in mind on a free call, and you'll get a fixed quote and timeline in writing before any work starts."],
  ["How long does it take?", "Cafe and clinic sites take 1–2 weeks once we have your photos and details. A basic store takes 2–3 weeks, and a full online store takes 2–4 weeks."],
  ["What does the monthly fee cover?", "Hosting, your domain renewal, any content changes you ask for (prices, menu, staff, hours), fixes, and checking that your forms still deliver. It starts at ₱1,500 a month."],
  ["Can I update the site myself?", "You don't need to. Send us the change on Messenger and we make it, as part of your monthly care."],
  ["Who owns the website and domain?", "You do. The domain is registered in your name, and the site runs under your own account."],
  ["I already have a Facebook page. Why do I need a website?", "Facebook is great for posts, but your prices, hours and booking get buried. A website shows up on Google and answers the big questions in seconds."],
] as const;

const nav = [["Home", "#top", "hero"], ["Work", "#work", "work"], ["Try it", "#try", "try"], ["Pricing", "#pricing", "pricing"], ["How it works", "#how", "how"], ["Founder", "#founder", "founder"], ["FAQ", "#faq", "faq"]] as const;

const tape = ["Cafes", "Dental clinics", "Clothing brands", "3D websites", "Mobile-first", "Messenger-ready", "Found on Google", "Fast on mobile data", "Made in Davao"];

// Phones and tablets: "Swipe" hint, one dot per card, and back/next arrows.
// interactions.ts finds the track by data-swipe and keeps the dots and arrows in sync.
function SwipeControls({ names, dark }: { names: string[]; dark?: boolean }) {
  const ring = dark ? "ring-paper/25 text-paper hover:bg-paper/10" : "ring-ink-900/15 text-ink-950 hover:bg-ink-950/5";
  return (
    <div className="swipe-controls mt-8 flex items-center justify-between gap-4 lg:hidden">
      <p className={`swipe-hint flex items-center gap-2 text-[0.9375rem] font-semibold ${dark ? "text-paper-3" : "text-ink-700"}`} aria-hidden>
        <span className="swipe-hand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15" /></svg>
        </span>
        Swipe to see more
      </p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5" data-swipe-dots>
          {names.map((n, i) => (
            <button key={n} type="button" data-swipe-dot={i} aria-label={`Show ${n}`} aria-current={i === 0} className={`swipe-dot ${dark ? "is-dark" : ""}`} />
          ))}
        </div>
        <button type="button" data-swipe-prev aria-label="Previous demo" disabled className={`grid size-10 place-items-center rounded-full ring-1 transition disabled:opacity-35 active:scale-90 ${ring}`}><ArrowIcon className="size-4 rotate-180" /></button>
        <button type="button" data-swipe-next aria-label="Next demo" className={`grid size-10 place-items-center rounded-full ring-1 transition disabled:opacity-35 active:scale-90 ${ring}`}><ArrowIcon className="size-4" /></button>
      </div>
    </div>
  );
}

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 1.5c.4 4.6 1.9 7.7 4.4 9.2 1.6 1 3.7 1.4 6.1 1.3-4.6.4-7.7 1.9-9.2 4.4-1 1.6-1.4 3.7-1.3 6.1-.4-4.6-1.9-7.7-4.4-9.2-1.6-1-3.7-1.4-6.1-1.3 4.6-.4 7.7-1.9 9.2-4.4 1-1.6 1.4-3.7 1.3-6.1Z" />
    </svg>
  );
}

function Tape({ dark, reverse }: { dark?: boolean; reverse?: boolean }) {
  const items = [...tape, ...tape];
  return (
    <div className={`marquee-wrap py-4 ${dark ? "bg-ink-950 text-paper" : "bg-sun-400 text-ink-950"}`}>
      <div className={`marquee ${reverse ? "reverse" : ""}`} style={{ "--speed": reverse ? "46s" : "38s" } as CSSProperties}>
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
            {items.map((t, i) => (
              <li key={i} className="flex items-center gap-6 pr-6 text-[clamp(1.25rem,2.6vw,2rem)] font-semibold tracking-tight whitespace-nowrap">
                {t}
                <Star className={`size-5 ${dark ? "text-sun-400" : "text-ink-950"}`} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Intro loader (pure CSS) ---------- */}
      <div className="loader" aria-hidden>
        <div className="edge pb-[8svh]">
          <div className="loader-logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src="/logo-light-xl.webp" alt="" width={2094} height={400} />
          </div>
          <div className="mt-8 flex items-center justify-between gap-6 text-[0.9375rem] font-medium text-ink-300">
            <span>Websites for Davao businesses</span>
            <span className="loader-count" />
          </div>
          <div className="loader-bar mt-3"><i /></div>
        </div>
      </div>

      <Interactions />

      {/* Ambient background: slow drifting light, one theme for the whole page */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-clip">
        <div className="blob blob-a left-[55%] top-[-10%] size-[70vmax]" />
        <div className="blob blob-b left-[-25%] top-[30%] size-[65vmax]" />
        <div className="blob blob-c left-[30%] top-[60%] size-[55vmax]" />
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
          style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }}
        />
      </div>

      {/* Scroll progress */}
      <div data-progress aria-hidden className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-sun-500" style={{ scale: "0 1" }} />

      {/* ---------- Header: permanent bar. Thins out on scroll but never leaves. ---------- */}
      <header className="site-header sticky top-0 z-40">
        <div className="edge">
          <nav aria-label="Main" className="pop">
            <div className="header-row flex items-center justify-between gap-4">
              <a href="#top" className="shrink-0" aria-label={`${site.name}, home`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src="/logo-dark.webp" alt={site.name} width={335} height={64} className="header-logo w-auto" />
              </a>
              <ul className="relative hidden items-center gap-5 text-[0.9375rem] font-medium md:flex lg:gap-7">
                <span aria-hidden data-nav-ind className="nav-ind" />
                {nav.map(([t, h, id]) => (
                  <li key={h} className={h === "#how" ? "hidden lg:block" : undefined}>
                    <a data-nav={id} className="navlink relative py-1 text-ink-700 transition-colors hover:text-ink-950" href={h}>
                      {t}
                      <span aria-hidden className="navline" />
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#contact" data-magnetic className="btn btn-sun header-cta shrink-0 text-[0.9375rem]">
                <MessengerIcon className="size-4" />
                Book a call
              </a>
            </div>
            {/* Phones: the same links on a second row, always visible */}
            <ul className="header-links relative flex items-center justify-between text-[0.9375rem] font-medium sm:justify-start sm:gap-8 md:hidden">
              <span aria-hidden data-nav-ind className="nav-ind" />
              {nav.filter(([, h]) => h !== "#how").map(([t, h, id]) => (
                <li key={h}>
                  <a data-nav={id} className="navlink relative inline-block py-2 text-ink-700" href={h}>
                    {t}
                    <span aria-hidden className="navline" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section id="hero" className="hero-fabric relative flex min-h-[calc(100svh-6.5rem)] items-center overflow-clip pt-10 pb-20 md:min-h-[calc(100svh-4.5rem)]">
          <div className="edge relative z-10 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="pop glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[0.9375rem] font-medium" style={d(0)}>
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full rounded-full bg-sun-500 opacity-70 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-sun-500" />
                </span>
                Web design in {site.city.split(",")[0]} · Taking new clients
              </p>
              <h1 className="settle mt-7 text-[clamp(2.9rem,8.2vw,6.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                <Settle
                  start={0.05}
                  lines={[
                    "We build websites",
                    "for Davao",
                    <span key="r" className="rotator">
                      <span>
                        {["cafes.", "clinics.", "brands.", "businesses.", "cafes."].map((w, i) => (
                          <span key={i}><span className="mark">{w}</span></span>
                        ))}
                      </span>
                    </span>,
                  ]}
                />
              </h1>
              <p className="pop mt-7 max-w-[33rem] text-lg leading-relaxed text-ink-700 sm:text-xl" style={d(0.45)}>
                Fast, beautiful sites for cafes, dental clinics and clothing brands, so people who search for you find you,
                trust you and message you.
              </p>
              <a href="#signature" data-magnetic className="pop btn btn-3d mt-9" style={d(0.5)}>
                <CubeArrowIcon className="size-5" />
                See our 3D websites
                <span className="btn-3d-tag">New</span>
              </a>
              <div className="pop mt-3 flex flex-wrap gap-3" style={d(0.6)}>
                <a href={site.messenger} target="_blank" rel="noopener" data-magnetic className="btn btn-sun">
                  <MessengerIcon className="size-5" />
                  Message us on Messenger
                </a>
                <a href="#work" data-magnetic className="btn glass">
                  See our work
                  <ArrowIcon className="arrow size-4" />
                </a>
              </div>
              <ul className="pop mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-medium text-ink-700" style={d(0.65)}>
                {["Mobile-first", "Messenger-ready", "Found on Google"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><CheckIcon className="size-4 text-sun-600" />{t}</li>
                ))}
              </ul>
            </div>

            {/* 3D device duo: a browser and a phone that turn with the mouse and the scroll,
                cycling through every demo we've built (standard and signature). */}
            <div className="pop relative mx-auto aspect-[5/4] w-full max-w-[38rem] lg:mx-0 lg:scale-110 lg:origin-left" style={d(0.35)} aria-hidden>
              <div data-device className="device absolute inset-0">
                <div className="device-rig">
                  <div className="device-browser glass rounded-2xl p-1.5">
                    <div className="flex gap-1.5 px-2 pb-1.5 pt-1">
                      <i className="size-2 rounded-full bg-ink-200" /><i className="size-2 rounded-full bg-ink-200" /><i className="size-2 rounded-full bg-ink-200" />
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-paper-2">
                      {showcase.map((s, i) => (
                        // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP
                        <img key={s.slug} data-screen={i} src={s.desktop} alt="" width={1200} height={750} loading="eager" className={`device-screen absolute inset-0 size-full object-cover object-top${i ? "" : " is-active"}`} />
                      ))}
                    </div>
                  </div>
                  <div className="device-phone">
                    <div className="device-glass">
                      {showcase.map((s, i) => (
                        // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP
                        <img key={s.slug} data-screen={i} src={s.phone} alt="" width={520} height={s.long ? 3200 : 1126} loading="eager" className={`device-screen absolute inset-x-0 top-0 w-full${s.long ? " is-long" : " h-full object-cover object-top"}${i ? "" : " is-active"}`} />
                      ))}
                      <span className="device-notch" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="device-label glass absolute -bottom-3 left-[6%] z-40 rounded-full px-4 py-2 text-[0.9375rem] font-medium whitespace-nowrap">
                <span className="text-ink-600">Now showing</span> <span data-device-name className="font-semibold">{showcase[0].name}</span>
              </p>
              <div data-parallax="60" className="absolute -right-2 top-0 z-40 hidden transition-transform duration-500 ease-out-soft sm:-right-6 lg:block">
                <div className="float glass flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-[0.9375rem] font-semibold" style={{ animationDelay: "-1s" }}>
                  <span className="grid size-7 place-items-center rounded-full bg-sun-400"><MessengerIcon className="size-4" /></span>
                  New message
                </div>
              </div>
              <div data-parallax="54" className="absolute -left-4 -top-6 z-40 transition-transform duration-500 ease-out-soft">
                <div className="float glass rounded-2xl px-4 py-3" style={{ animationDelay: "-3.5s" }}>
                  <p className="font-mono text-2xl font-semibold leading-none text-sun-700">90+</p>
                  <p className="mt-1 text-sm font-medium text-ink-700">Mobile speed target</p>
                </div>
              </div>
            </div>
          </div>

          <a href="#why" className="pop absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm font-medium text-ink-600 md:flex" style={d(0.9)}>
            Scroll
            <span className="relative h-10 w-px overflow-clip bg-ink-200">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-ink-800 motion-safe:animate-[scrollcue_1.8s_ease-in-out_infinite]" />
            </span>
          </a>
        </section>

        {/* ---------- Crossing tapes ---------- */}
        <section aria-label="What we do" className="relative overflow-clip py-10">
          <div className="-rotate-2 scale-105"><Tape dark /></div>
          <div className="-mt-2 rotate-1 scale-105"><Tape reverse /></div>
        </section>

        {/* ---------- Why ---------- */}
        <section id="why" className="py-28 sm:py-40">
          <div className="edge">
            <p className="eyebrow" data-reveal>Why a website</p>
            <h2 data-scrub className="scrub mt-8 max-w-[22ch] text-[clamp(2rem,5.4vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
              <Words text="Customers look you up before they walk in. If all they find is a Facebook page buried in posts, they go to the shop next door." />
            </h2>
            <div className="mt-16 grid gap-4 sm:grid-cols-3">
              {[
                ["Found on Google", "Show up when people search for a cafe, dentist or shop near them.", "G"],
                ["Always current", "Menu, prices and hours in one place, updated whenever you ask.", "↻"],
                ["One tap to reach you", "Messenger and call buttons on every page turn interest into a conversation.", "→"],
              ].map(([t, txt, ic], i) => (
                <div key={t} data-reveal style={d(i * 0.1)} className="spot glass group rounded-3xl p-7 transition-transform duration-500 ease-out-soft hover:-translate-y-1.5">
                  <span aria-hidden className="grid size-11 place-items-center rounded-2xl bg-ink-950 font-mono text-lg font-semibold text-paper transition-transform duration-500 ease-out-soft group-hover:-rotate-6 group-hover:scale-110">{ic}</span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{txt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Before / after ---------- */}
        <section id="difference" className="pb-24 sm:pb-32">
          <div className="edge">
            <p className="eyebrow" data-reveal>See the difference</p>
            <h2 className="h2 mt-6" data-lines><Lines lines={["Same business.", "A very different first impression."]} /></h2>
            <p data-reveal className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-700">
              Drag the handle. On the left, what customers find when there&apos;s only a social page. On the right, the same cafe with a website.
            </p>
            <div data-reveal="scale" className="mt-12">
              <div data-compare className="compare relative aspect-[4/5] overflow-clip rounded-[2rem] bg-paper-2 ring-1 ring-ink-900/10 select-none sm:aspect-[16/10]" style={{ boxShadow: "0 40px 80px -40px oklch(0.209 0.01 53 / 0.45)" }}>
                {/* After: the website */}
                <div className="absolute inset-0">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src="/work/coffee-and-cakes-wide.webp" alt="The Coffee and Cakes demo website, with its menu, opening hours and reservation button" width={1600} height={1000} loading="lazy" className="size-full object-cover object-left-top" />
                  <ul className="absolute bottom-5 right-5 grid justify-items-end gap-2 sm:bottom-8 sm:right-8">
                    {["Menu with prices", "Open now badge", "Reserve a table", "Found on Google"].map((t) => (
                      <li key={t} className="flex items-center gap-2 rounded-full bg-ink-950 py-2 pl-3 pr-4 text-[0.9375rem] font-semibold text-paper shadow-lg whitespace-nowrap">
                        <CheckIcon className="size-4 text-sun-400" />{t}
                      </li>
                    ))}
                  </ul>
                  <span className="absolute right-5 top-5 rounded-full bg-sun-500 px-3.5 py-1.5 text-sm font-semibold text-ink-950 sm:right-8 sm:top-8">With a website</span>
                </div>
                {/* Before: a social page only */}
                <div className="compare-before absolute inset-0 bg-paper-2" aria-hidden>
                  <div className="h-[28%] bg-[linear-gradient(135deg,var(--color-ink-200),var(--color-ink-100))]" />
                  <div className="px-5 sm:px-10">
                    <div className="-mt-10 flex items-end gap-4">
                      <span className="grid size-20 shrink-0 place-items-center rounded-full border-4 border-paper-2 bg-ink-300 text-2xl font-semibold text-paper">C</span>
                      <div className="pb-1"><p className="text-lg font-semibold">Coffee and Cakes</p><p className="text-sm font-medium text-ink-600">Cafe · Davao City</p></div>
                    </div>
                    <div className="mt-6 grid max-w-[32rem] gap-3">
                      {[0, 1].map((k) => (
                        <div key={k} className="rounded-2xl bg-white p-4">
                          <div className="flex items-center gap-3"><span className="size-8 rounded-full bg-ink-200" /><div className="grid gap-1.5"><span className="h-2 w-28 rounded bg-ink-200" /><span className="h-2 w-16 rounded bg-ink-100" /></div></div>
                          <div className="mt-3 grid gap-1.5"><span className="h-2 w-full rounded bg-ink-100" /><span className="h-2 w-4/5 rounded bg-ink-100" /></div>
                          <div className="mt-3 h-16 rounded-xl bg-ink-100 sm:h-24" />
                        </div>
                      ))}
                    </div>
                  </div>
                  {[["Is it open today?", "left-[8%] top-[34%]"], ["How much is a latte?", "left-[30%] top-[52%] sm:left-[34%]"], ["Where exactly are you?", "left-[6%] top-[74%]"]].map(([q, pos], i) => (
                    <span key={q} className={`absolute ${pos} float rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[0.9375rem] font-semibold text-ink-900 shadow-[0_12px_30px_-12px_oklch(0.209_0.01_53/0.45)] ring-1 ring-sun-300 whitespace-nowrap`} style={{ animationDelay: `${-i * 2}s` }}>
                      {q}
                    </span>
                  ))}
                  <span className="absolute left-5 top-5 rounded-full bg-ink-950 px-3.5 py-1.5 text-sm font-semibold text-paper sm:left-8 sm:top-8">Social page only</span>
                </div>
                {/* Handle */}
                <div aria-hidden className="compare-handle pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_oklch(0.209_0.01_53/0.15)]">
                  <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-950 shadow-[0_10px_30px_-10px_oklch(0.209_0.01_53/0.6)]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
                  </span>
                </div>
                <input type="range" min={0} max={100} defaultValue={50} step={0.5} aria-label="Slide to compare a social page with a website" className="compare-range absolute inset-0 size-full cursor-ew-resize opacity-0" />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Work: stacking cards ---------- */}
        <section id="work" className="pb-16 sm:pb-24">
          <div className="edge">
            <p className="eyebrow" data-reveal>Our work</p>
            <h2 className="h2 mt-6" data-lines>
              <Lines lines={["Three businesses.", "Three very different looks."]} />
            </h2>
            <p data-reveal className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-700">
              These are demo businesses we built to show what&apos;s possible. Yours gets your own name, colors, photos and real reviews.
            </p>
            <div data-swipe className="swipe">
            <SwipeControls names={demos.map((dm) => dm.name)} />
            <div data-stack data-swipe-track role="region" aria-label="Demo websites" tabIndex={0} className="swipe-track mt-5 lg:mt-16">
              {demos.map((dm, i) => (
                <div key={dm.slug} data-card data-swipe-item className="swipe-item lg:sticky lg:mb-16" style={{ top: `calc(5.75rem + ${i * 1.5}rem)` }}>
                  <article
                    data-reveal="scale"
                    className="group h-full origin-top overflow-clip rounded-[2.25rem] p-6 will-change-transform sm:p-10"
                    style={{
                      background: dm.theme.bg,
                      color: dm.theme.text,
                      boxShadow: `0 30px 60px -30px ${dm.theme.dark ? "oklch(0.1 0.01 125 / 0.6)" : "oklch(0.27 0.05 53 / 0.3)"}`,
                    }}
                  >
                    <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                      <div>
                        <p className="font-mono text-sm font-medium" style={{ color: dm.theme.muted }}>{String(i + 1).padStart(2, "0")} / 03 · {dm.niche}</p>
                        <h3 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em]">{dm.name}</h3>
                        <p className="mt-4 max-w-[28rem] text-lg leading-relaxed" style={{ color: dm.theme.muted }}>{dm.blurb}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {dm.features.map((f) => (
                            <li key={f} className="rounded-full px-3.5 py-1.5 text-[0.9375rem] font-medium" style={{ background: dm.theme.chip }}>{f}</li>
                          ))}
                        </ul>
                        <a
                          href={dm.url}
                          target="_blank"
                          rel="noopener"
                          data-magnetic
                          className="btn mt-8"
                          style={{ background: dm.theme.accent, color: dm.theme.dark ? "oklch(0.18 0.01 125)" : "oklch(0.99 0 0)" }}
                        >
                          Visit the live demo
                          <ArrowIcon className="arrow size-4" />
                        </a>
                      </div>
                      <div data-tilt className="tilt relative order-first pb-10 sm:pb-12 lg:order-none">
                        <div className="overflow-hidden rounded-2xl ring-1 ring-black/10" style={{ boxShadow: "0 24px 50px -24px oklch(0.16 0.035 53 / 0.45)" }}>
                          <div className="flex gap-1.5 bg-white/80 px-3 py-2"><i className="size-2.5 rounded-full bg-ink-200" /><i className="size-2.5 rounded-full bg-ink-200" /><i className="size-2.5 rounded-full bg-ink-200" /></div>
                          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
                          <img src={dm.image} alt={`${dm.name} demo website on a laptop`} loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover object-top" />
                        </div>
                        <div className="shot-frame absolute -bottom-2 right-3 aspect-[9/19] w-[30%] overflow-hidden rounded-[1.4rem] border-[5px] border-ink-950 bg-white sm:right-6" style={{ boxShadow: "0 24px 40px -18px oklch(0.16 0.035 53 / 0.6)" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
                          <img src={dm.image.replace(".webp", "-full.webp")} alt={`${dm.name} demo website on a phone`} loading="lazy" width={520} height={3200} className="shot absolute inset-x-0 top-0 w-full" />
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
            </div>
          </div>
        </section>

        {/* ---------- Signature 3D builds: pinned scroll turntable ---------- */}
        <section id="signature" aria-labelledby="sig-title" className="sig relative bg-ink-950 text-paper">
          <div data-turntable className="sig-track" style={{ "--n": signatureDemos.length } as CSSProperties}>
            <div className="sig-pin">
              <div className="edge grid w-full items-center gap-10 py-24 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:py-0">
                <div>
                  <p className="eyebrow !text-sun-300" data-reveal>Signature 3D builds</p>
                  <h2 id="sig-title" className="h2 mt-6" data-lines><Lines lines={["Websites people", "want to play with."]} /></h2>
                  <p data-reveal className="mt-6 max-w-[30rem] text-lg leading-relaxed text-paper-3">
                    Drinks that splash in 3D. Rings you can turn and try on. These are built around one idea for one business, so each is quoted after a free call, not from a price list.
                  </p>
                  <div data-reveal className="mt-8 hidden items-center gap-4 font-mono text-sm font-medium text-paper-3 lg:flex" aria-hidden>
                    <span data-sig-count className="text-paper">01</span>
                    <span className="relative h-0.5 w-24 overflow-clip rounded bg-paper/15"><span className="sig-bar absolute inset-0 origin-left rounded bg-sun-400" /></span>
                    <span>{String(signatureDemos.length).padStart(2, "0")}</span>
                  </div>
                  <a href={site.messenger} target="_blank" rel="noopener" data-magnetic data-reveal className="btn btn-sun mt-8">
                    <MessengerIcon className="size-5" />
                    Ask about a 3D site
                  </a>
                </div>
                <div data-swipe className="swipe min-w-0">
                <SwipeControls names={signatureDemos.map((dm) => dm.name)} dark />
                <div data-swipe-track role="region" aria-label="3D demo websites" tabIndex={0} className="sig-stage">
                  {signatureDemos.map((dm, i) => (
                    <article
                      key={dm.slug}
                      data-sig-card={i}
                      data-swipe-item
                      className="sig-card flex flex-col overflow-clip rounded-[2rem] p-4 sm:p-5"
                      style={{ background: dm.theme.bg, color: dm.theme.text, boxShadow: "0 50px 90px -40px oklch(0.05 0.01 53 / 0.9)" }}
                    >
                      <div className="relative min-h-0 flex-1">
                        <div className="sig-shot h-full overflow-hidden rounded-[1.35rem] ring-1 ring-white/15">
                          {dm.video ? (
                            <video data-autoplay muted loop playsInline preload="none" poster={dm.image} width={1200} height={750} aria-label={`Screen recording of the ${dm.name} demo website`} className="aspect-[16/10] size-full object-cover object-top">
                              <source src={`${dm.video}.mp4`} type="video/mp4" />
                            </video>
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP
                            <img src={dm.image} alt={`${dm.name} demo website on a laptop`} loading="lazy" width={1200} height={750} className="aspect-[16/10] size-full object-cover object-top" />
                          )}
                        </div>
                        {dm.video ? (
                          <button type="button" data-vid-toggle aria-pressed="false" className="vid-toggle">
                            <span aria-hidden className="vid-dot" />
                            <span className="vid-label">Play video</span>
                          </button>
                        ) : null}
                        <div className="absolute -bottom-3 right-4 aspect-[9/19.5] w-[22%] overflow-hidden rounded-[1.3rem] border-[5px] border-ink-950 bg-ink-950" style={{ boxShadow: "0 24px 40px -16px oklch(0.05 0.01 53 / 0.8)" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
                          <img src={dm.phone} alt={`${dm.name} demo website on a phone`} loading="lazy" width={520} height={1126} className="size-full object-cover object-top" />
                        </div>
                      </div>
                      <div className="grid gap-x-6 gap-y-4 px-2 pb-2 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
                        <div>
                          <p className="font-mono text-sm font-medium opacity-80">{String(i + 1).padStart(2, "0")} · {dm.niche} · Concept demo</p>
                          <h3 className="mt-1.5 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.03em]">{dm.name}</h3>
                          <p className="mt-3 max-w-[30rem] leading-relaxed opacity-90">{dm.line}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {dm.features.map((f) => (
                              <li key={f} className="rounded-full bg-white/12 px-3 py-1 text-sm font-medium">{f}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-col items-start gap-3 sm:items-end">
                          <p className="text-sm font-medium opacity-80">Price: <span className="font-semibold opacity-100">custom quote</span></p>
                          <a href={dm.url} target="_blank" rel="noopener" data-magnetic className="btn" style={{ background: dm.theme.accent, color: "oklch(0.2 0.02 53)" }}>
                            Visit the live demo
                            <ArrowIcon className="arrow size-4" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Try it: live preview with their business ---------- */}
        <section id="try" className="py-24 sm:py-32">
          <div className="edge">
            <p className="eyebrow" data-reveal>Try it</p>
            <h2 className="h2 mt-6" data-lines><Lines lines={["See your business online", "in five seconds."]} /></h2>
            <p data-reveal className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-700">
              Type your business name, pick what you do and a color. This is a quick sketch. Your real site is designed around your own photos and brand.
            </p>
            <div data-configurator className="mt-12 grid items-start gap-6 lg:grid-cols-[0.75fr_1.25fr]">
              <div data-reveal className="glass grid gap-7 rounded-[2rem] p-6 sm:p-8">
                <label className="grid gap-2">
                  <span className="text-[0.9375rem] font-semibold">Business name</span>
                  <input data-cfg-input="name" id="cfg-name" maxLength={28} placeholder="e.g. Kape ni Maria" autoComplete="organization" className="field" />
                </label>
                <fieldset className="grid gap-2">
                  <legend className="mb-2 text-[0.9375rem] font-semibold">What do you do?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {[["cafe", "Cafe"], ["dental", "Clinic"], ["clothing", "Clothing"]].map(([v, t], i) => (
                      <label key={v} className="seg">
                        <input type="radio" name="cfg-kind" value={v} defaultChecked={i === 0} className="sr-only" />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="mb-3 text-[0.9375rem] font-semibold">Brand color</legend>
                  <div className="flex gap-3">
                    {[["oklch(0.636 0.181 38)", "Orange"], ["oklch(0.55 0.1 190)", "Teal"], ["oklch(0.45 0.08 55)", "Coffee"], ["oklch(0.5 0.16 350)", "Berry"], ["oklch(0.209 0.01 53)", "Black"]].map(([c, t], i) => (
                      <label key={t} className="swatch" style={{ "--c": c } as CSSProperties}>
                        <input type="radio" name="cfg-color" value={c} defaultChecked={i === 0} className="sr-only" aria-label={t} />
                        <span aria-hidden />
                      </label>
                    ))}
                  </div>
                </fieldset>
                <a data-cfg-send href={site.messenger} target="_blank" rel="noopener" data-magnetic className="btn btn-sun w-fit">
                  <MessengerIcon className="size-5" />
                  I want a site like this
                </a>
              </div>

              <div data-reveal style={d(0.1)} data-tilt className="tilt">
                <div data-cfg-stage className="cfg-stage overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-ink-900/10" style={{ boxShadow: "0 40px 80px -40px oklch(0.209 0.01 53 / 0.5)" }}>
                  <div className="flex items-center gap-3 border-b border-ink-900/5 bg-paper-2 px-4 py-3">
                    <span className="flex gap-1.5"><i className="size-2.5 rounded-full bg-ink-200" /><i className="size-2.5 rounded-full bg-ink-200" /><i className="size-2.5 rounded-full bg-ink-200" /></span>
                    <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-1 font-mono text-sm text-ink-600">yourbusiness.com</span>
                  </div>
                  <div data-cfg-swap className="cfg-site">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 font-semibold">
                        <span data-cfg="initial" className="cfg-logo">Y</span>
                        <span data-cfg="name" className="truncate">Your Business</span>
                      </span>
                      <span className="cfg-nav hidden gap-4 text-ink-600 sm:flex"><span data-cfg="nav0">Menu</span><span data-cfg="nav1">Visit</span><span data-cfg="nav2">Reserve</span></span>
                    </div>
                    <div className="cfg-hero">
                      <div>
                        <span data-cfg="badge" className="cfg-badge">Open now · until 9 PM</span>
                        <p data-cfg="title" className="cfg-title">Coffee worth the trip.</p>
                        <p data-cfg="sub" className="cfg-sub">Freshly brewed coffee and homemade cakes, right here in Davao City.</p>
                        <div className="mt-[4cqi] flex flex-wrap gap-[1.5cqi]">
                          <span data-cfg="cta" className="cfg-btn">See the menu</span>
                          <span className="cfg-btn cfg-btn-ghost">Message us</span>
                        </div>
                      </div>
                      <div className="cfg-art" aria-hidden><span data-cfg="initial">Y</span></div>
                    </div>
                    <div className="cfg-items">
                      {[["Spanish Latte", "₱160"], ["Ube Cheesecake", "₱180"], ["Iced Americano", "₱120"]].map(([n, p], i) => (
                        <div key={i} className="cfg-item">
                          <span className="cfg-thumb" style={{ "--k": i } as CSSProperties} />
                          <span data-cfg={`item${i}`} className="font-semibold">{n}</span>
                          <span data-cfg={`price${i}`} className="cfg-price">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-ink-600">Sample content and prices for illustration.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section id="pricing" className="py-24 sm:py-32">
          <div className="edge">
            <p className="eyebrow" data-reveal>What we offer</p>
            <h2 className="h2 mt-6" data-lines><Lines lines={["Pick a starting point."]} /></h2>
            <p data-reveal className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-700">
              Every price is a starting point. After a free call, you get a fixed quote in writing before any work begins.
            </p>
            <div data-filter role="group" aria-label="Filter prices by business" className="filter glass relative mt-10 inline-flex max-w-full flex-wrap rounded-full p-1.5">
              <span aria-hidden data-filter-pill className="filter-pill" />
              {[["all", "All"], ["cafe", "Cafe"], ["clinic", "Clinic"], ["clothing", "Clothing"], ["3d", "3D"]].map(([k, t], i) => (
                <button key={k} type="button" data-kind={k} aria-pressed={i === 0} className="filter-btn">{t}</button>
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {packages.map((p, i) => (
                <article key={p.name} data-kind-item={kindOf(p.niche)} data-reveal style={d(i * 0.08)} className="spot glass flex flex-col rounded-3xl p-7 transition-transform duration-500 ease-out-soft hover:-translate-y-2">
                  <p className="text-[0.9375rem] font-medium text-ink-600">{p.niche}</p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-6 text-[0.9375rem] font-medium text-ink-600">Starts at</p>
                  <p data-count={p.from} className="font-mono text-[2.1rem] font-semibold leading-none tracking-tight">{peso(p.from)}</p>
                  <p className="mt-3 font-mono text-sm font-medium text-ink-600">Ready in {p.time}</p>
                  <ul className="mt-6 grid gap-2.5 border-t border-ink-900/10 pt-5">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2.5 leading-snug"><CheckIcon className="mt-0.5 size-4 shrink-0 text-sun-600" /><span>{it}</span></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <article data-kind-item="3d" data-reveal className="mt-4 grid items-center gap-6 rounded-3xl bg-ink-950 p-7 text-paper sm:p-9 md:grid-cols-[1fr_auto]" style={{ boxShadow: "0 30px 60px -30px oklch(0.209 0.01 53 / 0.55)" }}>
              <div>
                <p className="text-[0.9375rem] font-medium text-sun-300">Signature 3D site</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">Custom quote, built around your idea.</h3>
                <p className="mt-2 max-w-[40rem] leading-relaxed text-paper-3">
                  Scroll-driven 3D like Tagay and Shitomai. The price and timeline depend on what you want it to do, so we set both together after a free call.
                </p>
              </div>
              <a href="#signature" data-magnetic className="btn btn-sun whitespace-nowrap">
                See the 3D builds
                <ArrowIcon className="arrow size-4" />
              </a>
            </article>
            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_1.25fr]">
              {addons.map((a, i) => (
                <div key={a.name} data-reveal style={d(0.1 + i * 0.08)} className="spot glass rounded-3xl p-7">
                  <p className="text-[0.9375rem] font-medium text-ink-600">Add-on</p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{a.name}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-700">{a.detail}</p>
                  <p className="mt-5 font-mono text-xl font-semibold">+{peso(a.from)}</p>
                </div>
              ))}
              <div
                data-reveal
                style={{ ...d(0.26), background: "linear-gradient(150deg, var(--color-sun-300), var(--color-sun-400))", boxShadow: "inset 0 1px 0 oklch(0.95 0.04 38 / 0.9), 0 20px 40px -18px oklch(0.5 0.17 38 / 0.6)" }}
                className="shine relative overflow-clip rounded-3xl p-7 text-ink-950"
              >
                <p className="flex items-center gap-2 text-[0.9375rem] font-semibold text-sun-900"><Star className="size-4 motion-safe:animate-spin [animation-duration:6s]" /> Founding clients</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">Only three spots at our launch price.</h3>
                <p className="mt-2 leading-relaxed text-ink-900">
                  Our first three clients get a discount in exchange for an honest review and permission to show their site. Once they&apos;re taken, they&apos;re gone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- What's included: bento ---------- */}
        <section className="py-24 sm:py-32">
          <div className="edge">
            <p className="eyebrow" data-reveal>Every site includes</p>
            <h2 className="h2 mt-6" data-lines><Lines lines={["Everything a local", "business actually needs."]} /></h2>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Monthly care: live chat demo */}
              <div data-reveal className="glass flex flex-col rounded-[2rem] p-7 sm:col-span-2 lg:row-span-2">
                <p className="text-[0.9375rem] font-semibold text-sun-700">Monthly care</p>
                <h3 className="mt-2 max-w-[18ch] text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]">No dashboard to learn. Just message us.</h3>
                <div data-chat className="mt-7 grid flex-1 content-start gap-3 rounded-3xl bg-paper-2 p-4 sm:p-5">
                  <div data-at="250" className="bubble max-w-[85%] justify-self-start rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                    <p className="text-sm font-semibold text-ink-600">Coffee shop owner</p>
                    <p className="mt-0.5">Hi! Can you add our new Ube Latte to the menu? ₱160 😊</p>
                  </div>
                  <div data-at="1100" data-until="2500" className="bubble justify-self-end rounded-2xl bg-sun-200 px-4 py-3 text-ink-800"><span className="typing" role="img" aria-label="Typing"><i /><i /><i /></span></div>
                  <div data-at="2500" className="bubble max-w-[85%] justify-self-end rounded-2xl rounded-br-md bg-sun-400 px-4 py-3 text-ink-950">
                    <p className="text-sm font-semibold text-sun-900">{site.name}</p>
                    <p className="mt-0.5">Done! It&apos;s live on your menu now. ✓</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                  <p className="max-w-[22rem] leading-relaxed text-ink-700">Hosting, domain renewal, content updates and fixes, all covered.</p>
                  <p className="font-mono text-3xl font-semibold leading-none">{peso(1500)}<span className="font-sans text-base font-medium text-ink-600">/month+</span></p>
                </div>
              </div>

              <div data-reveal data-inview style={d(0.08)} className="glass flex flex-col justify-between rounded-[2rem] p-7">
                <svg viewBox="0 0 36 36" className="size-24 -rotate-90" aria-hidden>
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="var(--color-ink-100)" strokeWidth="3.2" />
                  <circle className="ring" cx="18" cy="18" r="15.9155" fill="none" stroke="var(--color-sun-500)" strokeWidth="3.2" strokeLinecap="round" pathLength={100} />
                </svg>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold tracking-tight">Fast on mobile data</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-700">We aim for 90+ on Google&apos;s mobile speed test.</p>
                </div>
              </div>

              <div data-reveal style={d(0.14)} className="flex flex-col justify-between rounded-[2rem] bg-ink-950 p-7 text-paper" >
                <span className="grid size-14 place-items-center rounded-2xl bg-sun-400 text-ink-950 motion-safe:animate-bounce [animation-duration:2.4s]"><MessengerIcon className="size-7" /></span>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold tracking-tight">Messenger, one tap away</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-300">A message button on every page, plus click-to-call.</p>
                </div>
              </div>

              <div data-reveal style={d(0.08)} className="glass rounded-[2rem] p-7">
                <p className="flex gap-0.5 text-sun-500" role="img" aria-label="5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-5" />)}</p>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">Your real reviews</h3>
                <p className="mt-1.5 leading-relaxed text-ink-700">From Google and Facebook, linked to the source.</p>
              </div>

              <div data-reveal style={d(0.14)} className="glass rounded-[2rem] p-7">
                <span aria-hidden className="relative block size-12">
                  <span className="absolute inset-0 rounded-full bg-sun-400/40 motion-safe:animate-ping [animation-duration:2.2s]" />
                  <span className="absolute inset-2.5 rounded-full bg-sun-500 ring-4 ring-white" />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">Map, hours and directions</h3>
                <p className="mt-1.5 leading-relaxed text-ink-700">Landmark directions, the way people in Davao give them.</p>
              </div>

              {[
                ["Built for phones first", "Designed for the screen your customers actually use."],
                ["Found on Google", "Titles, descriptions, link previews and your Business Profile."],
                ["Your own domain", "Registered in your name. The site is yours, always."],
                ["Privacy page included", "Forms follow the Philippine Data Privacy Act."],
              ].map(([t, txt], i) => (
                <div key={t} data-reveal style={d(i * 0.06)} className="rounded-[2rem] border border-ink-900/10 p-7 transition-colors duration-300 hover:bg-white/60">
                  <h3 className="text-lg font-semibold tracking-tight">{t}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-700">{txt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how" className="py-24 sm:py-32">
          <div className="edge">
            <p className="eyebrow" data-reveal>How it works</p>
            <h2 className="h2 mt-6" data-lines><Lines lines={["From first message to", "live site in 1–2 weeks."]} /></h2>
            <ol data-process className="relative mt-16 grid gap-10 pl-10 md:grid-cols-4 md:gap-6 md:pl-0 md:pt-12">
              <span aria-hidden className="absolute left-[11px] top-0 h-full w-0.5 rounded bg-ink-900/10 md:left-0 md:top-[11px] md:h-0.5 md:w-full" />
              <span aria-hidden className="process-line absolute left-[11px] top-0 h-full w-0.5 rounded bg-sun-500 md:left-0 md:top-[11px] md:h-0.5 md:w-full" />
              {steps.map(([t, txt], i) => (
                <li key={t} data-step className="step relative">
                  <span aria-hidden className="step-dot absolute -left-10 top-0 size-6 rounded-full border-4 border-paper bg-ink-200 md:-top-12 md:left-0" />
                  <p className="font-mono text-sm font-semibold text-sun-700">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{txt}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Founder ---------- */}
        <section id="founder" aria-labelledby="founder-title" className="py-24 sm:py-32">
          <div className="edge grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal data-tilt className="tilt relative mx-auto w-full max-w-[22rem] lg:mx-0">
              <div className="overflow-clip rounded-[2rem] bg-ink-100" style={{ boxShadow: "0 40px 70px -40px oklch(0.4 0.06 53 / 0.55)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
                <img src="/founder.webp" alt="Simar, founder of Simmerly Web" width={720} height={997} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
              </div>
              <p className="glass float absolute -bottom-5 left-5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap">Founder · Davao City</p>
            </div>
            <div>
              <p className="eyebrow" data-reveal>Who&apos;s behind it</p>
              <h2 id="founder-title" className="h2 mt-6" data-lines><Lines lines={["Hi, I\u2019m Simar.", "I build every site myself."]} /></h2>
              <p data-reveal className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-700">
                I&apos;m a Computer Science student at Ateneo de Davao University, and I build web apps end to end, from the screens
                people tap to the database behind them. When you message Simmerly Web, you talk to the person who designs, builds
                and looks after your site.
              </p>
              <ul data-reveal className="mt-8 grid gap-3 sm:grid-cols-3">
                {founderFacts.map(([big, small]) => (
                  <li key={big} className="rounded-2xl bg-white/70 p-4 ring-1 ring-ink-900/10">
                    <p className="text-lg font-semibold tracking-tight">{big}</p>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-ink-700">{small}</p>
                  </li>
                ))}
              </ul>
              <div data-reveal className="mt-8 flex flex-wrap gap-3">
                <a href={site.founderPortfolio} target="_blank" rel="noopener" data-magnetic className="btn btn-ink">
                  See my full portfolio
                  <ArrowIcon className="arrow size-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="py-24 sm:py-32">
          <div className="edge grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow" data-reveal>Questions</p>
              <h2 className="h2 mt-6" data-lines><Lines lines={["Good questions,", "straight answers."]} /></h2>
              <p data-reveal className="mt-6 max-w-[24rem] text-lg leading-relaxed text-ink-700">Something else on your mind? Ask us on Messenger. We&apos;re happy to help.</p>
            </div>
            <div data-reveal className="border-t border-ink-900/10">
              {faqs.map(([q, a], i) => (
                <div key={q} className="border-b border-ink-900/10">
                  <h3>
                    <button data-faq aria-expanded="false" aria-controls={`faq-${i}`} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-tight transition-colors hover:text-sun-700">
                      {q}
                      <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-white/70 ring-1 ring-ink-900/10"><PlusIcon className="size-4" /></span>
                    </button>
                  </h3>
                  <div id={`faq-${i}`} className="faq-panel">
                    <div><p className="max-w-[40rem] pb-6 leading-relaxed text-ink-700">{a}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="py-16 sm:py-24">
          <div className="edge">
            <div
              data-reveal="scale"
              className="relative overflow-clip rounded-[2.5rem] p-7 sm:p-12 lg:p-16"
              style={{ background: "linear-gradient(150deg, var(--color-sun-300), var(--color-sun-400) 55%, var(--color-sun-500))", boxShadow: "0 40px 80px -40px oklch(0.5 0.17 38 / 0.7)" }}
            >
              <div aria-hidden className="blob blob-c -right-[20%] -top-[30%] size-[40rem] opacity-70" />
              <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
                <div>
                  <p className="eyebrow !text-sun-900">Book a free call</p>
                  <blockquote data-lines className="hang mt-6 text-[clamp(2.5rem,6.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink-950">
                    <Lines lines={["“Your shop closes.", "Your website", "doesn’t.”"]} />
                  </blockquote>
                  <p data-reveal className="mt-7 max-w-[30rem] text-lg leading-relaxed text-ink-900">
                    Every night, people search for what you sell. Book a free call today and let&apos;s make sure they find you,
                    even after you&apos;ve closed for the day.
                  </p>
                  <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <a href={site.messenger} target="_blank" rel="noopener" data-magnetic className="btn btn-ink !px-6 !py-4 text-lg">
                      <MessengerIcon className="size-6 text-sun-400" />
                      Message us on Messenger
                    </a>
                  </div>
                  <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] font-semibold text-ink-900">
                    <li><a className="underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900" href={site.facebook} target="_blank" rel="noopener">Facebook</a></li>
                    <li><a className="underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900" href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
                    <li><a className="underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900" href={`mailto:${site.email}`}>{site.email}</a></li>
                  </ul>
                </div>

                <form data-contact data-reveal style={d(0.1)} className="grid gap-4 rounded-3xl bg-paper p-6 shadow-[0_30px_60px_-30px_oklch(0.5_0.17_38/0.7)] sm:p-8">
                  <h3 className="text-xl font-semibold tracking-tight">Prefer to write it out?</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5"><span className="text-[0.9375rem] font-medium">Your name</span>
                      <input id="c-name" required name="name" autoComplete="name" placeholder="Maria" className="field" /></label>
                    <label className="grid gap-1.5"><span className="text-[0.9375rem] font-medium">Business name</span>
                      <input id="c-business" required name="business" autoComplete="organization" placeholder="Your shop's name" className="field" /></label>
                  </div>
                  <label className="grid gap-1.5"><span className="text-[0.9375rem] font-medium">Type of business</span>
                    <select id="c-type" required name="type" defaultValue="" className="field">
                      <option value="" disabled>Choose one</option>
                      <option>Cafe or restaurant</option><option>Dental or medical clinic</option><option>Clothing brand</option><option>Something else</option>
                    </select></label>
                  <label className="grid gap-1.5"><span className="text-[0.9375rem] font-medium">What do you need? <span className="text-ink-500">(optional)</span></span>
                    <textarea id="c-message" name="message" rows={3} placeholder="We only have a Facebook page and want customers to find our menu and hours." className="field" /></label>
                  <button type="submit" data-magnetic className="btn btn-sun mt-1 w-fit">
                    <MessengerIcon className="size-5" />
                    Send on Messenger
                  </button>
                  <p data-status aria-live="polite" className="text-[0.9375rem] text-ink-600">Opens Messenger with your message ready to send.</p>
                  <pre data-out hidden className="whitespace-pre-wrap rounded-xl bg-paper-2 p-4 font-sans text-[0.9375rem] text-ink-800" />
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="overflow-clip pt-16">
        <div className="edge">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-ink-900/10 pb-8 text-[0.9375rem] font-medium text-ink-700">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[["Work", "#work"], ["Pricing", "#pricing"], ["How it works", "#how"], ["Founder", "#founder"], ["FAQ", "#faq"], ["Contact", "#contact"]].map(([t, h]) => (
                <li key={h}><a className="hover:text-ink-950" href={h}>{t}</a></li>
              ))}
            </ul>
            <a href="#top" className="inline-flex items-center gap-2 whitespace-nowrap hover:text-ink-950">Back to top <ArrowIcon className="size-4 -rotate-90" /></a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img data-inview src="/logo-dark-xl.webp" alt={site.name} width={2094} height={400} className="logo-reveal mt-10 h-auto w-full" />
          <div className="flex flex-wrap gap-x-6 gap-y-2 pb-8 pt-6 text-[0.9375rem] text-ink-600">
            <span>Web design and development · {site.city}</span>
            <Link className="underline underline-offset-4 hover:text-ink-950" href="/privacy">Privacy</Link>
            <span className="font-mono">© 2026</span>
          </div>
        </div>
      </footer>

      {/* Floating Messenger button: appears after the hero */}
      <a href={site.messenger} target="_blank" rel="noopener" aria-label="Message us on Messenger" className="fab group fixed bottom-4 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
        <span className="fab-label glass hidden rounded-full px-4 py-2 text-[0.9375rem] font-semibold whitespace-nowrap sm:block">Chat with us</span>
        <span className="btn btn-sun !size-14 justify-center !p-0"><MessengerIcon className="size-6" /></span>
      </a>
    </>
  );
}
