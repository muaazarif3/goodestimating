import type { Metadata } from "next";
import { business } from "@/content/business";
import { Header, Footer } from "@/components/shared";
import { CustomCursor, SmoothScroll } from "@/components/animation";
import { indexable, JsonLd } from "@/lib/seo";
import { archivo, jetbrainsMono } from "./fonts";
import "./globals.css";

// Flags JS availability before hydration so reveal animations can hide their
// targets without a flash. Without JS (or with reduced motion) content stays visible.
const animationFlagScript = `document.documentElement.classList.add("js-anim")`;
export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  robots: { index: indexable, follow: indexable },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-US"
      className={`${archivo.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: animationFlagScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll enabled />
        <CustomCursor />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": business.url + "/#organization",
            name: business.name,
            url: business.url,
            email: business.email,
            telephone: "+17278702818",
            address: {
              "@type": "PostalAddress",
              name: "Mailing Address",
              streetAddress: business.street,
              addressLocality: "Harrisonville",
              addressRegion: "MO",
              postalCode: "64701",
              addressCountry: "US",
            },
          }}
        />
      </body>
    </html>
  );
}
