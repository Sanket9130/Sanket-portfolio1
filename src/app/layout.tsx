import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import { PROFILE } from "@/content/profile";
import { Providers } from "@/components/layout/Providers";
import { Nav } from "@/components/layout/Nav";
import { RedRail } from "@/components/layout/RedRail";
import { Grain } from "@/components/layout/Grain";
import { Cursor } from "@/components/cursor/Cursor";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  display: "swap",
  preload: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const generalSans = localFont({
  src: [
    {
      path: "../../public/fonts/GeneralSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/GeneralSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/GeneralSans-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sanketshelke.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.fullName} — Full Stack, Android & Creative Developer`,
    template: `%s · ${PROFILE.fullName}`,
  },
  description:
    "Portfolio of Sanket Shelke — Full Stack Developer, Android Application Developer, Web Developer, and Creative Technologist based in Pune, Maharashtra, India (BCA, MCA — MIT ADT University).",
  openGraph: {
    type: "website",
    title: `${PROFILE.fullName} — Full Stack, Android & Creative Developer`,
    description:
      "Full Stack Developer, Android Application Developer, Web Developer, and Creative Technologist based in Pune, Maharashtra, India.",
    siteName: PROFILE.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — Creative Developer Portfolio`,
    description:
      "Full Stack, Android, Web & Creative Technologist — Pune, Maharashtra, India.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${generalSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-ink font-sans text-bone antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <RedRail />
          <Nav />
          <main id="main-content">{children}</main>
          <Grain />
          <Cursor />
        </Providers>
      </body>
    </html>
  );
}
