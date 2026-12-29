import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://abdelrahman-portfolio-liard.vercel.app";
const TITLE = "Abdelrahman Mostafa | Full-Stack Developer";
const DESCRIPTION =
  "Abdelrahman Mostafa — Full-Stack Developer building websites, platforms, and management systems with Laravel, React, and Node.js. Based in Shebin El-Kom, Egypt.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Full-Stack Developer", "Laravel", "React", "Node.js", "PHP", "MySQL", "Abdelrahman Mostafa", "Egypt"],
  authors: [{ name: "Abdelrahman Mostafa" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Abdelrahman Mostafa",
    title: TITLE,
    description: DESCRIPTION,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abdelrahman Mostafa — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
