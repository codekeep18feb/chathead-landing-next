// src/app/layout.js

// Only the icon sets the site uses (solid and brands), not Font Awesome's full bundle.
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/solid.min.css";
import "@fortawesome/fontawesome-free/css/brands.min.css";
import "./globals.css";
import { Lexend } from "next/font/google";
import ClientLayout from "./ClientLayout";

// Lexend is downloaded at build time and served from our own domain, so the page no longer
// waits for fonts.googleapis.com before rendering.
const lexend = Lexend({ subsets: ["latin"], display: "swap", variable: "--font-lexend" });

export const metadata = {
  title: "Sageion: AI agents for restaurant and hospitality software",
  // title: "Hero Section | Sageion",
  description: "Put AI agents inside your restaurant or hospitality software, built on the POS, reservation and CRM APIs you already have. In our cloud or on your servers.",
  icons: {
    icon: "/logo/sageion-logo.png",
  },
  metadataBase: new URL("https://sageion.com"),
  // "./" resolves to each page's own address, so every page declares itself canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Sageion",
    url: "./",
    images: [{ url: "/logo/sageion-logo.png", alt: "Sageion" }],
  },
  twitter: { card: "summary" },
};

// Structured data for search engines: who we are and what the product is. No ratings or reviews.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Sageion",
      url: "https://sageion.com/",
      logo: "https://sageion.com/logo/sageion-logo.png",
    },
    {
      "@type": "SoftwareApplication",
      name: "Sageion",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://sageion.com/",
      description:
        "AI agents inside restaurant and hospitality software, built on the POS, reservation and CRM APIs a company already has, in the cloud or on its own servers.",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lexend.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>

      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
