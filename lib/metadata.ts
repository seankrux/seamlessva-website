import type { Metadata } from "next";
import { company } from "@/lib/site-data";

export const DEFAULT_SITE_DESCRIPTION =
  "Seamless VA helps founders and lean teams offload admin, bookkeeping, and growth operations with structured virtual assistant support.";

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
  const pageDescription = description.trim() || DEFAULT_SITE_DESCRIPTION;
  const openGraphTitle = title ? `${title} | ${company.name}` : defaultTitle;

  return {
    title: title ? title : { absolute: defaultTitle },
    description: pageDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: openGraphTitle,
      description: pageDescription,
      url: path,
      siteName: company.name,
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: pageDescription,
    },
  };
}
