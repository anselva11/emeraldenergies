import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_INFO } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.companyName} | ${SITE_INFO.tagline}`,
    template: `%s | ${SITE_INFO.companyName}`,
  },
  description: SITE_INFO.positioning,
  icons: {
    icon: [
      { url: "/images/emerald-favicon-v2.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/images/emerald-favicon-v2.png"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "Emerald Energies Infrastructure",
    "Solar Power Systems",
    "Battery Energy Storage Systems",
    "BESS",
    "Power Infrastructure",
    "Transformers",
    "Medium Voltage Switchgear",
    "Renewable Energy Solutions",
    "EPC",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#10212B]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
