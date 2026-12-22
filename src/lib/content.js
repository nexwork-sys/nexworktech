// Website ka saara editable text / rang / list. Admin > Website Editor se badalta hai (DB: settings, key "content").
export const DEFAULT_CONTENT = {
  theme: { accentColor: "#ff7a1a", backgroundColor: "#000000", cardColor: "#0a0a0a", textColor: "#ffffff" },
  brand: { name: "NEXWORK", highlight: "TECH", logoImage: "" },
  menu: {
    home: { label: "Home", show: true },
    services: { label: "Services", show: true },
    livebot: { label: "Live Bot", show: true },
    projects: { label: "Projects", show: true },
    pricing: { label: "Pricing", show: true },
    about: { label: "About", show: true },
    contact: { label: "Contact", show: true },
  },
  home: {
    sections: [
      { id: "hero", show: true },
      { id: "wall", show: true },
      { id: "video", show: true },
      { id: "reel", show: true },
      { id: "panels", show: true },
      { id: "care", show: true },
      { id: "steps", show: true },
      { id: "reviews", show: true },
      { id: "faq", show: true },
      { id: "cta", show: true },
    ],
    hero: {
      title: "AI SOFTWARE\nCOMPANY",
      stars: "★★★★★",
      ratingText: "Sample rating",
      text: "We build software and websites for growing businesses, and keep looking after them after launch.",
      button1Label: "Book a call",
      button1Link: "/contact",
      button2Label: "View projects",
      button2Link: "/projects",
      photos: [],
    },
    video: { video: "/videos/video.mp4" },
    wall: [
      { title: "Website", color: "#dbe4f0", show: true },
      { title: "Mobile app", color: "#14245c", show: true },
      { title: "AI Automation", color: "#4c1d95", show: true },
      { title: "AIoT: device to cloud", color: "#0f766e", show: true },
    ],
    reel: { firstSlide: "AI SOFTWARE\nCOMPANY", movingText: "NEXWORK TECH", lastSlide: "Let’s build yours" },
    panels: [
      { title: "Mobile apps", text: "Sample screen: ordering and tracking on a phone.", color: "#14245c", show: true },
      { title: "AI automation", text: "Sample: a bot handles replies, invoices and reports.", color: "#4c1d95", show: true },
      { title: "AIoT", text: "Sample: device data goes to the cloud and to your phone.", color: "#0f766e", show: true },
    ],
    care: {
      heading: "We build it and stay responsible afterwards.",
      cards: [
        { title: "Custom software", text: "Web apps, client portals and integrations built around your work." },
        { title: "Websites", text: "Fast websites your team can edit on its own." },
        { title: "Operations and hosting", text: "We help run, update and fix your software." },
      ],
    },
    steps: {
      heading: "From first call to running software in four steps.",
      items: [
        { title: "Conversation", text: "We learn what you need." },
        { title: "Proposal", text: "You get scope, price and timeline in writing." },
        { title: "Build", text: "You review progress as we go." },
        { title: "Launch and care", text: "We go live and keep it working." },
      ],
    },
    reviews: {
      heading: "What clients say.",
      samples: [
        { stars: "★★★★★", text: "“Updating our website is now quick and simple.” Sample review" },
        { stars: "★★★★☆", text: "“Orders are much easier to manage.” Sample review" },
      ],
    },
    faq: {
      heading: "What clients ask before they start.",
      items: [
        { question: "What does a project cost?", answer: "It depends on the scope. You get a written proposal first." },
        { question: "How long does it take?", answer: "We give a timeline in the proposal." },
        { question: "What should I bring to the first call?", answer: "Your goal, examples you like and any current system." },
        { question: "Do you help after launch?", answer: "Yes, with updates and fixes." },
      ],
    },
    cta: { heading: "Tell us what you need.", text: "Send us a short note about your project and we will prepare a proposal.", buttonLabel: "Book a call", buttonLink: "/contact" },
  },
  pages: {
    services: { eyebrow: "WHAT WE ENGINEER", heading: "Our Services", showcaseEyebrow: "SERVICE SHOWCASE", showcaseHeading: "Featured Builds" },
    livebot: {
      badge: "LIVE INTERACTIVE SANDBOX • TRY IT NOW",
      heading: "NEXWORK TECH",
      highlight: "Smart Home IoT Bot",
      text: "This is our live IoT automation bot that controls all the devices and appliances in a home in real time. Click the button below to test it live right here!",
    },
    projects: { eyebrow: "LIVE & DELIVERED", heading: "Client Projects", text: "Websites and apps we built and delivered for clients — details and live links below." },
    about: {
      eyebrow: "ABOUT US",
      heading: "About Nexwork Tech",
      text: "Nexwork Tech is a technology company based in Varanasi. We build AI automation, IoT devices, websites and mobile apps for small businesses and factories. Our idea is simple: technology should save time, reduce repeated work and help a business serve its customers better. We do not want to hand over software that looks good in a demo but is difficult to use in daily work.\n\nMany businesses still manage enquiries, orders, bills and reports by hand. Messages get missed, the same details are typed again and again, and owners spend their evenings checking registers. We look at how the work actually happens and then suggest a practical solution. Sometimes that is a website with an enquiry form. Sometimes it is a bot that replies to common questions, creates an invoice or sends a daily report. Sometimes it is a small device that reads temperature or switches a fan and shows the information on a phone.\n\nOur work covers three areas. In websites and apps, we build business websites, admin panels, customer portals and mobile apps that your team can understand and update. In AI automation, we connect your tools so that routine steps happen with less manual effort, while you stay in control of important decisions. In IoT, we connect hardware to the cloud using boards such as the ESP32, so that machines, rooms and appliances can be monitored and controlled from anywhere with an internet connection.\n\nWe follow a clear process. First, we talk and understand your need. Next, we share the scope, price and timeline in writing. During development, you see the progress and give feedback, so there are no surprises at the end. After launch, we help with hosting, updates, bug fixes and small changes. A project is useful only when it keeps working, and we take that responsibility seriously.\n\nWe believe in plain language and honest advice. If a simple solution is enough, we will say so. If a feature will add cost without adding value, we will tell you before building it. You do not need technical knowledge to work with us. You only need to explain your problem, your customers and your goal. We will handle the technical part and explain each step in words that make sense.\n\nSmall businesses deserve the same quality of tools that large companies use. Shops, clinics, coaching centres, restaurants, workshops and factories all have different needs, so we avoid forcing one package on everyone. We start small where possible, test with real users and grow the system as your business grows.\n\nBeing based in Varanasi, we understand that many local businesses want modern tools but are unsure where to begin, what they should cost or who will help afterwards. Our aim is to make that first step clear and comfortable.\n\nNexwork Tech is led by its founder, whose profile is given below. If you have an idea, a slow process or a task that wastes your time every day, send us an enquiry. We will listen first and then suggest the next step.",
      tags: ["Websites & Apps", "AI Automation", "IoT"],
    },
    contact: {
      eyebrow: "CONTACT",
      heading: "Let's talk about your project",
      text: "Message us on WhatsApp for a free demo, or send an enquiry and we will call you back.",
      button: "Send an Enquiry",
    },
    reviews: {
      badge: "VERIFIED CLIENT FEEDBACK",
      heading: "What People Say About",
      highlight: "NEXWORK TECH",
      text: "Selected reviews from our clients and bot testers — you can also submit your own review below.",
      formHeading: "Write a Review",
    },
  },
  pricing: {
    eyebrow: "PRICING",
    heading: "Simple rates for small businesses",
    text: "Pay monthly, or pay yearly and save. 50% advance for projects, balance on delivery.",
    plans: [
      { title: "Landing Page", month: "300", year: "2,500", note: "1 page, WhatsApp and call buttons, hosting, SSL.", best: "Salons, shops, clinics, tutors", popular: false },
      { title: "Dynamic Website", month: "2,000", year: "10,000", note: "5-10 pages, admin panel, enquiry form, backups.", best: "Coaching centres, schools, restaurants", popular: true },
      { title: "Mobile App", month: "2,500", year: "20,000", note: "Play Store upload, server, updates, support.", best: "Shops, services, delivery, team tools", popular: false },
      { title: "Bot & Automation", month: "3,000", year: "25,000", note: "Bot hosting, changes, monitoring, monthly report.", best: "Any business with many enquiries", popular: false },
    ],
    oneTime: [{ title: "IoT Smart Home", price: "From Rs 5,000 / room", note: "Full house from Rs 20,000. Devices and installation included." }],
    included: "Hosting and server, SSL security, bug fixes and support, small changes, backups, bot monitoring.",
    notIncluded: "Domain, Play Store account, WhatsApp API or SMS costs, new features or redesign (quoted separately).",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "From first call to launch, in four steps",
    steps: [
      { title: "1. Talk", text: "We understand your need." },
      { title: "2. Demo", text: "You see a free demo." },
      { title: "3. Build", text: "Work starts after 50% advance." },
      { title: "4. Launch", text: "Delivery and ongoing support." },
    ],
  },
  footer: {
    about: "Your engineering partner for websites, apps, AI automation and IoT — software connected to real hardware and plants.",
    servicesHeading: "Our Divisions",
    contactHeading: "Direct Contact",
    address: "C26/50A, Baag Kanhaiya Lal, Kabeer Road, Lahurabir, Varanasi 221001",
    badge: "Udyam Registered · UDYAM-UP-75-0216164",
    copyright: "Nexwork Tech. All rights reserved.",
    credit: "Design & Developed by Nexwork Tech",
  },
};

// Saved data ko default ke shape mein dhalta hai: anjaan key aur galat type hata deta hai,
// jo field saved nahi hai woh default se aata hai. Server aur browser dono yahi use karte hain.
export function cleanContent(saved, def = DEFAULT_CONTENT, key = "") {
  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def;
    if (key === "sections") {
      const known = def.map((d) => d.id);
      const list = saved.filter((s, i) => known.includes(s?.id) && saved.findIndex((x) => x?.id === s.id) === i)
        .map((s) => ({ id: s.id, show: s.show !== false }));
      return [...list, ...def.filter((d) => !list.some((s) => s.id === d.id))];
    }
    if (key === "photos" || key === "tags") return saved.filter((v) => typeof v === "string").slice(0, 30).map((v) => v.slice(0, 2000));
    if (key === "wall" || key === "panels") return def.map((d, i) => cleanContent(saved[i], d));
    return saved.slice(0, 30).map((v) => cleanContent(v, blank(def[0])));
  }
  if (def && typeof def === "object") {
    return Object.fromEntries(Object.keys(def).map((k) => [k, cleanContent(saved?.[k], def[k], k)]));
  }
  if (typeof saved !== typeof def) return def;
  if (typeof def !== "string") return saved;
  if (/color$/i.test(key)) return /^#[0-9a-f]{6}$/i.test(saved) ? saved : def;
  return saved.slice(0, 4000);
}

export const blank = (item) =>
  Object.fromEntries(Object.entries(item).map(([k, v]) => [k, typeof v === "boolean" ? k === "show" : /color$/i.test(k) ? v : ""]));

// Admin ke diye link: sirf apni site, https, mail ya phone
export const safeLink = (url) => (/^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(url || "") ? url : "/");
