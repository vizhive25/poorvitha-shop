import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} Bangalore – Phones, Watches & Accessories`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" }, // every page names itself as the one official URL
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", title: site.name, description: site.description, images: [{ url: "/brand/logo.png", width: 900, height: 584, alt: site.name }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Shop details for Google. Opening days are not stated because only the hours are known; add them once confirmed.
  const gst = site.gstin.replace(/^GSTIN:\s*/i, "");
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Store", "@id": `${site.url}/#store`, name: site.name, url: site.url,
      image: `${site.url}/brand/logo.png`, logo: `${site.url}/brand/logo.png`,
      telephone: [site.phone, site.phone2], email: site.email, taxID: gst,
      address: { "@type": "PostalAddress", streetAddress: "No.15/2, 20th Cross, 5th Main Road, K.P Agrahara, Magadi Main Road", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560023", addressCountry: "IN" },
      hasMap: site.mapsUrl, sameAs: [site.instagram], areaServed: { "@type": "Country", name: "India" },
    },
    {
      "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-IN",
      potentialAction: { "@type": "SearchAction", target: `${site.url}/shop?q={search_term_string}`, "query-input": "required name=search_term_string" },
    },
  ];
  return (
    <html lang="en-IN">
      <body className={`${geist.variable} bg-slate-50 font-sans text-slate-900 antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
