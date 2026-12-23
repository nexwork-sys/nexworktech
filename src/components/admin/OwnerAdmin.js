"use client";
import React from "react";
import { SOCIALS } from "@/components/site/icons";

const box = "w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white";
const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const founderKey = (k) => `founder${cap(k)}`;

const FIELDS = {
  about: [["name", "Founder ka naam"], ["role", "Role / title"], ["experience", "Experience (jaise: B.Tech • AIoT)"], ["location", "Location"], ["bio", "Founder ke baare me"]],
  company: [["email", "Company email"], ["phone", "Company phone"]],
};

// mode "about" = founder profile aur founder ke links, "company" = footer ke contact aur company ke links
export default function OwnerAdmin({ mode, owner, onChange, onSave, onUpload, dirty, uploading, message }) {
  const about = mode === "about";
  const input = (key, label, placeholder) => (
    <label key={key} className="block text-[11px] text-slate-400">
      {label}
      {key === "bio"
        ? <textarea rows={3} className={`${box} mt-1`} value={owner[key] || ""} onChange={(e) => onChange({ ...owner, [key]: e.target.value })} />
        : <input className={`${box} mt-1`} placeholder={placeholder} value={owner[key] || ""} onChange={(e) => onChange({ ...owner, [key]: e.target.value })} />}
    </label>
  );
  return (
    <div className="p-5 rounded-2xl border border-white/10 space-y-4">
      <h4 className="text-sm font-bold text-cyan-400">{about ? "Founder profile (About page)" : "Company contact (footer)"}</h4>
      {!about && <p className="text-[11px] text-slate-400">Ye email aur phone footer, Contact aur About page teeno me dikhte hain.</p>}
      <div className="grid sm:grid-cols-2 gap-4">{FIELDS[mode].map(([k, l]) => input(k, l))}</div>

      {about && (
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-[11px] text-slate-400">Founder photo upload
            <input type="file" accept="image/*" onChange={onUpload} className="block mt-2 text-xs" />
          </label>
          {input("photo", "Ya photo ka URL")}
        </div>
      )}

      <h5 className="text-xs font-bold text-slate-300 pt-3 border-t border-white/10">
        {about ? "Founder ke personal links (sirf About page)" : "Company ke links (sirf footer ke icons)"}. Khali chhodoge to icon nahi dikhega.
      </h5>
      <div className="grid sm:grid-cols-2 gap-4">
        {SOCIALS.map((s) => input(about ? founderKey(s.key) : s.key, `${about ? "Founder" : "Company"} ${s.label}`, s.key === "whatsapp" ? "91XXXXXXXXXX" : "https://..."))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onSave} disabled={!dirty} className="px-6 py-2.5 rounded-xl bg-[var(--nx-accent)] text-black font-bold text-xs disabled:opacity-40">Save Changes</button>
        {uploading && <span className="text-[11px]">Photo upload ho rahi hai...</span>}
        <span className="text-[11px] text-amber-300">{message || (dirty ? "Unsaved changes: Save Changes dabayein." : "")}</span>
      </div>
    </div>
  );
}
