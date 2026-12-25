import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const SITE_URL = "https://www.girishsharma.com.np";
const SITE_TITLE = "Girish Sharma — Full-Stack & AI Developer";
const SITE_DESCRIPTION =
  "Full-stack developer building type-safe web and cross-platform mobile apps with Next.js, React Native, FastAPI, and PyTorch. Open to internships, freelance work, and collaboration.";

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Girish Sharma",
    "Full-Stack Developer",
    "AI Developer",
    "Next.js",
    "TypeScript",
    "React Native",
    "FastAPI",
    "PyTorch",
    "Hugging Face",
    "Software Engineer",
    "Nepal",
  ],
  authors: [{ name: "Girish Sharma", url: SITE_URL }],
  creator: "Girish Sharma",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Girish Sharma",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Girish Sharma — Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Girish Sharma",
  jobTitle: "Full-Stack & AI Developer",
  url: SITE_URL,
  email: "mailto:business.gs312@gmail.com",
  telephone: "+977-9763500156",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dulari, Itahari",
    addressCountry: "NP",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Itahari International College (London Metropolitan University)",
  },
  sameAs: [
    "https://github.com/Har-Ness-0",
    "https://www.linkedin.com/in/girish-sharma-502a0b33a",
  ],
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "Python",
    "Swift",
    "Next.js",
    "React",
    "React Native",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
    "PyTorch",
    "Hugging Face",
    "Docker",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
