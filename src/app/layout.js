// src/app/layout.js

import "./globals.css";
import ClientLayout from "./ClientLayout";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap"
          rel="stylesheet"
        />

        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />

        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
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
