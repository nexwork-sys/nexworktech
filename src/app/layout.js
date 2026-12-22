<<<<<<< HEAD
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata = {
  title: "NEXWORK TECH | Websites, Apps, AI Automation & IoT",
  description:
    "Innovate. Automate. Transform. Websites, apps, AI automation, and IoT by NEXWORK TECH, Varanasi.",
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
=======
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "NEXWORKTECH | AI Automation, AIoT & Industrial Automation",
  description:
    "Innovate. Automate. Transform. Websites, apps, AI automation, AIoT and Industrial Automation (Electrical, PLC, SCADA) by NEXWORKTECH, Varanasi.",
};

export const viewport = { themeColor: "#0B1F3A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
>>>>>>> 5e9aa94722f6e1fffcc138d513cd1a8aa102131a
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
