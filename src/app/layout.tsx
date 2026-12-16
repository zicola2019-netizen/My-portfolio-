import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mina-portfolio.vercel.app"),
  title: "Mina Youssef · IoT systems, firmware and web interfaces",
  description:
    "Electronics and computers engineering student in Egypt building end-to-end IoT systems: ESP32 firmware, real-time data pipelines, and the web dashboards that make the readings usable.",
  keywords: [
    "Mina Youssef",
    "IoT engineer",
    "ESP32",
    "Next.js",
    "embedded systems",
    "dashboard",
    "Egypt",
  ],
  authors: [{ name: "Mina Youssef" }],
  openGraph: {
    title: "Mina Youssef · IoT systems, firmware and web interfaces",
    description:
      "End-to-end IoT work: ESP32 firmware, Firebase and ThingSpeak data, and the dashboards that turn sensor readings into decisions.",
    type: "website",
    images: ["/shots/helmet.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#08090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
