import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { getAbsoluteUrl, siteUrl } from "@/lib/site";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const siteName = "Ahmad Kurniawan Ibrahim";
const siteDescription =
  "Software Engineering student at STIKOM EL-RAHMA and Apple Developer Academy alumnus shipping iOS, Android, and full-stack web products.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle: "Software Engineer Enthusiast",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "STIKOM EL-RAHMA",
  },
  knowsAbout: ["SwiftUI", "Next.js", "Node.js", "Kotlin", "TypeScript"],
  url: siteUrl,
};

const themeInitScript = `try{var s=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');var d=document.documentElement;if(s==="dark"||s==="light"){if(m)m.content=s;d.classList.remove("light","dark");d.classList.add(s);}else{if(m)m.content="light dark";var sys=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.classList.remove("light","dark");d.classList.add(sys);}}catch{}`;

export const metadata: Metadata = {
  applicationName: siteName,
  verification: {
    google: "emFKx9rm13KVpIVaLckkvM2KqLXgPXedOesPvivp9rM",
  },
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ahmad Kurniawan Ibrahim | Software Engineer",
    template: "%s | Ahmad Kurniawan Ibrahim",
  },
  description: siteDescription,
  keywords: [
    "Ahmad Kurniawan Ibrahim",
    "Software Engineer",
    "Apple Developer Academy Batam",
    "Next.js Developer",
    "iOS Developer",
    "STIKOM EL-RAHMA",
    "Full-stack Developer Indonesia",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Ahmad Kurniawan Ibrahim | Software Engineer",
    description: siteDescription,
    images: [
      {
        url: getAbsoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "Ahmad Kurniawan Ibrahim portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Kurniawan Ibrahim | Software Engineer",
    description: siteDescription,
    images: [getAbsoluteUrl("/twitter-image")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} min-h-screen antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-bg text-ink">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
