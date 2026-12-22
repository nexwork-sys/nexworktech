"use client";
import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DEFS, TILES, PANELS } from "./art";
import { safeLink } from "@/lib/content";

const Art = ({ svg, ...rest }) => <div {...rest} dangerouslySetInnerHTML={{ __html: svg }} />;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tileSvg = (i, title) => TILES[i].replace(/(<text[^>]*>)[^<]*(<\/text>)/, (_, a, b) => a + esc(title) + b);
const H2 = "text-3xl sm:text-5xl font-medium leading-tight";
const CARD = "rounded-[10px] border border-white/20 p-7";
const CTA = "inline-block px-7 py-3.5 rounded-full font-semibold";
const GRAD = `${CTA} bg-gradient-to-r from-[#7e22ce] to-[var(--nx-accent)]`;

// Mobile (899px tak) par hero wali wall heading ke neeche aati hai
const MQ = "(max-width: 899px)";
const useMobile = () => useSyncExternalStore(
  (cb) => { const m = matchMedia(MQ); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
  () => matchMedia(MQ).matches,
  () => false
);

function Split({ heading, children }) {
  return (
    <section className="nx-split">
      <h2 className={H2}>{heading}</h2>
      <div>{children}</div>
    </section>
  );
}

function Hero({ data, fallbackPhotos, children }) {
  const photos = data.photos.filter(Boolean).length ? data.photos.filter(Boolean) : fallbackPhotos;
  const count = photos.length || 5;
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => v + 1), 5000);
    return () => clearInterval(t);
  }, []);
  const on = (n) => (n === i % count ? "on" : "");
  return (
    <section className="nx-hero">
      <div className="nx-bg" aria-hidden="true">
        {photos.length
          ? photos.map((src, n) => <img key={n} src={src} alt="" className={on(n)} />)
          : [1, 2, 3, 4, 5].map((b, n) => <i key={b} className={on(n)} style={{ backgroundImage: `var(--b${b})` }} />)}
      </div>
      <div className="nx-copy">
        <h1>{data.title}</h1>
        {children}
        <p className="text-slate-200 max-w-[58ch] leading-relaxed">{data.text}</p>
        <p className="text-sm text-slate-400"><b className="block text-[#f33] tracking-[3px]">{data.stars}</b>{data.ratingText}</p>
      </div>
    </section>
  );
}

// Admin ka video: file na ho to section chhup jata hai
function Clip({ src }) {
  const ref = useRef(null);
  const [bad, setBad] = useState("");
  useEffect(() => { if (ref.current?.error) Promise.resolve().then(() => setBad(src)); }, [src]);
  if (!src || bad === src) return null;
  return (
    <section>
      <video key={src} ref={ref} src={src} onError={() => setBad(src)} autoPlay muted loop playsInline controls className="block w-full aspect-video md:aspect-auto md:h-[calc(100vh-64px)] object-cover bg-black" />
    </section>
  );
}

// Desktop: chhoti wall right side mein, text upar nikal jaane ke baad badi hoti hai (text kabhi nahi dhakta)
// Mobile: wahi effect - heading ke neeche chhoti wall, scroll par badi
// Hero ke baad na ho to: mobile par cards side se andar aate hain
function Wall({ items, grow }) {
  const ref = useRef(null);
  useEffect(() => {
    const w = ref.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const move = () => {
      w.style.transform = "";
      if (reduce.matches) return;
      if (!grow) return;
      if (innerWidth >= 900) {
        const d = w.offsetTop - 100;
        const copy = w.parentElement.querySelector(".nx-copy");
        const a = Math.max(0, copy.getBoundingClientRect().bottom + scrollY - 100);
        const s = 0.4 + 0.6 * clamp((scrollY - a) / Math.max(1, d - a));
        w.style.transform = `translateY(${Math.min(0, scrollY - d)}px) scale(${s})`;
      } else {
        const top = w.getBoundingClientRect().top + scrollY - 72;
        w.style.transform = `scale(${0.7 + 0.3 * clamp(scrollY / Math.max(1, top))})`;
      }
    };
    // Wall screen par aate hi cards left/right se andar aate hain
    let timer;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = setTimeout(() => w.classList.remove("nx-wait"), 250);
      else w.classList.add("nx-wait");
    });
    if (!reduce.matches && !grow) {
      w.classList.add("nx-wait");
      io.observe(w);
    }
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    document.fonts.ready.then(move);
    move();
    return () => { removeEventListener("scroll", move); removeEventListener("resize", move); io.disconnect(); clearTimeout(timer); w.classList.remove("nx-wait"); };
  }, [grow]);
  return (
    <div ref={ref} className="nx-wall" aria-label="Our services">
      {items.map((t, n) => t.show && <Art key={n} className="nx-tile" style={{ "--c": t.color }} svg={tileSvg(n, t.title)} />)}
    </div>
  );
}

function Reel({ data, tiles }) {
  const shown = tiles.map((t, n) => ({ ...t, n })).filter((t) => t.show);
  const total = shown.length + 3;
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const stage = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) Promise.resolve().then(() => setPlaying(false));
  }, []);
  useEffect(() => {
    stage.current.querySelectorAll("svg").forEach((v) => (playing ? v.unpauseAnimations() : v.pauseAnimations()));
    if (!playing) return;
    const t = setInterval(() => setSlide((v) => (v + 1) % total), 3500);
    return () => clearInterval(t);
  }, [playing, total]);
  const cls = (n) => `nx-slide ${slide % total === n ? "on" : ""}`;
  return (
    <section className="nx-reel" aria-label="Showreel">
      <div ref={stage} className={`nx-stage ${playing ? "" : "stop"}`}>
        <div className={cls(0)}><b>{data.firstSlide}</b></div>
        {shown.map((t, k) => (
          <div key={t.n} className={cls(k + 1)} style={{ background: t.color }}><Art svg={tileSvg(t.n, t.title)} /></div>
        ))}
        <div className={`${cls(total - 2)} nx-mq`}>
          {[1, 2, 3, 4, 5].map((k) => <p key={k}>{`${data.movingText} `.repeat(6)}</p>)}
        </div>
        <div className={cls(total - 1)}><b>{data.lastSlide}</b></div>
        <i className="nx-progress" style={{ width: `${(((slide % total) + 1) / total) * 100}%` }} />
      </div>
      <button onClick={() => setPlaying((v) => !v)} className="mt-5 px-7 py-2.5 rounded-full bg-[var(--nx-accent)] text-black font-semibold text-sm">
        {playing ? "Pause" : "Play"}
      </button>
    </section>
  );
}

export default function Showcase({ home, approved, fallbackPhotos }) {
  const shown = home.sections.filter((s) => s.show);
  const mobile = useMobile();
  const view = {
    hero: (i) => (
      <Hero data={home.hero} fallbackPhotos={fallbackPhotos}>
        {mobile && shown[i + 1]?.id === "wall" && <Wall items={home.wall} grow />}
      </Hero>
    ),
    wall: (i) => {
      const afterHero = shown[i - 1]?.id === "hero";
      return mobile && afterHero ? null : <Wall items={home.wall} grow={afterHero} />;
    },
    video: () => <Clip src={home.video.video} />,
    reel: () => <Reel data={home.reel} tiles={home.wall} />,
    panels: () => (
      <section>
        {home.panels.map((p, n) => p.show && (
          <article key={n} className="nx-panel" style={{ "--c": p.color }}>
            <div><h2>{p.title}</h2><p>{p.text}</p></div>
            <Art svg={PANELS[n]} />
          </article>
        ))}
      </section>
    ),
    care: () => (
      <Split heading={home.care.heading}>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {home.care.cards.map((c, n) => <div key={n} className={CARD}><h3 className="mb-2.5 font-semibold text-[var(--nx-accent)]">{c.title}</h3><p className="text-slate-400">{c.text}</p></div>)}
        </div>
      </Split>
    ),
    steps: () => (
      <Split heading={home.steps.heading}>
        <ol className="list-decimal pl-5">
          {home.steps.items.map((s, n) => <li key={n} className="py-4 border-b border-white/15 text-slate-300"><b className="block text-xl text-white">{s.title}</b>{s.text}</li>)}
        </ol>
      </Split>
    ),
    // Admin ne "Select to Show" kiye reviews hon to wahi, warna sample
    reviews: () => (
      <Split heading={home.reviews.heading}>
        <div className="grid sm:grid-cols-2 gap-4">
          {(approved.length
            ? approved.map((r) => ({ stars: "★".repeat(r.rating) + "☆".repeat(5 - r.rating), text: `“${r.comment}” — ${r.name}` }))
            : home.reviews.samples
          ).map((r, n) => <div key={n} className={CARD}><h3 className="mb-2.5 text-[var(--nx-accent)]">{r.stars}</h3><p className="text-slate-400">{r.text}</p></div>)}
        </div>
      </Split>
    ),
    faq: () => (
      <Split heading={home.faq.heading}>
        {home.faq.items.map((f, n) => (
          <details key={n} className="border-b border-white/20 py-5">
            <summary className="text-xl cursor-pointer">{f.question}</summary>
            <p className="mt-3 text-slate-400">{f.answer}</p>
          </details>
        ))}
      </Split>
    ),
    cta: () => (
      <Split heading={home.cta.heading}>
        <p className="text-slate-300 mb-5">{home.cta.text}</p>
        {home.cta.buttonLabel && <a href={safeLink(home.cta.buttonLink)} className={GRAD}>{home.cta.buttonLabel}</a>}
      </Split>
    ),
  };
  return (
    <div className="pt-16">
      <Art svg={DEFS} />
      {shown.map((s, i) => <React.Fragment key={s.id}>{view[s.id](i)}</React.Fragment>)}
    </div>
  );
}
