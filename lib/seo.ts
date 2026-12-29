import type { Metadata } from "next";
import { site } from "@/lib/site";
import { CAR_CATEGORY_LABELS, type Car } from "@/types/car";

export function getSiteUrl(): string | null {
  return site.url ? site.url.replace(/\/+$/, "") : null;
}

export function isPlaceholderSlug(slug: string): boolean {
  return slug.trim().startsWith("placeholder-");
}

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  robots?: Metadata["robots"];
  openGraphTitle?: string;
  openGraphDescription?: string;
};

/**
 * Build consistent Next.js Metadata with canonical URL, en_IN Open Graph, and Twitter card.
 * Leaves openGraph.images / twitter.images unset so route-level opengraph-image/twitter-image files apply.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  robots,
  openGraphTitle,
  openGraphDescription,
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const ogTitle = openGraphTitle ?? title;
  const ogDescription = openGraphDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: normalizedPath,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
    },
    ...(robots ? { robots } : {}),
  };
}

export function buildCarMetaDescription(car: Car): string {
  const cleanSummary = car.summary.trim().replace(/[.]+$/, "");
  if (car.dailyRate > 0) {
    return `${cleanSummary}. Self-drive rental at ₹${car.dailyRate.toLocaleString("en-IN")} per day from ${site.name} in Shillong, Meghalaya — book on WhatsApp.`;
  }
  return `${cleanSummary}. Self-drive car rental from ${site.name} in Shillong, Meghalaya — message us on WhatsApp for rates and dates.`;
}

export function buildAutoRentalJsonLd() {
  const baseUrl = getSiteUrl();
  if (!baseUrl) {
    return null;
  }

  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressRegion: site.region,
    addressCountry: site.country,
  };
  if (site.streetAddress) {
    address.streetAddress = site.streetAddress;
  } else if (site.address) {
    address.streetAddress = site.address;
  }
  if (site.postalCode) {
    address.postalCode = site.postalCode;
  }

  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": `${baseUrl}/#business`,
    name: site.name,
    url: `${baseUrl}/`,
    logo: `${baseUrl}/icon-512.png`,
    image: `${baseUrl}/opengraph-image.png`,
    telephone: site.phone,
    email: site.email,
    openingHours: "Mo-Su 00:00-23:59",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.serviceArea,
    },
    address,
    ...(site.latitude != null && site.longitude != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: site.latitude,
            longitude: site.longitude,
          },
        }
      : {}),
    ...(site.mapsUrl ? { hasMap: site.mapsUrl } : {}),
    ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  };
}

/**
 * Build Product JSON-LD with an INR daily Offer.
 * Returns null for placeholder slugs or cars without a positive daily rate.
 */
export function buildCarProductJsonLd(car: Car) {
  if (isPlaceholderSlug(car.slug) || car.dailyRate <= 0) {
    return null;
  }

  const baseUrl = getSiteUrl();
  if (!baseUrl) {
    return null;
  }
  const carUrl = `${baseUrl}/cars/${car.slug}`;
  const images =
    car.images.length > 0
      ? car.images.map((image) => image.url)
      : [`${baseUrl}/cars/${car.slug}/opengraph-image`];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: car.name,
    description: car.summary,
    category: CAR_CATEGORY_LABELS[car.category],
    brand: {
      "@type": "Brand",
      name: car.make,
    },
    model: car.model,
    url: carUrl,
    image: images,
    offers: {
      "@type": "Offer",
      price: car.dailyRate,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: carUrl,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: car.dailyRate,
        priceCurrency: "INR",
        unitCode: "DAY",
        unitText: "day",
      },
      seller: {
        "@type": "AutoRental",
        "@id": `${baseUrl}/#business`,
        name: site.name,
        url: `${baseUrl}/`,
      },
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  const baseUrl = getSiteUrl();
  if (!baseUrl) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalized = item.path.startsWith("/") ? item.path : `/${item.path}`;
      const url = normalized === "/" ? `${baseUrl}/` : `${baseUrl}${normalized}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: url,
      };
    }),
  };
}

export type FaqEntry = {
  question: string;
  answer: string;
};

export function buildFaqJsonLd(entries: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}
