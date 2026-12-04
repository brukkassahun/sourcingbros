import type { Metadata } from "next";
import { SEO } from "@/lib/seo";

export const metadata: Metadata = {
  title: SEO.pages.contact.title,
  description: SEO.pages.contact.description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: SEO.pages.contact.title,
    description: SEO.pages.contact.description,
    url: `${SEO.organization.url}/contact`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact SourcingBros — Free China Sourcing Quote",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.pages.contact.title,
    description: SEO.pages.contact.description,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
