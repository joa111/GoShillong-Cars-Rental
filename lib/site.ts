const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
const vercelProdHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ?? "";

const resolvedSiteUrl =
  rawSiteUrl && !rawSiteUrl.includes("example.com")
    ? rawSiteUrl
    : vercelProdHost
      ? `https://${vercelProdHost}`
      : "https://goshillongcarrental.com";

// Anything set to null must be hidden in the UI, never rendered as a dead link.
export const site = {
    name: "GoShillong Cars Rental",
    shortName: "GoShillong",
    url: resolvedSiteUrl as string | null,
    phone: "+918732072004",
    phoneDisplay: "+91 87320 72004",
    whatsapp: "918732072004",
    email: "travelmeg4@gmail.com",
    instagram: null as string | null,
    mapsUrl: "https://maps.app.goo.gl/SPhL7a5BstXqeFD26" as string | null,
    address: "Centre Nongrim Hills, opposite church, near SBI ATM, Nongrimbah, Shillong, Meghalaya 793014" as string | null,
    streetAddress: "Centre Nongrim Hills, opposite church, near SBI ATM, Nongrimbah",
    postalCode: "793014",
    latitude: 25.5664248,
    longitude: 91.9055713,
    hoursLabel: "Open 24 hours, every day",
    serviceArea: "Meghalaya",
    locality: "Shillong",
    region: "Meghalaya",
    country: "IN",
} as const;
