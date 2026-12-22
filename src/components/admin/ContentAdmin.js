"use client";
import React, { useState } from "react";
import { ArrowUp, ArrowDown, Trash2, Plus } from "lucide-react";
import { blank, DEFAULT_CONTENT } from "@/lib/content";

const GROUPS = [["home", "Home Page"], ["theme", "Colors"], ["brand", "Logo"], ["menu", "Menu"], ["pages", "Other Pages"], ["pricing", "Pricing"], ["footer", "Footer"]];
const SECTION_NAMES = { hero: "Top banner", wall: "3D service cards", video: "My video (cards ke neeche)", reel: "Showreel", panels: "Big colour panels", care: "We build it (cards)", steps: "Four steps", reviews: "Client reviews", faq: "FAQ", cta: "Last call-to-action" };
const FIXED = ["wall", "panels", "sections"]; // inki ginti design se judi hai
const box = "w-full px-3 py-2 rounded-xl bg-[#0a0a0a] border border-[#333333] text-sm text-white";
const small = "p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30";
const label = (k) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

async function upload(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  const d = await res.json().catch(() => ({}));
  if (!d.url) alert(d.error || "Upload failed");
  return d.url;
}

function ImageField({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input className={`${box} flex-1 min-w-40`} placeholder="Image URL" value={value} onChange={(e) => onChange(e.target.value)} />
      <input type="file" accept="image/*" className="text-xs text-slate-400" onChange={async (e) => { const f = e.target.files[0]; if (f) { const url = await upload(f); if (url) onChange(url); } }} />
    </div>
  );
}

function LogoField({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const pick = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) return alert("Logo 4MB se chhota hona chahiye.");
    setBusy(true);
    const url = await upload(f);
    if (url) onChange(url);
    setBusy(false);
  };
  return (
    <div className="space-y-2">
      {value && <div className="inline-block p-3 rounded-xl bg-black"><img src={value} alt="Current logo" className="h-12 w-auto" /></div>}
      <div className="flex flex-wrap items-center gap-2">
        <label className="px-4 py-2.5 rounded-xl bg-[var(--nx-accent)] text-black text-xs font-bold cursor-pointer">
          {busy ? "Uploading..." : "Upload logo (JPG / PNG)"}
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy} onChange={pick} />
        </label>
        {value && <button type="button" onClick={() => onChange("")} className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold">Remove logo</button>}
      </div>
      <p className="text-[11px] text-slate-500">Upload ke baad neeche "Save Website" dabayein.</p>
    </div>
  );
}

// Video sirf upload hota hai: browser se seedha Cloudinary (server ki size limit nahi lagti)
function VideoField({ value, onChange }) {
  const [pct, setPct] = useState(null);
  const [err, setErr] = useState("");
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErr("");
    if (!["video/mp4", "video/webm"].includes(file.type)) return setErr("Sirf MP4 ya WebM video chunein.");
    if (file.size > 100 * 1024 * 1024) return setErr("Video 100MB se chhota hona chahiye.");
    setPct(0);
    try {
      onChange(await uploadVideo(file, setPct));
    } catch (e2) {
      setErr(e2.message);
    }
    setPct(null);
  };
  return (
    <div className="space-y-2">
      {value && <video key={value} src={value} controls muted playsInline preload="metadata" className="w-full max-w-md aspect-video rounded-xl bg-black" />}
      <div className="flex flex-wrap items-center gap-2">
        <label className="px-4 py-2.5 rounded-xl bg-[var(--nx-accent)] text-black text-xs font-bold cursor-pointer">
          {pct !== null ? `Uploading ${pct}%` : value ? "Change video" : "Upload video"}
          <input type="file" accept="video/mp4,video/webm" className="sr-only" disabled={pct !== null} onChange={pick} />
        </label>
        {value && pct === null && <button type="button" onClick={() => onChange("")} className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold">Remove video</button>}
      </div>
      <p className="text-[11px] text-slate-500">Upload ke baad neeche "Save Website" dabayein.</p>
      {err && <p className="text-xs text-rose-400">{err}</p>}
    </div>
  );
}

async function uploadVideo(file, onProgress) {
  const res = await fetch("/api/upload/sign", { method: "POST" });
  const s = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(s.error || "Upload failed");
  const form = new FormData();
  for (const [k, v] of Object.entries({ file, api_key: s.apiKey, timestamp: s.timestamp, folder: s.folder, signature: s.signature })) form.append(k, v);
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("POST", `https://api.cloudinary.com/v1_1/${s.cloudName}/video/upload`);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => {
      let d = {};
      try { d = JSON.parse(x.responseText); } catch {}
      if (d.secure_url) resolve(d.secure_url);
      else reject(new Error(d.error?.message || "Upload failed"));
    };
    x.onerror = () => reject(new Error("Network error, dobara try karein."));
    x.send(form);
  });
}

function Field({ name, value, onChange, template }) {
  if (typeof value === "boolean")
    return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label(name)}</label>;

  if (typeof value === "string") {
    const long = value.length > 60 || value.includes("\n") || /text|title$|about|answer|note|address/i.test(name);
    return (
      <div>
        <label className="block text-[11px] text-slate-400 mb-1">{label(name)}</label>
        {/color$/i.test(name) ? <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-16 h-9 bg-transparent" />
          : name === "logoImage" ? <LogoField value={value} onChange={onChange} />
          : /image$/i.test(name) ? <ImageField value={value} onChange={onChange} />
          : /video$/i.test(name) ? <VideoField value={value} onChange={onChange} />
          : long ? <textarea rows={2} className={box} value={value} onChange={(e) => onChange(e.target.value)} />
          : <input className={box} value={value} onChange={(e) => onChange(e.target.value)} />}
      </div>
    );
  }

  if (Array.isArray(value)) {
    const fixed = FIXED.includes(name);
    const item = name === "photos" || name === "tags" ? "" : template?.[0] && blank(template[0]);
    const set = (i, v) => onChange(value.map((x, n) => (n === i ? v : x)));
    const move = (i, d) => { const a = [...value]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
    return (
      <div className="space-y-2">
        <p className="text-xs font-bold text-cyan-400">{label(name)}</p>
        {value.map((v, i) => (
          <div key={i} className="rounded-xl border border-white/10 p-3 space-y-2">
            <div className="flex items-center justify-end gap-1">
              <span className="mr-auto text-[11px] text-slate-500">{name === "sections" ? SECTION_NAMES[v.id] : `#${i + 1}`}</span>
              {name !== "wall" && name !== "panels" && <>
                <button type="button" aria-label="Move up" className={small} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="w-3.5 h-3.5" /></button>
                <button type="button" aria-label="Move down" className={small} disabled={i === value.length - 1} onClick={() => move(i, 1)}><ArrowDown className="w-3.5 h-3.5" /></button>
              </>}
              {!fixed && <button type="button" aria-label="Delete" className={small} onClick={() => onChange(value.filter((_, n) => n !== i))}><Trash2 className="w-3.5 h-3.5 text-rose-400" /></button>}
            </div>
            {name === "photos" ? <ImageField value={v} onChange={(x) => set(i, x)} />
              : name === "sections" ? <Field name="show" value={v.show} onChange={(x) => set(i, { ...v, show: x })} />
              : typeof v === "string" ? <input className={box} value={v} onChange={(e) => set(i, e.target.value)} />
              : <Field name="" value={v} template={template?.[0]} onChange={(x) => set(i, x)} />}
          </div>
        ))}
        {!fixed && <button type="button" className="px-3 py-2 rounded-xl bg-white/10 text-xs font-bold inline-flex items-center gap-1" onClick={() => onChange([...value, item])}><Plus className="w-3.5 h-3.5" /> Add {label(name)}</button>}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {name && <p className="text-xs font-bold text-slate-200 border-b border-white/10 pb-1">{label(name)}</p>}
      {Object.entries(value).filter(([k]) => !/^button\d/.test(k)).map(([k, v]) => (
        <Field key={k} name={k} value={v} template={template?.[k]} onChange={(x) => onChange({ ...value, [k]: x })} />
      ))}
    </div>
  );
}

export default function ContentAdmin({ content, setContent, onSave, onReset, message }) {
  const [group, setGroup] = useState("home");
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {GROUPS.map(([k, l]) => (
          <button key={k} type="button" onClick={() => setGroup(k)} className={`px-3 py-2 rounded-xl text-xs font-bold ${group === k ? "bg-[var(--nx-accent)] text-black" : "bg-white/10"}`}>{l}</button>
        ))}
      </div>
      <Field name="" value={content[group]} template={DEFAULT_CONTENT[group]} onChange={(v) => setContent({ ...content, [group]: v })} />
      <div className="sticky bottom-0 z-10 bg-[#111111] border-t border-white/10 py-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={onSave} className="px-6 py-2.5 rounded-xl bg-[var(--nx-accent)] text-black font-bold text-xs">Save Website</button>
        <button type="button" onClick={onReset} className="px-4 py-2.5 rounded-xl bg-white/10 text-xs">Reset everything to default</button>
        <span className="text-xs text-amber-300">{message}</span>
      </div>
    </div>
  );
}
