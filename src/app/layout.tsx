import type { Metadata } from "next";
import { Google_Sans_Flex } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { site, wpMedia } from "@/lib/site";
import "./globals.css";

// Google Sans Flex, used for all text. The optical-size axis is loaded so it can be pinned to 18pt in CSS.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Same ECCT logo icons the live site serves.
  icons: {
    icon: [
      {
        url: wpMedia("2024/10/cropped-logo-jpeg-32x32.jpg"),
        sizes: "32x32",
        type: "image/jpeg",
      },
      {
        url: wpMedia("2024/10/cropped-logo-jpeg-192x192.jpg"),
        sizes: "192x192",
        type: "image/jpeg",
      },
    ],
    apple: {
      url: wpMedia("2024/10/cropped-logo-jpeg-180x180.jpg"),
      sizes: "180x180",
    },
  },
  title: {
    default: "ECCT Cancer | Advanced Electro-Capacitive Cancer Therapy",
    template: "%s | ECCT Cancer",
  },
  description:
    "Electro-Capacitive Cancer Therapy is a non-invasive, wearable treatment that uses precisely tuned electric fields to disrupt cancer cell growth. Designed for patient-specific customization using medical history, imaging, tumor mapping, and body measurements.",
  openGraph: {
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${googleSansFlex.variable} h-full antialiased`}>
      <body className="bg-background text-brand-700 flex min-h-full flex-col">
        <a
          href="#main"
          className="bg-brand-800 sr-only z-100 rounded-md px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
