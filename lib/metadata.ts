import type { Metadata } from "next";
import { company } from "@/lib/site-data";

const defaultTitle = `${company.name} | Operational support that keeps growth moving`;

type PageMetadataOptions = {
  description: string;
  path: string;
  title?: string;
};

export function createPageMetadata({
  description,
  path,
  title,
}: PageMetadataOptions): Metadata {
  const pageTitle = title?.trim();
  const openGraphTitle = pageTitle ? `${pageTitle} | ${company.name}` : defaultTitle;

  return {
    title: pageTitle || { absolute: defaultTitle },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: openGraphTitle,
      description,
      url: path,
      siteName: company.name,
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description,
    },
  };
}
