"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Mail,
  Phone,
  User,
  Lock,
  LogOut,
  Trash2,
  CheckCircle,
  X,
  Edit2,
  ChevronRight,
  Globe,
  Send,
  MessageSquare,
  ExternalLink,
  Home,
  Lightbulb,
  Fan,
  ShieldCheck,
  Wifi,
  Star,
  Quote,
  Award,
  Terminal,
  KeyRound,
  Users,
  Briefcase,
<<<<<<< HEAD
=======
  Factory,
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
  Menu,
} from "lucide-react";
import { DEFAULT_GALLERY, DEFAULT_OWNER, DEFAULT_REVIEWS, DEFAULT_SERVICES, DEFAULT_PROJECTS } from "@/lib/defaults";
import { SocialLinks } from "@/components/site/icons";
import RemoteWorkModal from "@/components/site/RemoteWork";
import PricingSection, { HowItWorks } from "@/components/site/PricingSection";
import ServicesAdmin from "@/components/admin/ServicesAdmin";
import ProjectsAdmin from "@/components/admin/ProjectsAdmin";
import RemoteAdmin from "@/components/admin/RemoteAdmin";
<<<<<<< HEAD
import Showcase from "@/components/site/Showcase";
import ContentAdmin from "@/components/admin/ContentAdmin";
import { DEFAULT_CONTENT, cleanContent } from "@/lib/content";
import { usePathname } from "next/navigation";

// --- HERO BACKGROUND SLIDES (IoT / Automation / AI) ---
// Files public/hero/ me hain. Real photo lagani ho to usi naam se replace kar do.
const NAV = ["home", "services", "livebot", "projects", "pricing", "about", "contact"];
=======

// --- HERO BACKGROUND SLIDES (IoT / Automation / AI) ---
// Files public/hero/ me hain. Real photo lagani ho to usi naam se replace kar do.
const HERO_BG_SLIDES = [
  { id: "iot-bg", label: "AIoT Development", image: "/hero/iot-network.svg" },
  { id: "auto-bg", label: "Automation Flows", image: "/hero/automation-flow.svg" },
  { id: "ai-bg", label: "AI Automation", image: "/hero/ai-neural.svg" },
  { id: "home-bg", label: "Smart Home", image: "/hero/smart-home.svg" },
  { id: "plc-bg", label: "PLC & SCADA", image: "/builds/ind-plc-scada.svg" },
];

const NAV = [["home", "Home"], ["services", "Services"], ["livebot", "Live Bot"], ["projects", "Projects"], ["pricing", "Pricing"], ["about", "About"], ["contact", "Contact"]];
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

// Service kind -> icon + rang (admin kind chunta hai: "ai" ya "aiot")
const KIND_STYLE = {
  ai: { Icon: Bot, text: "text-cyan-400", gradient: "from-cyan-500/20 via-blue-500/5 to-transparent" },
  aiot: { Icon: Cpu, text: "text-emerald-400", gradient: "from-emerald-500/20 via-teal-500/5 to-transparent" },
<<<<<<< HEAD
  web: { Icon: Globe, text: "text-amber-400", gradient: "from-amber-500/20 via-orange-500/5 to-transparent" },
=======
  industrial: { Icon: Factory, text: "text-amber-400", gradient: "from-amber-500/20 via-orange-500/5 to-transparent" },
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
};


// --- CUSTOM PCB-TEXTURED LETTER 'X' COMPONENT ---
function PcbTexturedX({ uid = "hero", compact = false }) {
  const xShapePath =
    "M4 4 H26 L42 27 L58 4 H80 L54 38 L81 72 H59 L42 48 L25 72 H3 L30 38 L4 4 Z";

  return (
    <span
      className={`relative inline-flex items-center justify-center select-none ${
        compact ? "mx-[1px]" : "mx-[0.02em]"
      }`}
    >
      {!compact && (
        <span className="absolute inset-0 bg-emerald-400/25 blur-xl rounded-full pointer-events-none" />
      )}

      <svg
        viewBox="0 0 84 76"
        className={
          compact
            ? "w-[0.88em] h-[0.78em] overflow-visible drop-shadow-[0_2px_6px_rgba(16,185,129,0.5)]"
            : "w-[0.82em] h-[0.74em] overflow-visible drop-shadow-[0_6px_16px_rgba(16,185,129,0.45)]"
        }
        fill="none"
        aria-label="X"
      >
        <defs>
          <clipPath id={`nexwork-pcb-x-clip-${uid}`}>
            <path d={xShapePath} />
          </clipPath>
          <linearGradient
            id={`pcb-solder-mask-${uid}`}
            x1="0"
            y1="0"
            x2="84"
            y2="76"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="50%" stopColor="#047857" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#nexwork-pcb-x-clip-${uid})`}>
          <rect
            x="0"
            y="0"
            width="84"
            height="76"
            fill={`url(#pcb-solder-mask-${uid})`}
          />

          <path
            d="M0 12H84M0 24H84M0 36H84M0 48H84M0 60H84M14 0V76M28 0V76M42 0V76M56 0V76M70 0V76"
            stroke="#10b981"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />

          <path
            d="M11 6 L34 36 L10 69"
            stroke="#34d399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 6 L38 32 H46 L66 6"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M73 7 L49 38 L74 70"
            stroke="#34d399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 70 L38 44 H46 L67 70"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <motion.path
            d="M14 6 L42 38 L70 70"
            stroke="#67e8f9"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="14 90"
            animate={{ strokeDashoffset: [104, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />

          {[
            [14, 11],
            [69, 11],
            [23, 21],
            [61, 21],
            [22, 55],
            [62, 55],
            [13, 66],
            [70, 66],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="2.8" fill="#fbbf24" />
              <circle cx={cx} cy={cy} r="1.1" fill="#022c22" />
            </g>
          ))}

          <rect
            x="35"
            y="31"
            width="14"
            height="14"
            rx="2"
            fill="#090d16"
            stroke="#fbbf24"
            strokeWidth="1.3"
          />
          <circle cx="38.5" cy="34.5" r="1.1" fill="#34d399" />
          <path
            d="M38 28.5V31M42 28.5V31M46 28.5V31M38 45V47.5M42 45V47.5M46 45V47.5"
            stroke="#fbbf24"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>

        <path
          d={xShapePath}
          stroke="#34d399"
          strokeWidth={compact ? "2.4" : "1.8"}
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

// --- CUTE WAVING AI BOT COMPONENT ---
function CuteWavingBot({ compact = false }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: compact ? 6 : 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{
        delay: compact ? 0.3 : 0.95,
        type: "spring",
        stiffness: 260,
        damping: 16,
      }}
      className={`relative inline-flex items-center align-middle select-none ${
        compact ? "ml-1.5" : "ml-1 sm:ml-4"
      }`}
    >
      {!compact && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { delay: 1.25, duration: 0.3 },
            scale: { delay: 1.25, type: "spring" },
            y: { delay: 1.3, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
          }}
<<<<<<< HEAD
          className="absolute -top-7 right-0 sm:-top-8 sm:-right-2 px-2 py-0.5 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-black text-[10px] sm:text-xs tracking-wide shadow-lg shadow-orange-500/40"
=======
          className="absolute -top-7 right-0 sm:-top-8 sm:-right-2 px-2 py-0.5 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-black text-[10px] sm:text-xs tracking-wide shadow-lg shadow-orange-500/40"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        >
          Hi!
        </motion.div>
      )}

      <motion.svg
        viewBox="0 0 80 80"
        className={
          compact
            ? "w-6 h-6 drop-shadow-[0_3px_8px_rgba(34,211,238,0.4)]"
            : "w-[1em] h-[1em] sm:w-16 sm:h-16 md:w-20 md:h-20 drop-shadow-[0_10px_20px_rgba(34,211,238,0.35)]"
        }
        fill="none"
        animate={{ y: [0, compact ? -1.5 : -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <line
          x1="40"
          y1="8"
          x2="40"
          y2="18"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <motion.circle
          cx="40"
          cy="7"
          r="4"
          fill="#22d3ee"
          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        <rect
          x="18"
          y="18"
          width="44"
          height="32"
          rx="12"
          fill="#f8fafc"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />
        <rect x="12" y="28" width="5" height="12" rx="2.5" fill="#0284c7" />
        <rect x="63" y="28" width="5" height="12" rx="2.5" fill="#0284c7" />

        <rect x="23" y="23" width="34" height="22" rx="8" fill="#090d16" />

        <motion.ellipse
          cx="33"
          cy="33"
          rx="3.2"
          ry="3.8"
          fill="#22d3ee"
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.48, 0.5, 0.52, 1] }}
        />
        <motion.ellipse
          cx="47"
          cy="33"
          rx="3.2"
          ry="3.8"
          fill="#22d3ee"
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.48, 0.5, 0.52, 1] }}
        />
        <path
          d="M36 39C37.5 41 42.5 41 44 39"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <rect
          x="25"
          y="52"
          width="30"
          height="18"
          rx="8"
          fill="#e2e8f0"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        <circle cx="40" cy="61" r="3.5" fill="#22d3ee" />

        <path
          d="M23 56C17 58 16 64 19 67"
          stroke="#94a3b8"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <motion.g
          style={{ originX: "57px", originY: "56px" }}
          animate={{ rotate: [0, -35, 10, -35, 10, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeInOut",
          }}
        >
          <path
            d="M57 56C64 52 68 44 66 37"
            stroke="#38bdf8"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="66" cy="36" r="3.5" fill="#22d3ee" />
        </motion.g>
      </motion.svg>
    </motion.div>
  );
}

// --- REUSABLE BRAND WORDMARK ---
function NexworkBrandWordmark({ compact = false, animateLetters = true }) {
<<<<<<< HEAD
  const brandLetters = ["N", "E", "X", "W", "O", "R", "K", " ", "T", "E", "C", "H"];
=======
  const brandLetters = ["N", "E", "X", "W", "O", "R", "K", "T", "E", "C", "H"];
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: compact ? 0.03 : 0.055,
        delayChildren: compact ? 0.05 : 0.12,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: compact ? 10 : 45,
      scale: compact ? 0.75 : 0.55,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 18,
      },
    },
  };

  return (
    <motion.span
      variants={animateLetters ? containerVariants : undefined}
      initial={animateLetters ? "hidden" : undefined}
      animate={animateLetters ? "visible" : undefined}
      className={
        compact
          ? "inline-flex items-center text-base sm:text-lg font-black tracking-wide leading-none"
          : "inline-flex items-center justify-center flex-nowrap whitespace-nowrap text-[7.2vw] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)]"
      }
    >
      {brandLetters.map((char, index) => {
<<<<<<< HEAD
        if (char === " ") return <span key={index} className="w-[0.3em]" />;
=======
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        if (char === "X") {
          return (
            <motion.span
              key={index}
              variants={animateLetters ? letterVariants : undefined}
              whileHover={compact ? undefined : { y: -6, scale: 1.1 }}
              className="inline-flex items-center justify-center cursor-default"
            >
              <PcbTexturedX uid={compact ? "navbar" : "hero"} compact={compact} />
            </motion.span>
          );
        }

        return (
          <motion.span
            key={index}
            variants={animateLetters ? letterVariants : undefined}
            whileHover={compact ? undefined : { y: -6, scale: 1.08 }}
            className={`relative inline-block cursor-default ${
              index === 7 ? (compact ? "ml-2" : "ml-[0.25em] sm:ml-6 md:ml-8") : ""
            } ${
              index >= 7
                ? "bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent"
                : "bg-gradient-to-b from-white via-slate-100 to-slate-300 bg-clip-text text-transparent"
            }`}
          >
            {char}
          </motion.span>
        );
      })}

      <CuteWavingBot compact={compact} />
    </motion.span>
  );
}

export default function NexworkTechWebsite() {
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [services, setServices] = useState(DEFAULT_SERVICES.map((x, i) => ({ ...x, id: `d${i}` })));
  const [projects, setProjects] = useState(DEFAULT_PROJECTS.map((x, i) => ({ ...x, id: `p${i}` })));
  const [showcaseFilter, setShowcaseFilter] = useState("All");
  const [isRemoteOpen, setIsRemoteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
<<<<<<< HEAD
  const route = usePathname().slice(1) || "home";
=======
  const [route, setRoute] = useState("home");
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.replace("#", "");
      setRoute(NAV.some(([k]) => k === h) ? h : "home");
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
  const [owner, setOwner] = useState(DEFAULT_OWNER);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [enquiries, setEnquiries] = useState([]);

  // 4-Photo Hero Background Slideshow State
<<<<<<< HEAD
=======
  const [bgIndex, setBgIndex] = useState(0);
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

  // Live IoT Bot Interactive Preview Toggle
  const [showBotIframe, setShowBotIframe] = useState(false);

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminUser, setAdminUser] = useState(null);
  const [year, setYear] = useState(2026);
  const [loginBusy, setLoginBusy] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotForm, setForgotForm] = useState({ recoveryKey: "", newPassword: "" });
  const [forgotMsg, setForgotMsg] = useState({ type: "", text: "" });
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState({ type: "", text: "" });
  const [ownerMsg, setOwnerMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loginError, setLoginError] = useState("");
<<<<<<< HEAD
  const [activeAdminTab, setActiveAdminTab] = useState("website");
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [contentMsg, setContentMsg] = useState("");
  const editContent = (next) => { setContent(next); setContentMsg("Unsaved changes: Save Website dabayein."); };
  const persistContent = async (method) => {
    if (method === "DELETE" && !confirm("Saara website text aur rang default ho jayega. Pakka?")) return;
    const { ok, data } = await call("/api/content", method, method === "PUT" ? { content } : undefined);
    if (ok) setContent(data.content);
    setContentMsg(ok ? "✓ Saved. Website update ho gayi." : data.error || "Could not save");
  };
=======
  const [activeAdminTab, setActiveAdminTab] = useState("enquiries");
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    contact: "",
    service: "AI Automation",
    message: "",
  });
  const [enquirySent, setEnquirySent] = useState(false);

  // Public Review Submission Form State
  const [reviewForm, setReviewForm] = useState({
    name: "",
    email: "",
    rating: 5,
    service: "IoT Home Control Bot",
    comment: "",
  });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [adminReviewNotice, setAdminReviewNotice] = useState("");

  // Auto-change Hero Background across 4 work-related photos every 4 seconds
<<<<<<< HEAD
=======
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BG_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

  // ---------- API helper ----------
  const call = async (url, method = "GET", body) => {
    const res = await fetch(url, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  };

  const loadSite = async () => {
    try {
      const { ok, data } = await call("/api/site");
      if (!ok) return;
      setGallery(data.gallery);
      if (data.services) setServices(data.services);
      if (data.projects) setProjects(data.projects);
      setOwner(data.owner?.name === "Ayaan Ahmad" ? DEFAULT_OWNER : { ...DEFAULT_OWNER, ...data.owner });
      setReviews(data.reviews);
<<<<<<< HEAD
      setContent(cleanContent(data.content));
=======
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
    } catch {}
  };

  const loadAdminData = async () => {
    try {
      const [e, r] = await Promise.all([call("/api/enquiries"), call("/api/reviews")]);
      if (e.ok) setEnquiries(e.data.enquiries);
      if (r.ok) setReviews(r.data.reviews);
    } catch {}
  };

  useEffect(() => {
    Promise.resolve().then(() => setYear(new Date().getFullYear()));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSite();
    call("/api/auth/me")
      .then(({ data }) => {
        if (data.user?.role === "admin") {
          setIsAdminLoggedIn(true);
          setAdminUser(data.user);
          loadAdminData();
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Owner fields type karte waqt local update; "Save" dabane par DB mein jaata hai
  const [ownerDirty, setOwnerDirty] = useState(false);
  const saveOwner = (updated) => {
    setOwner(updated);
    setOwnerDirty(true);
    setOwnerMsg("");
  };
  const persistOwner = async (data = owner) => {
    const { ok, data: d } = await call("/api/owner", "PUT", data);
    if (ok) {
      setOwner(d.owner);
      setOwnerDirty(false);
      setOwnerMsg("✓ Saved to database!");
    } else {
      setOwnerMsg(d.error || "Could not save");
    }
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.contact || !enquiryForm.message) return;

    const { ok, data } = await call("/api/enquiries", "POST", enquiryForm);
    if (!ok) {
      alert(data.error || "Enquiry could not be sent. Please try again.");
      return;
    }
    setEnquirySent(true);

    setTimeout(() => {
      setEnquirySent(false);
      setIsEnquiryOpen(false);
      setEnquiryForm({ name: "", contact: "", service: "AI Automation", message: "" });
    }, 1800);
  };

  // Visitor submits a new review (admin approve karega)
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.email || !reviewForm.comment) return;

    const { ok, data } = await call("/api/reviews", "POST", reviewForm);
    if (!ok) {
      alert(data.error || "Review could not be submitted. Please try again.");
      return;
    }
    setReviewSubmitted(true);
    setReviewForm({
      name: "",
      email: "",
      rating: 5,
      service: "IoT Home Control Bot",
      comment: "",
    });
    if (isAdminLoggedIn) loadAdminData();

    setTimeout(() => {
      setReviewSubmitted(false);
    }, 5000);
  };

  // Admin toggles featured status (jo select hoga wahi website par dikhega)
  const handleToggleFeatureReview = async (id) => {
    const target = reviews.find((r) => r.id === id);
    if (!target) return;

    const { ok, data } = await call(`/api/reviews/${id}`, "PATCH", { featured: !target.featured });
    if (!ok) {
      setAdminReviewNotice(data.error || "Update failed");
      setTimeout(() => setAdminReviewNotice(""), 4000);
      return;
    }
    setAdminReviewNotice("");
    setReviews(reviews.map((r) => (r.id === id ? { ...r, featured: data.review.featured } : r)));
  };

  const handleDeleteReview = async (id) => {
    const { ok } = await call(`/api/reviews/${id}`, "DELETE");
    if (ok) setReviews(reviews.filter((r) => r.id !== id));
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginBusy(true);
    const { ok, data } = await call("/api/auth/login", "POST", { username: "admin", password: adminPassword });
    setLoginBusy(false);
    if (ok && data.user?.role === "admin") {
      setIsAdminLoggedIn(true);
      setAdminUser(data.user);
      setLoginError("");
      setAdminPassword("");
      loadAdminData();
    } else {
      setLoginError(data.error || "Incorrect Password!");
    }
  };

  const handleAdminLogout = async () => {
    await call("/api/auth/logout", "POST");
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    setEnquiries([]);
    loadSite(); // public view (sirf featured reviews)
  };

  const handleForgotReset = async (e) => {
    e.preventDefault();
    const { ok, data } = await call("/api/auth/reset", "POST", forgotForm);
    if (ok) {
      setForgotMsg({ type: "ok", text: "Password reset successfully! Please log in with your new password." });
      setForgotForm({ recoveryKey: "", newPassword: "" });
      setTimeout(() => {
        setShowForgot(false);
        setForgotMsg({ type: "", text: "" });
      }, 2500);
    } else {
      setForgotMsg({ type: "err", text: data.error || "Reset fail" });
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      setPwMsg({ type: "err", text: "New password and confirm password do not match" });
      return;
    }
    const { ok, data } = await call("/api/auth/change-password", "POST", {
      current: pwForm.current,
      next: pwForm.next,
    });
    if (ok) {
      setPwMsg({ type: "ok", text: "✓ Password changed! All other devices have been logged out." });
      setPwForm({ current: "", next: "", confirm: "" });
      setAdminUser(data.user);
    } else {
      setPwMsg({ type: "err", text: data.error || "Could not change password" });
    }
  };

  const handleFileUpload = async (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    form.append("folder", target);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload fail");
      if (target === "owner") {
        const updated = { ...owner, photo: data.url };
        setOwner(updated);
        await persistOwner(updated);
      }
    } catch (err) {
      alert(err.message);
    }
    setUploading(false);
    e.target.value = "";
  };

  const handleDeleteEnquiry = async (id) => {
    const { ok } = await call(`/api/enquiries/${id}`, "DELETE");
    if (ok) setEnquiries(enquiries.filter((item) => item.id !== id));
  };

  const showcaseTabs = ["All", ...new Set(gallery.map((g) => g.category))];
  const showcaseItems = showcaseFilter === "All" ? gallery : gallery.filter((g) => g.category === showcaseFilter);

  // Sirf wahi reviews jo admin ne select kiye (koi limit nahi)
  const featuredReviews = reviews.filter((r) => r.featured);

  return (
<<<<<<< HEAD
    <div style={{ "--nx-accent": content.theme.accentColor, "--nx-bg": content.theme.backgroundColor, "--nx-card": content.theme.cardColor, "--nx-text": content.theme.textColor }} className="min-h-screen bg-[var(--nx-bg)] text-[var(--nx-text)] font-sans selection:bg-[var(--nx-accent)] selection:text-black overflow-x-clip">
      <div className="lt">
      <header className="fixed top-0 left-0 right-0 z-40 bg-black border-b border-white/15">
        <div className="px-[18px] lg:px-[2vw] h-16 flex items-center justify-between">
          <a href="/" className="font-extrabold tracking-wider text-[1.35rem] shrink-0 text-white" aria-label="Nexwork Tech home">
            {content.brand.logoImage ? <img src={content.brand.logoImage} alt={content.brand.name} className="h-9 w-auto" /> : <>{content.brand.name} <span className="text-[var(--nx-accent)]">{content.brand.highlight}</span></>}
          </a>
          <nav className="hidden lg:flex items-center gap-[2.2vw] text-[0.95rem] text-slate-300">
            {NAV.filter((k) => content.menu[k].show).map((k) => (
              <a key={k} href={k === "home" ? "/" : `/${k}`} className={route === k ? "text-[var(--nx-accent)] font-semibold border-b-2 border-[var(--nx-accent)] pb-0.5" : "hover:text-[var(--nx-accent)] transition-colors"}>{content.menu[k].label}</a>
            ))}
            {content.menu.remote.show && <button onClick={() => setIsRemoteOpen(true)} className="hover:text-[var(--nx-accent)] transition-colors">{content.menu.remote.label}</button>}
=======
    <div className="min-h-screen bg-[#F6F8FB] text-[#0B1F3A] font-sans selection:bg-[#FF7A1A] selection:text-[#0B1F3A] overflow-x-hidden">
      <div className="lt">
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#ffffff] border-b border-[#D5DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="font-extrabold tracking-wider text-lg shrink-0 text-[#0B1F3A]" aria-label="Nexwork Tech home">
            NEXWORK<span className="text-[#FF7A1A]">TECH</span>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm text-slate-300">
            {NAV.map(([k, l]) => (
              <a key={k} href={`#${k}`} className={route === k ? "text-[#FF7A1A] font-semibold border-b-2 border-[#FF7A1A] pb-0.5" : "hover:text-[#FF7A1A] transition-colors"}>{l}</a>
            ))}
            <button onClick={() => setIsRemoteOpen(true)} className="hover:text-[#FF7A1A] transition-colors">Remote Work</button>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </nav>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
<<<<<<< HEAD
            className="lg:hidden p-2.5 rounded-full border border-[#333333]"
          >
            {menuOpen ? <X className="w-4 h-4 text-[var(--nx-accent)]" /> : <Menu className="w-4 h-4 text-[var(--nx-accent)]" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="lg:hidden border-t border-[#333333] bg-[var(--nx-card)] px-4 py-2 flex flex-col text-sm text-slate-300">
            {NAV.filter((k) => content.menu[k].show).map((k) => (
              <a key={k} href={k === "home" ? "/" : `/${k}`} className="py-3 border-b border-[#222222]">{content.menu[k].label}</a>
            ))}
            {content.menu.remote.show && <button onClick={() => { setMenuOpen(false); setIsRemoteOpen(true); }} className="py-3 text-left">{content.menu.remote.label}</button>}
=======
            className="lg:hidden p-2.5 rounded-full border border-[#D5DCE6]"
          >
            {menuOpen ? <X className="w-4 h-4 text-[#FF7A1A]" /> : <Menu className="w-4 h-4 text-[#FF7A1A]" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="lg:hidden border-t border-[#D5DCE6] bg-[#ffffff] px-4 py-2 flex flex-col text-sm text-slate-300">
            {NAV.map(([k, l]) => (
              <a key={k} href={`#${k}`} className="py-3 border-b border-[#EEF2F7]">{l}</a>
            ))}
            <button onClick={() => { setMenuOpen(false); setIsRemoteOpen(true); }} className="py-3 text-left">Remote Work</button>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </nav>
        )}
      </header>

      {/* ================= HERO SECTION WITH 4 AUTO-CHANGING BACKGROUND PHOTOS ================= */}
<<<<<<< HEAD
      {route === "home" && <Showcase home={content.home} approved={featuredReviews} fallbackPhotos={[1, 2, 3, 4, 5].map((n) => owner[`hero${n}`]).filter(Boolean)} />}

      {route === "services" && (<div className="nx-pg pt-16">
=======
      {route === "home" && (<>
      <section className="relative min-h-[88vh] flex flex-col justify-center items-center pt-28 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#F6F8FB]">
          <AnimatePresence mode="sync">
            <motion.img
              key={HERO_BG_SLIDES[bgIndex].id}
              src={HERO_BG_SLIDES[bgIndex].image}
              alt={HERO_BG_SLIDES[bgIndex].label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[#ffffff]/35" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#F6F8FB]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto my-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffffff] border border-[#D5DCE6] text-[#C2570C] text-[10px] sm:text-xs font-semibold tracking-wide mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            AI AUTOMATION • AIoT • INDUSTRIAL AUTOMATION
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0B1F3A]">
            Innovate. <span className="text-[#FF7A1A]">Automate.</span> Transform.
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mt-6 mb-10">
            Smart AI automation, connected AIoT devices and PLC &amp; SCADA systems for small businesses and factories, at prices you can afford.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="px-8 py-4 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-[#0B1F3A] font-bold text-sm flex items-center gap-2 transition-colors"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#livebot"
              className="px-8 py-4 rounded-full bg-[#ffffff] hover:border-[#FF7A1A] border border-[#D5DCE6] text-[#0B1F3A] font-semibold text-sm transition-colors flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-[#FF7A1A]" /> Test Home Control Bot
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-14 flex flex-wrap items-center justify-center gap-2.5">
          {HERO_BG_SLIDES.map((slide, idx) => {
            const active = idx === bgIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setBgIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-colors border ${
                  active ? "bg-[#FF7A1A] border-[#FF7A1A] text-[#0B1F3A]" : "bg-[#ffffff] border-[#D5DCE6] text-slate-400 hover:border-[#FF7A1A]"
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* CLEAN PILLARS BAR (AI, AIoT) */}
      <section className="px-6 pt-10 max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-[#ffffff] border border-[#D5DCE6]"
        >
          <div className="text-center p-4">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400">AI Automation</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Smart Solutions with AI</p>
          </div>
          <div className="text-center p-4 border-t sm:border-t-0 sm:border-l border-white/10">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400">AIoT</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Smart Devices, Smart Life</p>
          </div>
          <div className="text-center p-4 border-t sm:border-t-0 sm:border-l border-white/10">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400">Industrial Automation</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Electrical • PLC • SCADA</p>
          </div>
        </motion.div>

        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[#D5DCE6] bg-[#D5DCE6]">
          {[
            ["Udyam Registered", "UDYAM-UP-75-0216164"],
            ["Based in Varanasi", "Lahurabir, Uttar Pradesh"],
            [`${projects.length} live projects`, "Websites, apps and ERP"],
            ["Monthly or yearly", "Pay your way"],
          ].map(([a, b]) => (
            <div key={a} className="bg-[#ffffff] px-4 py-4 text-center">
              <p className="text-sm font-bold text-white">{a}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <HowItWorks />
      </>)}

      {route === "services" && (<div className="pt-16">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
      {/* CORE SERVICES SECTION (admin se edit hota hai) + SHOWCASE neeche */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-semibold mb-2">
<<<<<<< HEAD
            {content.pages.services.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {content.pages.services.heading}
=======
            WHAT WE ENGINEER
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Our Services
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            const st = KIND_STYLE[srv.kind] || KIND_STYLE.ai;
            const SIcon = st.Icon;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
<<<<<<< HEAD
                className={`p-8 rounded-2xl bg-[var(--nx-card)] border border-[#333333] hover:border-[var(--nx-accent)] transition-all flex flex-col justify-between`}
=======
                className={`p-8 rounded-2xl bg-[#ffffff] border border-[#D5DCE6] hover:border-[#FF7A1A] transition-all flex flex-col justify-between`}
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <SIcon className={`w-8 h-8 ${st.text}`} />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 tracking-widest">
                      {srv.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-white">{srv.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">{srv.description}</p>

                  <ul className="space-y-2.5 mb-8">
                    {(srv.features || []).map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-slate-300">
                        <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setEnquiryForm((prev) => ({ ...prev, service: srv.title }));
                    setIsEnquiryOpen(true);
                  }}
<<<<<<< HEAD
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-[var(--nx-accent)] hover:text-slate-950 border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
=======
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-[#FF7A1A] hover:text-slate-950 border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                >
                  Enquire for {srv.title} <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* SHOWCASE — services ke andar hi */}
        {gallery.length > 0 && (
          <div id="showcase" className="mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-semibold mb-2">
<<<<<<< HEAD
                  {content.pages.services.showcaseEyebrow}
                </p>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight">{content.pages.services.showcaseHeading}</h3>
=======
                  SERVICE SHOWCASE
                </p>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight">Featured Builds</h3>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              </div>
              <div className="flex flex-wrap gap-2">
                {showcaseTabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setShowcaseFilter(t)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      showcaseFilter === t
<<<<<<< HEAD
                        ? "bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 border-cyan-400"
=======
                        ? "bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 border-cyan-400"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                        : "bg-white/5 text-slate-300 border-white/10 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {showcaseItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
<<<<<<< HEAD
                  className="group rounded-2xl overflow-hidden bg-[var(--nx-card)] border border-[#333333] hover:border-[var(--nx-accent)] transition-all flex flex-col"
                >
                  <div className="relative aspect-[900/560] overflow-hidden bg-[#000000]">
=======
                  className="group rounded-2xl overflow-hidden bg-[#ffffff] border border-[#D5DCE6] hover:border-[#FF7A1A] transition-all flex flex-col"
                >
                  <div className="relative aspect-[900/560] overflow-hidden bg-[#F6F8FB]">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
<<<<<<< HEAD
                    <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-[var(--nx-accent)]/10 text-[11px] font-semibold text-cyan-400">
=======
                    <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[11px] font-semibold text-cyan-400">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>

      </div>)}

<<<<<<< HEAD
      {route === "livebot" && (<div className="nx-pg pt-16">
=======
      {route === "livebot" && (<div className="pt-16">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
      {/* ================= DEDICATED LIVE IOT HOME CONTROL BOT SECTION ================= */}
      <section id="live-bot" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
<<<<<<< HEAD
          className="relative rounded-2xl overflow-hidden border border-[#333333] bg-[var(--nx-card)] p-8 sm:p-12"
=======
          className="relative rounded-2xl overflow-hidden border border-[#D5DCE6] bg-[#ffffff] p-8 sm:p-12"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        >
          {/* Decorative Ambient Glow */}
                    
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Side: Description & Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
<<<<<<< HEAD
                {content.pages.livebot.badge}
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                {content.pages.livebot.heading}{" "}
                <span className="text-cyan-400">
                  {content.pages.livebot.highlight}
=======
                LIVE INTERACTIVE SANDBOX • TRY IT NOW
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                NEXWORKTECH{" "}
                <span className="text-cyan-400">
                  Smart Home IoT Bot
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
<<<<<<< HEAD
                {content.pages.livebot.text}
=======
                This is our live IoT automation bot that controls all the devices and appliances in a home in real time. Click the button below to test it live right here!
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              </p>

              {/* Smart Home Features Controlled by the Bot */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
<<<<<<< HEAD
                <div className="p-3.5 rounded-2xl bg-[#000000] border border-[#333333] text-center">
=======
                <div className="p-3.5 rounded-2xl bg-[#F6F8FB] border border-[#D5DCE6] text-center">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <Lightbulb className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-white">Smart Lights</p>
                  <p className="text-[10px] text-slate-400">Instant ON/OFF</p>
                </div>
<<<<<<< HEAD
                <div className="p-3.5 rounded-2xl bg-[#000000] border border-[#333333] text-center">
=======
                <div className="p-3.5 rounded-2xl bg-[#F6F8FB] border border-[#D5DCE6] text-center">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <Fan className="w-5 h-5 text-cyan-400 mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-white">Fans & AC</p>
                  <p className="text-[10px] text-slate-400">Climate Control</p>
                </div>
<<<<<<< HEAD
                <div className="p-3.5 rounded-2xl bg-[#000000] border border-[#333333] text-center">
=======
                <div className="p-3.5 rounded-2xl bg-[#F6F8FB] border border-[#D5DCE6] text-center">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-white">Home Security</p>
                  <p className="text-[10px] text-slate-400">Smart Locks & Alerts</p>
                </div>
<<<<<<< HEAD
                <div className="p-3.5 rounded-2xl bg-[#000000] border border-[#333333] text-center">
=======
                <div className="p-3.5 rounded-2xl bg-[#F6F8FB] border border-[#D5DCE6] text-center">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <Wifi className="w-5 h-5 text-purple-400 mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-white">Cloud Sync</p>
                  <p className="text-[10px] text-slate-400">Zero-Latency IoT</p>
                </div>
              </div>

              {/* Action Buttons: Open Live Bot + Toggle Inline Preview */}
              <div className="flex flex-wrap items-center gap-4 pt-2">

                {owner.whatsapp && owner.whatsapp.replace(/\D/g, "") && (
                  <a
                    href={/^https?:\/\//i.test(owner.whatsapp) ? owner.whatsapp : `https://wa.me/${owner.whatsapp.replace(/\D/g, "")}?text=status`}
                    target="_blank"
                    rel="noopener noreferrer"
<<<<<<< HEAD
                    className="px-7 py-4 rounded-full bg-[var(--nx-accent)] text-slate-950 font-bold text-sm flex items-center gap-2.5 hover:scale-105 transition-transform"
=======
                    className="px-7 py-4 rounded-full bg-[#FF7A1A] text-slate-950 font-bold text-sm flex items-center gap-2.5 hover:scale-105 transition-transform"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  >
                    <span>Control on WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  onClick={() => setShowBotIframe((prev) => !prev)}
<<<<<<< HEAD
                  className="px-6 py-4 rounded-full bg-[var(--nx-card)] hover:border-[var(--nx-accent)] border border-[#333333] text-white font-semibold text-sm flex items-center gap-2 transition-all"
=======
                  className="px-6 py-4 rounded-full bg-[#ffffff] hover:border-[#FF7A1A] border border-[#D5DCE6] text-white font-semibold text-sm flex items-center gap-2 transition-all"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                >
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>{showBotIframe ? "Close Inline Console" : "Test Right Here"}</span>
                </button>
              </div>
            </div>

            {/* Right Side: Interactive Bot Status Terminal Card */}
            <div className="lg:col-span-5">
<<<<<<< HEAD
              <div className="dk rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-6 space-y-4">
=======
              <div className="dk rounded-2xl bg-[#0A1628] border border-[#243955] p-6 space-y-4">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-xs font-mono text-slate-400 ml-2">
                      /demo/smart-home.html
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                    ONLINE
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-slate-300">
<<<<<<< HEAD
                    <span className="text-emerald-400 font-bold">&gt; SYSTEM:</span> NEXWORK TECH Home Controller v2.4 Ready
=======
                    <span className="text-emerald-400 font-bold">&gt; SYSTEM:</span> NEXWORKTECH Home Controller v2.4 Ready
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-slate-300">
                    <span className="text-cyan-400 font-bold">&gt; DEVICES:</span> Living Room Lights, Ceiling Fan, Main Gate, Smart Plugs Connected
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-200">
                    <span className="font-bold">&gt; PUBLIC TEST MODE:</span> Message the bot on WhatsApp, or click &ldquo;Test Right Here&rdquo; to try the control panel.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Embedded Live Iframe Preview When User Clicks "Test Right Here" */}
          <AnimatePresence>
            {showBotIframe && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-10 pt-8 border-t border-white/15"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-emerald-400">
<<<<<<< HEAD
                    ● Live Embedded Preview — NEXWORK TECH IoT Home Bot
=======
                    ● Live Embedded Preview — NEXWORKTECH IoT Home Bot
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  </span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black h-[70vh] min-h-[440px] max-h-[720px]">
                  <iframe
                    src="/demo/smart-home.html"
                    allow="microphone; autoplay"
                    onLoad={(e) => {
                      try {
                        e.currentTarget.contentWindow?.startVoice?.();
                      } catch {}
                    }}
<<<<<<< HEAD
                    title="NEXWORK TECH Smart Home IoT Bot"
=======
                    title="NEXWORKTECH Smart Home IoT Bot"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      </div>)}

<<<<<<< HEAD
      {route === "projects" && (<div className="nx-pg pt-16">
=======
      {route === "projects" && (<div className="pt-16">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
      {/* PROJECTS (admin image + link + description lagata hai) */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-semibold mb-2">
<<<<<<< HEAD
            {content.pages.projects.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">{content.pages.projects.heading}</h2>
          <p className="text-sm text-slate-400 mt-3 max-w-xl">
            {content.pages.projects.text}
=======
            LIVE & DELIVERED
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Client Projects</h2>
          <p className="text-sm text-slate-400 mt-3 max-w-xl">
            Websites and apps we built and delivered for clients — details and live links below.
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="text-sm text-slate-500">Projects coming soon.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((pr) => (
              <div
                key={pr.id}
<<<<<<< HEAD
                className="rounded-2xl overflow-hidden bg-[var(--nx-card)] border border-[#333333] hover:border-[var(--nx-accent)] transition-all flex flex-col"
              >
                {pr.images?.length > 0 && (
                  <div
                    className="relative grid gap-1 h-44 sm:h-52 overflow-hidden bg-gradient-to-br from-[#111111] to-[#1f1f1f]"
=======
                className="rounded-2xl overflow-hidden bg-[#ffffff] border border-[#D5DCE6] hover:border-[#FF7A1A] transition-all flex flex-col"
              >
                {pr.images?.length > 0 && (
                  <div
                    className="relative grid gap-1 h-44 sm:h-52 overflow-hidden bg-gradient-to-br from-[#0B1F3A] to-[#0F3057]"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    style={{ gridTemplateColumns: `repeat(${Math.min(pr.images.length, 3)}, minmax(0, 1fr))` }}
                  >
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center text-5xl font-black tracking-tight text-[#ffffff]/10 select-none">
                      {pr.name}
                    </span>
                    {pr.images.slice(0, 3).map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`${pr.name} ${i + 1}`}
                        loading="lazy"
                        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                        className={`relative w-full h-full min-h-0 ${/logo|\.svg/i.test(src) ? "object-contain p-4" : "object-cover"}`}
                      />
                    ))}
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
<<<<<<< HEAD
                  {pr.tag && <p className="text-xs font-bold uppercase tracking-wider text-[var(--nx-accent)]">{pr.tag}</p>}
=======
                  {pr.tag && <p className="text-xs font-bold uppercase tracking-wider text-[#C2570C]">{pr.tag}</p>}
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{pr.name}</h3>
                  {pr.description && <p className="text-sm text-slate-400 leading-relaxed mt-2">{pr.description}</p>}
                  {pr.stats?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {pr.stats.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {pr.url && (
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
<<<<<<< HEAD
                      className="mt-6 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs"
=======
                      className="mt-6 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    >
                      Visit Project <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      </div>)}

<<<<<<< HEAD
      {route === "pricing" && (<div className="nx-pg pt-16">
      <PricingSection data={content.pricing} onQuote={(svc) => { setEnquiryForm((prev) => ({ ...prev, service: svc })); setIsEnquiryOpen(true); }} />
      <HowItWorks data={content.pricing} />
      </div>)}

      {route === "about" && (<div className="nx-pg pt-16">
      {/* ABOUT: founder profile (was the Owner drawer) + remote work */}
      <section id="founder" className="pt-16 pb-6 px-6 max-w-5xl mx-auto relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">{content.pages.about.eyebrow}</p>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">{content.pages.about.heading}</h2>
        <p className="text-slate-400 max-w-2xl mb-8">{content.pages.about.text}</p>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-8 items-center rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-8">
          <div className="w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full p-1 bg-[var(--nx-accent)]">
            <img src={owner.photo} alt={owner.name} className="w-full h-full object-cover object-top rounded-full bg-[var(--nx-card)]" />
=======
      {route === "pricing" && (<div className="pt-16">
      <PricingSection onQuote={(svc) => { setEnquiryForm((prev) => ({ ...prev, service: svc })); setIsEnquiryOpen(true); }} />
      </div>)}

      {route === "about" && (<div className="pt-16">
      {/* ABOUT: founder profile (was the Owner drawer) + remote work */}
      <section id="founder" className="pt-16 pb-6 px-6 max-w-5xl mx-auto relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">ABOUT US</p>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">About Nexwork Tech</h2>
        <p className="text-slate-400 max-w-2xl mb-8">Based in Varanasi, we build AI automation, connected AIoT devices and industrial automation for small businesses and factories.</p>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-8 items-center rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-8">
          <div className="w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full p-1 bg-[#FF7A1A]">
            <img src={owner.photo} alt={owner.name} className="w-full h-full object-cover object-top rounded-full bg-[#ffffff]" />
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </div>
          <div>
            <p className="text-xs font-semibold text-cyan-400">{owner.role}</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">{owner.name}</h2>
            <p className="text-sm text-slate-300 mt-1">{owner.experience}</p>
            <p className="text-sm text-slate-400 leading-relaxed mt-4">{owner.bio}</p>
            <div className="flex flex-wrap gap-2 mt-5">
<<<<<<< HEAD
              {content.pages.about.tags.map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-full bg-[var(--nx-accent)]/10 border border-[var(--nx-accent)]/30 text-xs font-semibold text-cyan-300">
=======
              {["AI Automation", "AIoT", "Industrial Automation"].map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-full bg-[#FF7A1A]/10 border border-[#FF7A1A]/30 text-xs font-semibold text-cyan-300">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-cyan-400" /><span>{owner.email}</span></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-cyan-400" /><span>{owner.phone}</span></div>
              <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-cyan-400" /><span>{owner.location}</span></div>
            </div>
            <SocialLinks owner={owner} className="mt-5" />
          </div>
        </div>
      </section>

      {/* REMOTE WORK — "kaam dena hai ya kaam chahiye?" */}
      <section id="remote" className="py-20 px-6 max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
<<<<<<< HEAD
          className="rounded-2xl border border-[#333333] bg-[var(--nx-card)] p-8 sm:p-12 text-center"
        >
          <Briefcase className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-white">{content.pages.about.remoteHeading}</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3 leading-relaxed">
            {content.pages.about.remoteText}
          </p>
          <button
            onClick={() => setIsRemoteOpen(true)}
            className="mt-7 px-8 py-4 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm inline-flex items-center gap-2 hover:scale-105 transition-transform"
          >
            {content.pages.about.remoteButton} <ArrowRight className="w-4 h-4" />
=======
          className="rounded-2xl border border-[#D5DCE6] bg-[#ffffff] p-8 sm:p-12 text-center"
        >
          <Briefcase className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-white">Remote Work</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3 leading-relaxed">
            Want to hire us, or looking for work? Send us your project, or browse the work we have posted
            (with rate and description) and show your interest.
          </p>
          <button
            onClick={() => setIsRemoteOpen(true)}
            className="mt-7 px-8 py-4 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm inline-flex items-center gap-2 hover:scale-105 transition-transform"
          >
            Start Remote Work <ArrowRight className="w-4 h-4" />
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </button>
        </motion.div>
      </section>
      </div>)}

<<<<<<< HEAD
      {route === "contact" && (<div className="nx-pg pt-16">
      <section id="contact" className="pt-16 pb-4 px-6 max-w-5xl mx-auto relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">{content.pages.contact.eyebrow}</p>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">{content.pages.contact.heading}</h2>
        <p className="text-slate-400 max-w-2xl mb-8">{content.pages.contact.text}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href={`mailto:${owner.email}`} className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] hover:border-[var(--nx-accent)] p-5 transition-colors">
            <Mail className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Email</p><p className="text-sm font-semibold break-all">{owner.email}</p>
          </a>
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-5">
            <Phone className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Phone / WhatsApp</p><p className="text-sm font-semibold">{owner.phone}</p>
          </div>
          <div className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-5">
            <Globe className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Address</p><p className="text-sm font-semibold">{content.footer.address}</p>
          </div>
        </div>
        <button onClick={() => setIsEnquiryOpen(true)} className="mt-6 px-8 py-4 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-[#000000] font-bold text-sm inline-flex items-center gap-2 transition-colors">
          {content.pages.contact.button} <ArrowRight className="w-4 h-4" />
        </button>
      </section>
      {/* ================= CLIENT REVIEWS ================= */}
      <section id="reviews" className="py-16 px-6 max-w-7xl mx-auto relative z-10 border-t border-[#333333]">
=======
      {route === "contact" && (<div className="pt-16">
      <section id="contact" className="pt-16 pb-4 px-6 max-w-5xl mx-auto relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold mb-2 text-cyan-400">CONTACT</p>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">Let&apos;s talk about your project</h2>
        <p className="text-slate-400 max-w-2xl mb-8">Message us on WhatsApp for a free demo, or send an enquiry and we will call you back.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href={`mailto:${owner.email}`} className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] hover:border-[#FF7A1A] p-5 transition-colors">
            <Mail className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Email</p><p className="text-sm font-semibold break-all">{owner.email}</p>
          </a>
          <div className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-5">
            <Phone className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Phone / WhatsApp</p><p className="text-sm font-semibold">{owner.phone}</p>
          </div>
          <div className="rounded-2xl bg-[#ffffff] border border-[#D5DCE6] p-5">
            <Globe className="w-5 h-5 text-cyan-400 mb-2" /><p className="text-xs text-slate-400">Address</p><p className="text-sm font-semibold">C26/50A, Baag Kanhaiya Lal, Kabeer Road, Lahurabir, Varanasi 221001</p>
          </div>
        </div>
        <button onClick={() => setIsEnquiryOpen(true)} className="mt-6 px-8 py-4 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-[#0B1F3A] font-bold text-sm inline-flex items-center gap-2 transition-colors">
          Send an Enquiry <ArrowRight className="w-4 h-4" />
        </button>
      </section>
      {/* ================= CLIENT REVIEWS ================= */}
      <section id="reviews" className="py-16 px-6 max-w-7xl mx-auto relative z-10 border-t border-[#D5DCE6]">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold tracking-widest uppercase mb-4">
<<<<<<< HEAD
            <Award className="w-3.5 h-3.5" /> {content.pages.reviews.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            {content.pages.reviews.heading}{" "}
            <span className="text-[var(--nx-accent)]">
              {content.pages.reviews.highlight}
            </span>
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            {content.pages.reviews.text}
=======
            <Award className="w-3.5 h-3.5" /> VERIFIED CLIENT FEEDBACK
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            What People Say About{" "}
            <span className="text-[#FF7A1A]">
              NEXWORKTECH
            </span>
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Selected reviews from our clients and bot testers — you can also submit your own review below.
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
          </p>
        </motion.div>

        {/* ADMIN-SELECTED REVIEWS (sirf wahi jo admin ne chune) */}
        {featuredReviews.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {featuredReviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
<<<<<<< HEAD
                className="relative p-8 sm:p-9 rounded-2xl bg-[var(--nx-card)] border border-[#333333] hover:border-[var(--nx-accent)] flex flex-col justify-between transition-all"
=======
                className="relative p-8 sm:p-9 rounded-2xl bg-[#ffffff] border border-[#D5DCE6] hover:border-[#FF7A1A] flex flex-col justify-between transition-all"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className={`w-5 h-5 ${
                            sIdx < rev.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-600"
                          }`}
                        />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-cyan-400/25" />
                  </div>

                  <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium mb-8">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center font-black text-slate-950 text-base">
                      {rev.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{rev.name}</h4>
                      <span className="text-xs text-cyan-400 font-medium">
                        {rev.service}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-500">{rev.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* VISITOR ADD REVIEW FORM (NAME + EMAIL ID + RATING + REVIEW) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
<<<<<<< HEAD
          className="max-w-3xl mx-auto p-8 sm:p-10 rounded-2xl bg-[var(--nx-card)] border border-[#333333]"
=======
          className="max-w-3xl mx-auto p-8 sm:p-10 rounded-2xl bg-[#ffffff] border border-[#D5DCE6]"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
        >
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              SHARE YOUR EXPERIENCE
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
<<<<<<< HEAD
              {content.pages.reviews.formHeading}
=======
              Write a Review
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Enter your name and email to submit a review. It will appear here once the admin approves it.
            </p>
          </div>

          {reviewSubmitted ? (
            <div className="py-10 text-center space-y-3 bg-emerald-500/10 border border-emerald-400/25 rounded-2xl p-6">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="text-lg font-bold text-white">
                Thank You! Your Review Has Been Submitted
              </h4>
              <p className="text-xs text-slate-300">
                Your review has been sent to the admin dashboard.
              </p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={reviewForm.name}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    Your Email ID *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={reviewForm.email}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    Tested / Used Service
                  </label>
                  <select
                    value={reviewForm.service}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, service: e.target.value })
                    }
<<<<<<< HEAD
                    className="w-full px-4 py-3 rounded-xl bg-[var(--nx-card)] border border-white/15 text-sm text-white focus:border-[var(--nx-accent)] outline-none"
=======
                    className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-white/15 text-sm text-white focus:border-[#FF7A1A] outline-none"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  >
                    <option value="IoT Home Control Bot">IoT Home Control Bot</option>
                    {services.map((sv) => (
                      <option key={sv.id} value={sv.title}>{sv.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    Rating ({reviewForm.rating} / 5 Stars)
                  </label>
                  <div className="flex items-center gap-2 py-2">
                    {[1, 2, 3, 4, 5].map((starNum) => (
                      <button
                        type="button"
                        key={starNum}
                        onClick={() =>
                          setReviewForm({ ...reviewForm, rating: starNum })
                        }
                        className="focus:outline-none hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            starNum <= reviewForm.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-600"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1.5">
                  Your Review *
                </label>
                <textarea
                  rows={3}
                  required
<<<<<<< HEAD
                  placeholder="Share your experience with NEXWORK TECH or our IoT Home Bot..."
=======
                  placeholder="Share your experience with NEXWORKTECH or our IoT Home Bot..."
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, comment: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                />
              </div>

              <button
                type="submit"
<<<<<<< HEAD
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform"
=======
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              >
                <Send className="w-4 h-4" /> Submit Review
              </button>
            </form>
          )}
        </motion.div>
      </section>
      </div>)}

      {/* ================= FOOTER ================= */}
<<<<<<< HEAD
      <footer id="footer" className="border-t border-[#333333] bg-[var(--nx-card)] pt-16 pb-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-lg font-black tracking-wider text-white">
                {content.brand.name} <span className="text-[var(--nx-accent)]">{content.brand.highlight}</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {content.footer.about}
=======
      <footer id="footer" className="border-t border-[#D5DCE6] bg-[#ffffff] pt-16 pb-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#FF7A1A] flex items-center justify-center font-black text-[#0B1F3A]">
                N
              </div>
              <span className="text-lg font-black tracking-wider text-white">
                NEXWORK <span className="text-[#FF7A1A]">TECH</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your engineering partner for AI Automation, AIoT and Industrial Automation — intelligent software connected to real hardware and plants.
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </p>
            <SocialLinks owner={owner} className="mt-5" />
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4">
<<<<<<< HEAD
              {content.footer.servicesHeading}
=======
              Our Divisions
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {services.map((sv) => (
                <li key={sv.id}>• {sv.title}</li>
              ))}
              <li>
<<<<<<< HEAD
                <button onClick={() => setIsRemoteOpen(true)} className="hover:text-cyan-400">• {content.menu.remote.label}</button>
=======
                <button onClick={() => setIsRemoteOpen(true)} className="hover:text-cyan-400">• Remote Work</button>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4">
<<<<<<< HEAD
              {content.footer.contactHeading}
=======
              Direct Contact
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </h4>
            <a
              href={`mailto:${owner.email}`}
              className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:underline font-medium mb-2"
            >
              <Mail className="w-4 h-4" />
              {owner.email}
            </a>
            <p className="text-xs text-slate-400 flex items-center gap-2 mt-1">
              <Phone className="w-3.5 h-3.5 text-slate-500" /> {owner.phone}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed mt-3 max-w-xs">
<<<<<<< HEAD
              {content.footer.address}
            </p>
            <p className="inline-block mt-3 px-3 py-1 rounded-full border border-[#333333] text-[11px] text-slate-300">
              {content.footer.badge}
=======
              C26/50A, Baag Kanhaiya Lal, Kabeer Road, Lahurabir, Varanasi 221001
            </p>
            <p className="inline-block mt-3 px-3 py-1 rounded-full border border-[#243955] text-[11px] text-slate-300">
              Udyam Registered · UDYAM-UP-75-0216164
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="text-center sm:text-left space-y-1">
<<<<<<< HEAD
            <p>© {year} {content.footer.copyright}</p>
            <p>
              {content.footer.credit}
=======
            <p>© {year} Nexwork Tech. All rights reserved.</p>
            <p>
              Design &amp; Developed by <span className="text-cyan-400 font-semibold">Nexwork Tech</span>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            </p>
          </div>

          <button
            onClick={() => setIsAdminModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-400 transition-all"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isAdminLoggedIn ? "Open Admin Dashboard" : "Admin Login"}</span>
          </button>
        </div>
      </footer>
      </div>

      {/* 1. (Owner drawer removed: owner info is on the About page) */}
      {/* 2. TOP-RIGHT ENQUIRY MODAL */}
      <div className="lt !bg-transparent">
      <AnimatePresence>
        {isEnquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
<<<<<<< HEAD
              className="bg-[var(--nx-card)] border border-[#333333] rounded-2xl max-w-lg w-full p-8 relative shadow-2xl max-h-[92vh] overflow-y-auto"
=======
              className="bg-[#ffffff] border border-[#D5DCE6] rounded-2xl max-w-lg w-full p-8 relative shadow-2xl max-h-[92vh] overflow-y-auto"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            >
              <button
                onClick={() => setIsEnquiryOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
<<<<<<< HEAD
                NEXWORK TECH PROJECT DESK
=======
                NEXWORKTECH PROJECT DESK
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
              </span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-6">
                Send a Project Enquiry
              </h3>

              {enquirySent ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="text-xl font-bold text-white">Enquiry Submitted!</h4>
                  <p className="text-xs text-slate-400">
                    Our team will contact you shortly. (Saved in the Admin Panel)
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">
                      Phone Number or Email *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+91 9876543210 or email@domain.com"
                      value={enquiryForm.contact}
                      onChange={(e) =>
                        setEnquiryForm({ ...enquiryForm, contact: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">
                      Select Service *
                    </label>
                    <select
                      value={enquiryForm.service}
                      onChange={(e) =>
                        setEnquiryForm({ ...enquiryForm, service: e.target.value })
                      }
<<<<<<< HEAD
                      className="w-full px-4 py-3 rounded-xl bg-[var(--nx-card)] border border-white/15 text-sm text-white focus:border-[var(--nx-accent)] outline-none"
=======
                      className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-white/15 text-sm text-white focus:border-[#FF7A1A] outline-none"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    >
                      {services.map((sv) => (
                        <option key={sv.id} value={sv.title}>{sv.title}</option>
                      ))}
                      <option value="Website / Landing Page">Website / Landing Page</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="WhatsApp Bot & Automation">WhatsApp Bot &amp; Automation</option>
                      <option value="IoT Smart Home">IoT Smart Home</option>
<<<<<<< HEAD
                      <option value="Complete Project (Website + App + AI + IoT)">Complete Project (Website + App + AI + IoT)</option>
=======
                      <option value="Complete Project (AI + AIoT + Industrial)">Complete Project (AI + AIoT + Industrial)</option>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1.5">
                      Project Details / Requirement *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell us about your project..."
                      value={enquiryForm.message}
                      onChange={(e) =>
                        setEnquiryForm({ ...enquiryForm, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-cyan-400 outline-none"
                    />
                  </div>

                  <button
                    type="submit"
<<<<<<< HEAD
                    className="w-full py-3.5 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
=======
                    className="w-full py-3.5 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  >
                    <Send className="w-4 h-4" /> Submit Enquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* 3. ADMIN LOGIN & DASHBOARD MODAL */}
      <AnimatePresence>
        {isAdminModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
<<<<<<< HEAD
              className="bg-[#111111] border border-white/15 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
=======
              className="bg-[#0B1F3A] border border-white/15 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
            >
              <button
                onClick={() => setIsAdminModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>

              {!isAdminLoggedIn ? (
                <div className="max-w-sm mx-auto py-10 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mx-auto mb-4 text-cyan-400">
                    <Lock className="w-6 h-6" />
                  </div>
<<<<<<< HEAD
                  <h3 className="text-2xl font-bold text-white">NEXWORK TECH Admin</h3>
=======
                  <h3 className="text-2xl font-bold text-white">NEXWORKTECH Admin</h3>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  <p className="text-xs text-slate-400 mt-1 mb-6">
                    Enter admin password to manage services, projects, reviews, owner info, remote work & team.
                  </p>

                  {!showForgot ? (
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <input
                        type="password"
                        placeholder="Enter Admin Password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-center text-sm text-white focus:border-cyan-400 outline-none"
                      />
                      {loginError && <p className="text-xs text-rose-400">{loginError}</p>}
                      <button
                        type="submit"
                        disabled={loginBusy}
<<<<<<< HEAD
                        className="w-full py-3 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm disabled:opacity-60"
=======
                        className="w-full py-3 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm disabled:opacity-60"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                      >
                        {loginBusy ? "Checking..." : "Unlock Dashboard"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForgot(true)}
                        className="text-xs text-slate-400 hover:text-cyan-400"
                      >
                        Forgot password?
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleForgotReset} className="space-y-4 text-left">
                      <p className="text-[11px] text-slate-400 text-center">
                        Enter the server <code className="text-cyan-300">ADMIN_RESET_KEY</code> (.env) to set a new password.
                      </p>
                      <input
                        type="password"
                        required
                        placeholder="Recovery Key"
                        value={forgotForm.recoveryKey}
                        onChange={(e) => setForgotForm({ ...forgotForm, recoveryKey: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-center text-sm text-white focus:border-cyan-400 outline-none"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        placeholder="New Password (min 6)"
                        value={forgotForm.newPassword}
                        onChange={(e) => setForgotForm({ ...forgotForm, newPassword: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-center text-sm text-white focus:border-cyan-400 outline-none"
                      />
                      {forgotMsg.text && (
                        <p className={`text-xs text-center ${forgotMsg.type === "ok" ? "text-emerald-400" : "text-rose-400"}`}>
                          {forgotMsg.text}
                        </p>
                      )}
<<<<<<< HEAD
                      <button type="submit" className="w-full py-3 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm">
=======
                      <button type="submit" className="w-full py-3 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-sm">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                        Reset Password
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForgot(false)}
                        className="block mx-auto text-xs text-slate-400 hover:text-cyan-400"
                      >
                        ← Back to login
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                        ● ADMIN SESSION ACTIVE
                      </span>
                      <h3 className="text-2xl font-bold text-white">
<<<<<<< HEAD
                        NEXWORK TECH Control Panel
=======
                        NEXWORKTECH Control Panel
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 mr-10">
<<<<<<< HEAD
=======
                      <a
                        href="/team"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 text-xs font-bold"
                      >
                        <Users className="w-3.5 h-3.5" /> Team Panel
                      </a>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                      <button
                        onClick={handleAdminLogout}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Logout
                      </button>
                    </div>
                  </div>

                  {adminUser?.mustChangePassword && (
                    <div className="mt-4 p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-300 flex flex-wrap items-center justify-between gap-2">
                      <span>⚠ You are still using the default password. Please change it immediately for security.</span>
                      <button onClick={() => setActiveAdminTab("security")} className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold">
                        Change Now
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
                    {[
                      ["Enquiries", enquiries.length, "text-[#FF9A4D]"],
                      ["Reviews on site", `${featuredReviews.length} / ${reviews.length}`, "text-cyan-400"],
                      ["Services", services.length, "text-emerald-400"],
                      ["Client projects", projects.length, "text-amber-400"],
                    ].map(([l, n, c]) => (
<<<<<<< HEAD
                      <div key={l} className="rounded-2xl bg-[var(--nx-card)] border border-[#333333] p-4">
=======
                      <div key={l} className="rounded-2xl bg-[#0A1628] border border-[#243955] p-4">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                        <p className="text-[10px] uppercase tracking-widest text-slate-400">{l}</p>
                        <p className={`text-2xl font-black mt-1 ${c}`}>{n}</p>
                      </div>
                    ))}
                  </div>

                  {/* Admin Navigation Tabs */}
<<<<<<< HEAD
                  <div className="flex flex-wrap gap-1.5 mt-5 mb-6 p-1.5 rounded-2xl bg-[var(--nx-card)] border border-[#333333]">
                    {[
                      ["website", "Website Editor"],
=======
                  <div className="flex flex-wrap gap-1.5 mt-5 mb-6 p-1.5 rounded-2xl bg-[#0A1628] border border-[#243955]">
                    {[
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                      ["enquiries", `1. Client Enquiries (${enquiries.length})`],
                      ["services", `2. Services & Showcase`],
                      ["projects", `3. Projects`],
                      ["reviews", `4. Reviews (${featuredReviews.length} on site)`],
                      ["owner", "5. Owner & Social Links"],
                      ["remote", "6. Remote Work"],
                                      ["security", "7. Password & Security"],
                    ].map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => setActiveAdminTab(key)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          activeAdminTab === key
<<<<<<< HEAD
                            ? "bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950"
=======
                            ? "bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                            : "bg-transparent text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* TAB 1: CLIENT ENQUIRIES */}
                  {activeAdminTab === "enquiries" && (
                    <div className="space-y-4">
                      {enquiries.length === 0 ? (
                        <p className="text-sm text-slate-400 py-8 text-center">
                          No enquiries yet.
                        </p>
                      ) : (
                        enquiries.map((enq) => (
                          <div
                            key={enq.id}
                            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                          >
                            <div>
                              <div className="flex items-center gap-3">
                                <span className="font-bold text-white text-base">
                                  {enq.name}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 text-[11px]">
                                  {enq.service}
                                </span>
                                <span className="text-[11px] text-slate-500">{enq.date}</span>
                              </div>
                              <p className="text-xs text-cyan-300 mt-1">{enq.contact}</p>
                              <p className="text-xs text-slate-300 mt-2 bg-black/30 p-3 rounded-xl border border-white/5">
                                {enq.message}
                              </p>
                            </div>
                            <button
                              onClick={() => handleDeleteEnquiry(enq.id)}
                              className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 shrink-0"
                              title="Delete Enquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* TAB 4: SELECT REVIEWS FOR WEBSITE */}
                  {activeAdminTab === "reviews" && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/25 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs text-cyan-200">
                          Only the reviews you <strong>select</strong> here will be shown on the website. Unselected reviews are visible only to you.
                        </p>
<<<<<<< HEAD
                        <span className="px-3 py-1 rounded-full bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-black text-xs">
=======
                        <span className="px-3 py-1 rounded-full bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-black text-xs">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                          On website: {featuredReviews.length}
                        </span>
                      </div>

                      {adminReviewNotice && (
                        <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-300">
                          {adminReviewNotice}
                        </div>
                      )}

                      {reviews.length === 0 ? (
                        <p className="text-sm text-slate-400 py-8 text-center">
                          No reviews submitted yet.
                        </p>
                      ) : (
                        reviews.map((rev) => (
                          <div
                            key={rev.id}
                            className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                              rev.featured
                                ? "bg-emerald-500/10 border-emerald-400/40"
                                : "bg-white/[0.03] border-white/10"
                            }`}
                          >
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="font-bold text-white text-base">
                                  {rev.name}
                                </span>
                                <span className="text-xs text-cyan-400">
                                  ({rev.email})
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-slate-300">
                                  {rev.service}
                                </span>
                                <span className="text-xs text-amber-400 font-bold">
                                  {"★".repeat(rev.rating)}
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                &ldquo;{rev.comment}&rdquo;
                              </p>
                              <p className="text-[10px] text-slate-500">{rev.date}</p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => handleToggleFeatureReview(rev.id)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                                  rev.featured
                                    ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
<<<<<<< HEAD
                                    : "bg-white/10 hover:bg-[var(--nx-accent)] hover:text-slate-950 text-slate-200"
=======
                                    : "bg-white/10 hover:bg-[#FF7A1A] hover:text-slate-950 text-slate-200"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                                }`}
                              >
                                {rev.featured
                                  ? "✓ Featured on Site"
                                  : "Select to Show"}
                              </button>

                              <button
                                onClick={() => handleDeleteReview(rev.id)}
                                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                                title="Delete Review"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* TAB 2: SERVICES + SHOWCASE */}
                  {activeAdminTab === "services" && (
                    <ServicesAdmin services={services} setServices={setServices} gallery={gallery} setGallery={setGallery} />
                  )}

                  {/* TAB 3: PROJECTS */}
<<<<<<< HEAD
                  {activeAdminTab === "website" && <ContentAdmin content={content} setContent={editContent} onSave={() => persistContent("PUT")} onReset={() => persistContent("DELETE")} message={contentMsg} />}
=======
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                  {activeAdminTab === "projects" && <ProjectsAdmin projects={projects} setProjects={setProjects} />}

                  {/* TAB 6: REMOTE WORK */}
                  {activeAdminTab === "remote" && <RemoteAdmin />}

                  {/* TAB 5: EDIT OWNER, SOCIAL LINKS & COMPANY DETAILS */}
                  {activeAdminTab === "owner" && (
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                      <h4 className="text-sm font-bold text-cyan-400">
                        Update Owner Profile & Footer Contact Details
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Owner Name
                          </label>
                          <input
                            type="text"
                            value={owner.name}
                            onChange={(e) => saveOwner({ ...owner, name: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Owner Role / Title
                          </label>
                          <input
                            type="text"
                            value={owner.role}
                            onChange={(e) => saveOwner({ ...owner, role: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Company Email (Shows in Footer & Drawer)
                          </label>
                          <input
                            type="email"
                            value={owner.email}
                            onChange={(e) => saveOwner({ ...owner, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Phone Number
                          </label>
                          <input
                            type="text"
                            value={owner.phone}
                            onChange={(e) => saveOwner({ ...owner, phone: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Owner Bio / Description
                        </label>
                        <textarea
                          rows={3}
                          value={owner.bio}
                          onChange={(e) => saveOwner({ ...owner, bio: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                        />
                      </div>

                      <div className="pt-2 border-t border-white/10">
                        <h5 className="text-xs font-bold text-slate-300 mb-3">Social Links (leave blank to hide the icon)</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            ["linkedin", "LinkedIn profile link", "https://linkedin.com/in/..."],
                            ["instagram", "Instagram link", "https://instagram.com/..."],
                            ["facebook", "Facebook link", "https://facebook.com/..."],
                            ["whatsapp", "WhatsApp number or link", "91XXXXXXXXXX"],
                            ["youtube", "YouTube link (optional)", "https://youtube.com/@..."],
                          ].map(([k, label, ph]) => (
                            <div key={k}>
                              <label className="block text-[11px] text-slate-400 mb-1">{label}</label>
                              <input
                                type="text"
                                placeholder={ph}
                                value={owner[k] || ""}
                                onChange={(e) => saveOwner({ ...owner, [k]: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Upload Owner Photo from PC
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, "owner")}
                            className="text-xs text-slate-300 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-cyan-500/20 file:text-cyan-300"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Or Paste Owner Photo URL
                          </label>
                          <input
                            type="text"
                            value={owner.photo}
                            onChange={(e) => saveOwner({ ...owner, photo: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          onClick={() => persistOwner()}
                          disabled={!ownerDirty}
<<<<<<< HEAD
                          className="px-6 py-2.5 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs disabled:opacity-40"
=======
                          className="px-6 py-2.5 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs disabled:opacity-40"
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                        >
                          Save Changes
                        </button>
                        {uploading && <span className="text-[11px] text-cyan-300">Uploading to Cloudinary...</span>}
                        {ownerMsg && (
                          <span className={`text-[11px] ${ownerMsg.startsWith("✓") ? "text-emerald-400" : "text-rose-400"}`}>
                            {ownerMsg}
                          </span>
                        )}
                        {ownerDirty && !ownerMsg && (
                          <span className="text-[11px] text-amber-300">Unsaved changes — click Save Changes.</span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 8: PASSWORD & SECURITY */}
                  {activeAdminTab === "security" && (
                    <form
                      onSubmit={handleChangePassword}
                      className="max-w-md p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4"
                    >
                      <h4 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                        <KeyRound className="w-4 h-4" /> Change Admin Password
                      </h4>
                      {["current", "next", "confirm"].map((k) => (
                        <div key={k}>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            {k === "current" ? "Current Password" : k === "next" ? "New Password (min 6 characters)" : "Confirm New Password"}
                          </label>
                          <input
                            type="password"
                            required
                            minLength={k === "current" ? 1 : 6}
                            value={pwForm[k]}
                            onChange={(e) => setPwForm({ ...pwForm, [k]: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                          />
                        </div>
                      ))}
                      {pwMsg.text && (
                        <p className={`text-xs ${pwMsg.type === "ok" ? "text-emerald-400" : "text-rose-400"}`}>{pwMsg.text}</p>
                      )}
<<<<<<< HEAD
                      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[var(--nx-accent)] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs">
=======
                      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#FF7A1A] hover:bg-[#FF9A4D] text-slate-950 font-bold text-xs">
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
                        Update Password
                      </button>
                      <p className="text-[11px] text-slate-500">
                        If you forget your password, use &quot;Forgot password?&quot; on the login screen with the server recovery key to reset it.
                      </p>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <RemoteWorkModal open={isRemoteOpen} onClose={() => setIsRemoteOpen(false)} />
    </div>
  );
}
