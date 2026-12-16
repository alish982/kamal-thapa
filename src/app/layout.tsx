import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource-variable/jost";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { profile } from "@/content/profile";

const description = `${profile.name}, ${profile.title} in ${profile.location}. Manual, API and database testing for web and mobile products in streaming, fintech and CRM.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} | ${profile.title}`,
  description,
  openGraph: { title: `${profile.name} | ${profile.title}`, description, type: "profile", images: ["/images/craft.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f7f2e8" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    sameAs: profile.links.map((l) => l.href),
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
