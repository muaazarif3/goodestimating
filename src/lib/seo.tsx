import Link from "next/link";
import type { Metadata } from "next";
import { business } from "@/content/business";
export const indexable = process.env.SITE_INDEXABLE === "true";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${business.url}${path}` },
    openGraph: {
      title,
      description,
      url: `${business.url}${path}`,
      siteName: business.name,
      locale: "en_US",
      type: "website",
    },
  };
}
export function JsonLd({ value }: { value: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Breadcrumbs({ label, path }: { label: string; path: string }) {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{label}</span>
      </nav>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: business.url + "/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: label,
              item: business.url + path,
            },
          ],
        }}
      />
    </>
  );
}
