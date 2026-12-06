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
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
