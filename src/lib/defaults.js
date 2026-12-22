// Pehli baar DB khali hone par ye default content daalta hai.
// Baad mein sab kuch Admin Dashboard se badla ja sakta hai.

<<<<<<< HEAD
export const SERVICE_KINDS = ["AI Automation", "AIoT"]; // showcase / gallery ke filter
=======
export const SERVICE_KINDS = ["AI Automation", "AIoT", "Industrial Automation"]; // showcase / gallery ke filter
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a

export const DEFAULT_SERVICES = [
  {
    kind: "ai",
    tag: "01 / INTELLIGENCE",
    title: "AI Automation",
    description:
      "Custom AI agents, intelligent workflow automation, WhatsApp/Instagram chatbots, CRM pipelines and business processes — smart AI solutions to make your business 10x faster.",
    features: ["Custom LLM Agents & Chatbots", "Workflow & Process Automation", "WhatsApp / Instagram Bots"],
    order: 1,
  },
  {
    kind: "aiot",
    tag: "02 / AIoT",
    title: "AIoT Development",
    description:
      "AI + IoT together: ESP32/Arduino/Raspberry Pi sensors, cloud dashboards and smart devices that make decisions from data — end-to-end from hardware to cloud.",
<<<<<<< HEAD
    features: ["Smart Home & Business IoT", "Real-Time Cloud Dashboards", "Embedded Firmware + AI Logic"],
    order: 2,
  },
  {
    kind: "web",
    tag: "03 / WEB & APP",
    title: "Website & App Development",
    description: "Business websites, web apps and Android apps with an easy admin panel, built to bring you enquiries.",
    features: ["Business Websites", "Android & Web Apps", "Admin Dashboards"],
=======
    features: ["Smart Home & Industrial AIoT", "Real-Time Cloud Dashboards", "Embedded Firmware + AI Logic"],
    order: 2,
  },
  {
    kind: "industrial",
    tag: "03 / INDUSTRIAL",
    title: "Industrial Automation",
    description:
      "Electrical panels, PLC programming, SCADA/HMI and IIoT monitoring for factories and plants — reliable control systems with live data on your phone and screen.",
    features: ["PLC + SCADA / HMI Systems", "Electrical Control Panels", "IIoT Monitoring & Alarms"],
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
    order: 3,
  },
];

export const DEFAULT_GALLERY = [
  {
    id: 1,
    title: "AI Customer Support Agent",
    category: "AI Automation",
    description: "LLM-based agent that answers customer questions 24/7 from your own FAQs and documents, and hands over to a human when needed.",
    image: "/builds/ai-support-agent.svg",
  },
  {
    id: 2,
    title: "WhatsApp & Instagram Business Bot",
    category: "AI Automation",
    description: "Auto-replies, order taking and lead capture on WhatsApp and Instagram, with every chat saved to your dashboard.",
    image: "/builds/ai-whatsapp-bot.svg",
  },
  {
    id: 3,
    title: "AI Lead & CRM Pipeline",
    category: "AI Automation",
    description: "Captures leads from forms and chats, scores them, adds them to a CRM and sends follow-ups automatically.",
    image: "/builds/ai-lead-crm.svg",
  },
  {
    id: 4,
    title: "Document & Invoice AI Extractor",
    category: "AI Automation",
    description: "Reads invoices, bills and forms with OCR + AI and fills the fields into a sheet or your software.",
    image: "/builds/ai-doc-extractor.svg",
  },
  {
    id: 5,
    title: "AI Workflow Orchestrator",
    category: "AI Automation",
    description: "Connects triggers, AI agents, approvals and APIs into one workflow so repeated office work runs by itself.",
    image: "/builds/ai-workflow-engine.svg",
  },
  {
    id: 6,
    title: "Smart Home Voice Controller",
    category: "AIoT",
    description: "ESP32 relay board controlled by voice, WhatsApp and app — lights, fans and gate with cloud sync.",
    image: "/builds/aiot-smart-home.svg",
  },
  {
    id: 7,
    title: "Smart Energy Monitor",
    category: "AIoT",
    description: "ESP32 + current sensor that shows live power use, daily kWh and sends high-usage alerts.",
    image: "/builds/aiot-energy-monitor.svg",
  },
  {
    id: 8,
    title: "Smart Agriculture Soil Node",
    category: "AIoT",
    description: "Soil moisture and temperature node that switches the irrigation pump automatically and reports to a dashboard.",
    image: "/builds/aiot-smart-agri.svg",
  },
  {
    id: 9,
    title: "AI Camera Attendance & Security",
    category: "AIoT",
    description: "Camera with face detection for attendance and entry logs, with instant alerts for unknown visitors.",
    image: "/builds/aiot-ai-camera.svg",
  },
<<<<<<< HEAD
=======
  {
    id: 10,
    title: "PLC + SCADA Monitoring Panel",
    category: "Industrial Automation",
    description: "PLC logic with a live SCADA/HMI screen — machine status, trends, alarms and operator controls in one panel.",
    image: "/builds/ind-plc-scada.svg",
  },
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
];

export const DEFAULT_PROJECTS = [
  {
    name: "EV HEXA",
    tag: "Web Platform • EV Media & Reviews",
    url: "https://e-vhexa.vercel.app/",
    description:
      "Electric vehicle media platform for India: EV news, launches, charging guides and owner reviews. Visitors can browse popular EVs with price, range and top speed, compare two cars side by side, and submit reviews. Everything — news, blogs, videos, vehicles, brands, FAQs — is managed from a built-in admin panel. Based in Varanasi.",
    images: [
      "https://e-vhexa.vercel.app/logo.png",
      "https://e-vhexa.vercel.app/vehicles/ev-4.png",
      "https://e-vhexa.vercel.app/vehicles/ev-2.png",
    ],
    stats: ["EV News & Blogs", "Brands & Vehicles", "Compare EVs", "Owner Reviews", "Videos", "Admin Panel", "SEO Ready"],
    order: 1,
  },
  {
    name: "NXCO",
    tag: "Android App • Google Play",
    url: "https://play.google.com/store/apps/details?id=com.nexwork.nxco",
    description:
      "NXCO is an Android app built by Nexwork Tech and published on Google Play (package com.nexwork.nxco). Open the Play Store page for screenshots, version and install.",
    images: ["/projects/nxco-app.svg"],
    stats: ["Android App", "Live on Google Play", "Built by Nexwork Tech"],
    order: 2,
  },
  {
    name: "The Little Moon Academy",
    tag: "School Website + ERP • Varanasi",
    url: "https://thelittlemoonacedmy-five.vercel.app/",
    description:
      "Website and ERP for a Nursery to Class VIII school at Basani Bazar, Babatpur, Varanasi. Has admissions-open banner, topper's corner, activities & events, admission enquiry, and separate ERP logins for students and for admin/teachers (fees, attendance, results).",
    images: [
      "https://thelittlemoonacedmy-five.vercel.app/_next/image?url=%2Flogo.png&w=256&q=75",
      "https://thelittlemoonacedmy-five.vercel.app/toppers/kid1.svg",
      "https://thelittlemoonacedmy-five.vercel.app/toppers/kid2.svg",
    ],
    stats: ["Student ERP Login", "Admin / Teacher Login", "Fees • Attendance • Results", "Toppers & Events", "Admission Enquiry", "Mobile Friendly"],
    order: 3,
  },
  {
    name: "XOScrap",
    tag: "Web App • Scrap Pickup Platform",
    url: "https://www.xoscrap.com/",
    description:
      "Sell scrap from home: 26+ items with live daily rates (iron, copper, brass, aluminium, electronics, paper, plastic), a free doorstep pickup request form, 24-hour pickup, verified weighing and instant payment. Includes an admin panel to update rates and manage pickup requests. Live in Varanasi.",
    images: [
      "https://www.xoscrap.com/images/a.jpeg",
      "https://www.xoscrap.com/images/b.jpeg",
      "https://www.xoscrap.com/images/c.jpeg",
    ],
    stats: ["26+ Live Rate Items", "Pickup Request Form", "24hr Pickup", "100% Verified Weighing", "Instant Payment", "Admin Panel"],
    order: 4,
  },
];

export const DEFAULT_OWNER = {
  name: "Ritik Kosh",
  role: "Founder & Engineer, Nexwork Tech",
  photo: "/ritik.jpg",
  bio: "B.Tech engineer leading Nexwork Tech. Focus: AI Automation and AIoT products — complete solutions from smart bots to hardware + cloud.",
  experience: "B.Tech • AI Automation • AIoT",
  location: "India",
  email: "nexworktech@gmail.com",
  phone: "+91 89693 71088",
  // Social links — Admin > Owner & Social se set karein (khali ho toh icon nahi dikhta)
  linkedin: "",
  instagram: "",
  facebook: "",
  whatsapp: "918969371088", // number (91XXXXXXXXXX) ya poora wa.me link
  youtube: "",
};

// Fake reviews nahi: sirf wahi reviews dikhte hain jo admin ne select kiye hain
export const DEFAULT_REVIEWS = [];
