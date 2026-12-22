"use client";
import React, { useEffect, useRef } from "react";

// Chhota robot: desktop par cursor ke saath, mobile par scroll / touch ke saath
export default function RoboBuddy() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth - 80, y = innerHeight - 120, tx = x, ty = y, raf = 0, hide = 0;
    const clamp = (v, max) => Math.max(4, Math.min(max, v));
    const tick = () => {
      const dx = tx - x;
      x += dx * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${clamp(dx * 0.08 + 20, 40) - 20}deg)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const go = (nx, ny) => {
      tx = clamp(nx, innerWidth - 60);
      ty = clamp(ny, innerHeight - 72);
      el.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const fadeLater = () => {
      clearTimeout(hide);
      hide = setTimeout(() => (el.style.opacity = "0"), 1800);
    };
    const mouse = (e) => e.pointerType === "mouse" && go(e.clientX + 18, e.clientY + 18);
    const touch = (e) => {
      const t = e.touches[0];
      go(t.clientX + 30, t.clientY - 90);
      fadeLater();
    };
    const scroll = () => {
      if (!matchMedia("(pointer: coarse)").matches) return;
      go(innerWidth - 78 - Math.abs(Math.sin(scrollY / 260)) * 70, innerHeight * (0.55 + 0.2 * Math.sin(scrollY / 420)));
      fadeLater();
    };
    addEventListener("pointermove", mouse, { passive: true });
    addEventListener("touchstart", touch, { passive: true });
    addEventListener("touchmove", touch, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("pointermove", mouse);
      removeEventListener("touchstart", touch);
      removeEventListener("touchmove", touch);
      removeEventListener("scroll", scroll);
      cancelAnimationFrame(raf);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="fixed left-0 top-0 z-[45] pointer-events-none opacity-0 transition-opacity duration-300">
      <svg width="54" height="66" viewBox="0 0 54 66" className="nx-float drop-shadow-lg">
        <path d="M27 12V5" stroke="#cbd5e1" strokeWidth="2.5" />
        <circle cx="27" cy="5" r="4" fill="var(--nx-accent)" />
        <rect x="5" y="12" width="44" height="30" rx="14" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
        <rect x="11" y="18" width="32" height="18" rx="9" fill="#0f172a" />
        <circle cx="20" cy="26" r="3.5" fill="#22d3ee" />
        <circle cx="34" cy="26" r="3.5" fill="#22d3ee" />
        <path d="M22 31q5 3 10 0" stroke="#22d3ee" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <rect x="15" y="44" width="24" height="18" rx="9" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="27" cy="52" r="4" fill="var(--nx-accent)" />
        <circle cx="8" cy="50" r="4" fill="#cbd5e1" />
        <circle cx="46" cy="50" r="4" fill="#cbd5e1" />
      </svg>
    </div>
  );
}
