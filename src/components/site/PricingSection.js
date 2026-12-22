"use client";

import React, { useState } from "react";
import { Globe, Smartphone, MessageSquare, Home, Check, ArrowRight, MessagesSquare, PlayCircle, Hammer, Rocket } from "lucide-react";

const ICONS = [Globe, Globe, Smartphone, MessageSquare];
const STEP_ICONS = [MessagesSquare, PlayCircle, Hammer, Rocket];
const ENQUIRY = { "Landing Page": "Website / Landing Page", "Dynamic Website": "Website / Landing Page", "Bot & Automation": "WhatsApp Bot & Automation" };

export function HowItWorks({ data }) {
  return (
    <section id="how" className="lt border-y border-[#333333]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">{data.stepsEyebrow}</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{data.stepsHeading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {data.steps.map(({ title: t, text: d }, n) => { const Icon = STEP_ICONS[n % 4]; return (
            <div key={n} className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6 shadow-[0_8px_30px_rgba(11,31,58,0.06)]">
              <div className="w-11 h-11 rounded-xl bg-[var(--nx-accent)]/10 text-[var(--nx-accent)] flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></div>
              <p className="font-bold text-[var(--nx-accent)]">{t}</p>
              <p className="text-sm text-slate-400 mt-1">{d}</p>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}

export default function PricingSection({ data, onQuote }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="lt">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">{data.eyebrow}</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">{data.heading}</h2>
        <p className="text-sm text-slate-400 mt-3 max-w-xl">{data.text}</p>

        <div className="inline-flex mt-8 rounded-xl overflow-hidden border border-[#333333] bg-[var(--nx-card)]" role="tablist" aria-label="Billing period">
          {[["Monthly", false], ["Yearly (save more)", true]].map(([l, v]) => (
            <button key={l} role="tab" aria-selected={yearly === v} onClick={() => setYearly(v)}
              className={`px-5 py-2.5 text-sm font-semibold transition-colors ${yearly === v ? "bg-[var(--nx-accent)] text-slate-950" : "text-slate-300 hover:bg-[#000000]"}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {data.plans.map((p, n) => { const Icon = ICONS[n % 4]; return (
            <div key={n} className={`relative rounded-2xl bg-[var(--nx-card)] p-6 flex flex-col shadow-[0_8px_30px_rgba(11,31,58,0.07)] ${p.popular ? "border-2 border-[var(--nx-accent)]" : "border border-[#333333]"}`}>
              {p.popular && <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[var(--nx-accent)] text-[#000000] text-[11px] font-black tracking-wide">POPULAR</span>}
              <div className="w-11 h-11 rounded-xl bg-[var(--nx-accent)]/10 text-[var(--nx-accent)] flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></div>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-3xl font-extrabold">Rs {yearly ? p.year : p.month}<small className="text-sm font-normal text-slate-400"> / {yearly ? "year" : "month"}</small></p>
              <p className="text-sm text-slate-400 mt-2 flex-1">{p.note}</p>
              <p className="text-xs text-slate-500 mt-3">Best for: {p.best}</p>
              <button onClick={() => onQuote(ENQUIRY[p.title] || p.title)} className="mt-5 w-full py-2.5 rounded-xl bg-[#111111] text-[#ffffff] hover:bg-[var(--nx-accent)] hover:text-[#000000] text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2">
                Get a Quote <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ); })}
        </div>

        <div className="grid grid-cols-1 gap-5 mt-5">
          {data.oneTime.map((p) => (
            <div key={p.title} className="rounded-2xl bg-gradient-to-br from-[#111111] to-[#1f1f1f] text-[#ffffff] p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#22D3EE]/15 text-[#22D3EE] flex items-center justify-center"><Home className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-lg">{p.title}</h3>
                  <p className="text-[#FF9A4D] font-extrabold text-xl">{p.price}</p>
                  <p className="text-xs text-[#bdbdbd] mt-1 max-w-sm">{p.note}</p>
                </div>
              </div>
              <button onClick={() => onQuote(p.title)} className="shrink-0 px-5 py-2.5 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-[#000000] text-xs font-bold">Request a Quote</button>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-8 text-sm">
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6">
            <p className="font-bold flex items-center gap-2 mb-2"><Check className="w-4 h-4 text-emerald-400" /> Included</p>
            <p className="text-slate-400">{data.included}</p>
          </div>
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6">
            <p className="font-bold mb-2">Not included</p>
            <p className="text-slate-400">{data.notIncluded}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
