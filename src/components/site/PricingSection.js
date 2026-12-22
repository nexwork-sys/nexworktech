"use client";

import React, { useState } from "react";
<<<<<<< HEAD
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
=======
import { Globe, Smartphone, MessageSquare, Home, Factory, Check, ArrowRight, MessagesSquare, PlayCircle, Hammer, Rocket } from "lucide-react";

const PLANS = [
  { title: "Landing Page", Icon: Globe, month: "300", year: "2,500", note: "1 page, WhatsApp and call buttons, hosting, SSL.", best: "Salons, shops, clinics, tutors", enquiry: "Website / Landing Page" },
  { title: "Dynamic Website", Icon: Globe, month: "2,000", year: "10,000", note: "5-10 pages, admin panel, enquiry form, backups.", best: "Coaching centres, schools, restaurants", enquiry: "Website / Landing Page", hot: true },
  { title: "Mobile App", Icon: Smartphone, month: "2,500", year: "20,000", note: "Play Store upload, server, updates, support.", best: "Shops, services, delivery, team tools", enquiry: "Mobile App" },
  { title: "Bot & Automation", Icon: MessageSquare, month: "3,000", year: "25,000", note: "Bot hosting, changes, monitoring, monthly report.", best: "Any business with many enquiries", enquiry: "WhatsApp Bot & Automation" },
];

const ONE_TIME = [
  { title: "IoT Smart Home", Icon: Home, price: "From Rs 5,000 / room", sub: "Full house from Rs 20,000. Devices and installation included.", enquiry: "IoT Smart Home" },
  { title: "Industrial Automation", Icon: Factory, price: "From Rs 25,000", sub: "Quoted after a free site visit. Yearly support is 10% of project cost.", enquiry: "Industrial Automation" },
];

const STEPS = [
  [MessagesSquare, "1. Talk", "We understand your need."],
  [PlayCircle, "2. Demo", "You see a free demo."],
  [Hammer, "3. Build", "Work starts after 50% advance."],
  [Rocket, "4. Launch", "Delivery and ongoing support."],
];

export function HowItWorks() {
  return (
    <section id="how" className="lt border-y border-[#D5DCE6]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">HOW IT WORKS</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">From first call to launch, in four steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {STEPS.map(([Icon, t, d]) => (
            <div key={t} className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-6 shadow-[0_8px_30px_rgba(11,31,58,0.06)]">
              <div className="w-11 h-11 rounded-xl bg-[#FF7A1A]/10 text-[#C2570C] flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></div>
              <p className="font-bold text-[#C2570C]">{t}</p>
              <p className="text-sm text-slate-400 mt-1">{d}</p>
            </div>
          ))}
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        </div>
      </div>
    </section>
  );
}

<<<<<<< HEAD
export default function PricingSection({ data, onQuote }) {
=======
export default function PricingSection({ onQuote }) {
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="lt">
      <div className="max-w-7xl mx-auto px-6 py-24">
<<<<<<< HEAD
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">{data.eyebrow}</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">{data.heading}</h2>
        <p className="text-sm text-slate-400 mt-3 max-w-xl">{data.text}</p>

        <div className="inline-flex mt-8 rounded-xl overflow-hidden border border-[#333333] bg-[var(--nx-card)]" role="tablist" aria-label="Billing period">
          {[["Monthly", false], ["Yearly (save more)", true]].map(([l, v]) => (
            <button key={l} role="tab" aria-selected={yearly === v} onClick={() => setYearly(v)}
              className={`px-5 py-2.5 text-sm font-semibold transition-colors ${yearly === v ? "bg-[var(--nx-accent)] text-slate-950" : "text-slate-300 hover:bg-[#000000]"}`}>
=======
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">PRICING</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Simple rates for small businesses</h2>
        <p className="text-sm text-slate-400 mt-3 max-w-xl">Pay monthly, or pay yearly and save. 50% advance for projects, balance on delivery.</p>

        <div className="inline-flex mt-8 rounded-xl overflow-hidden border border-[#D5DCE6] bg-[#ffffff]" role="tablist" aria-label="Billing period">
          {[["Monthly", false], ["Yearly (save more)", true]].map(([l, v]) => (
            <button key={l} role="tab" aria-selected={yearly === v} onClick={() => setYearly(v)}
              className={`px-5 py-2.5 text-sm font-semibold transition-colors ${yearly === v ? "bg-[#FF7A1A] text-slate-950" : "text-slate-300 hover:bg-[#F6F8FB]"}`}>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              {l}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
<<<<<<< HEAD
          {data.plans.map((p, n) => { const Icon = ICONS[n % 4]; return (
            <div key={n} className={`relative rounded-2xl bg-[var(--nx-card)] p-6 flex flex-col shadow-[0_8px_30px_rgba(11,31,58,0.07)] ${p.popular ? "border-2 border-[var(--nx-accent)]" : "border border-[#333333]"}`}>
              {p.popular && <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[var(--nx-accent)] text-[#000000] text-[11px] font-black tracking-wide">POPULAR</span>}
              <div className="w-11 h-11 rounded-xl bg-[var(--nx-accent)]/10 text-[var(--nx-accent)] flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></div>
=======
          {PLANS.map((p) => (
            <div key={p.title} className={`relative rounded-2xl bg-[#ffffff] p-6 flex flex-col shadow-[0_8px_30px_rgba(11,31,58,0.07)] ${p.hot ? "border-2 border-[#FF7A1A]" : "border border-[#D5DCE6]"}`}>
              {p.hot && <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#FF7A1A] text-[#0B1F3A] text-[11px] font-black tracking-wide">POPULAR</span>}
              <div className="w-11 h-11 rounded-xl bg-[#FF7A1A]/10 text-[#C2570C] flex items-center justify-center mb-4"><p.Icon className="w-5 h-5" /></div>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-3xl font-extrabold">Rs {yearly ? p.year : p.month}<small className="text-sm font-normal text-slate-400"> / {yearly ? "year" : "month"}</small></p>
              <p className="text-sm text-slate-400 mt-2 flex-1">{p.note}</p>
              <p className="text-xs text-slate-500 mt-3">Best for: {p.best}</p>
<<<<<<< HEAD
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
=======
              <button onClick={() => onQuote(p.enquiry)} className="mt-5 w-full py-2.5 rounded-xl bg-[#0B1F3A] text-[#ffffff] hover:bg-[#FF7A1A] hover:text-[#0B1F3A] text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2">
                Get a Quote <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {ONE_TIME.map((p) => (
            <div key={p.title} className="rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#0F3057] text-[#ffffff] p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#22D3EE]/15 text-[#22D3EE] flex items-center justify-center"><p.Icon className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-lg">{p.title}</h3>
                  <p className="text-[#FF9A4D] font-extrabold text-xl">{p.price}</p>
                  <p className="text-xs text-[#A9B6C9] mt-1 max-w-sm">{p.sub}</p>
                </div>
              </div>
              <button onClick={() => onQuote(p.enquiry)} className="shrink-0 px-5 py-2.5 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-[#0B1F3A] text-xs font-bold">Request a Quote</button>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-8 text-sm">
<<<<<<< HEAD
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6">
            <p className="font-bold flex items-center gap-2 mb-2"><Check className="w-4 h-4 text-emerald-400" /> Included</p>
            <p className="text-slate-400">{data.included}</p>
          </div>
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6">
            <p className="font-bold mb-2">Not included</p>
            <p className="text-slate-400">{data.notIncluded}</p>
=======
          <div className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-6">
            <p className="font-bold flex items-center gap-2 mb-2"><Check className="w-4 h-4 text-emerald-400" /> Included</p>
            <p className="text-slate-400">Hosting and server, SSL security, bug fixes and support, small changes, backups, bot monitoring.</p>
          </div>
          <div className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-6">
            <p className="font-bold mb-2">Not included</p>
            <p className="text-slate-400">Domain, Play Store account, WhatsApp API or SMS costs, new features or redesign (quoted separately).</p>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </div>
        </div>
      </div>
    </section>
  );
}
