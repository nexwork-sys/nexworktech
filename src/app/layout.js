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
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
