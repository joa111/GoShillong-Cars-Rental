import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { FleetIndex } from "@/components/FleetIndex";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCars } from "@/lib/cars";
import { copy } from "@/lib/copy";
import { reviews } from "@/lib/reviews";
import { buildAutoRentalJsonLd, buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { beforeYouCome } from "@/lib/terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.home.title,
    description: copy.meta.home.description,
    path: "/",
  });
}

function MapPinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default async function HomePage() {
  const cars = await getCars();
  const pickupLine = site.address ?? copy.closing.pickupPending;

  return (
    <>
      <JsonLd data={buildAutoRentalJsonLd()} />
      <div className="relative grid grid-cols-1 overflow-x-clip bg-paper">
        {/* Decorative map layer (desktop >= 1024px only; never loaded below 1024px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 col-start-1 row-start-1 hidden self-stretch lg:block"
        >
          <div className="absolute inset-x-0 top-0 bottom-[-160px]">
            <picture className="block h-full w-full">
              <source
                media="(min-width: 1024px)"
                srcSet="/brand/hero-desktop.webp"
                width={1920}
                height={1072}
              />
              <img
                src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                alt=""
                width={1920}
                height={1072}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="hero-map-mask block h-full w-full object-cover object-[46%_center]"
              />
            </picture>

            {/* Desktop route trail continuing past the faded contours to end near "The cars" */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-full max-w-site px-6">
              <div className="relative h-[220px] w-full">
                <svg
                  viewBox="0 0 1232 230"
                  fill="none"
                  preserveAspectRatio="xMidYMax meet"
                  className="absolute inset-x-0 bottom-0 h-[220px] w-full"
                >
                  <defs>
                    <linearGradient
                      id="route-trail-desktop"
                      x1="820"
                      y1="14"
                      x2="305"
                      y2="136"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#B5482A" stopOpacity="0" />
                      <stop offset="22%" stopColor="#B5482A" stopOpacity="0.45" />
                      <stop offset="70%" stopColor="#B5482A" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#B5482A" stopOpacity="0.48" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 820 14 C 725 46 610 54 490 70 C 405 82 348 102 305 136"
                    stroke="url(#route-trail-desktop)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="305"
                    cy="136"
                    r="3.75"
                    fill="#B5482A"
                    fillOpacity="0.55"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 1. HERO — single column below 1024px; desktop split with map artwork at >= 1024px */}
        <section
          aria-labelledby="hero-heading"
          className="relative z-10 col-start-1 row-start-1 pb-0 text-ink lg:pb-6"
        >
          <Container className="w-full pt-8 lg:pt-10 xl:pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-6">
              <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:space-y-4">
                <h1
                  id="hero-heading"
                  className="hero-headline font-display font-normal leading-[1.02] tracking-[-0.02em] text-ink"
                >
                  {copy.hero.title}
                </h1>
                <p className="mt-4 max-w-[54ch] text-17 text-ink-2 lg:mt-0">
                  {copy.hero.body}
                </p>
                <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-5 lg:gap-y-2 lg:pt-2">
                  <span
                    data-hero-cta
                    className="block w-full lg:inline-flex lg:w-auto"
                  >
                    <WhatsAppButton
                      label={copy.hero.primary}
                      fullWidth
                      className="lg:w-auto"
                    />
                  </span>
                  <Link
                    href="/cars"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-button border border-ink bg-paper px-5 py-3 text-14 font-medium leading-none text-ink transition-colors duration-200 ease-sheet hover:bg-ink hover:text-paper active:border-pine active:bg-pine active:text-paper lg:hidden"
                  >
                    {copy.hero.secondary}
                  </Link>
                  <span className="hidden lg:inline-flex">
                    <Link
                      href="/cars"
                      className="link-slide text-14 font-medium text-ink"
                    >
                      {copy.hero.secondary}
                    </Link>
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-b border-rule py-6 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-6 lg:border-b-0 lg:py-0 lg:pt-3.5">
                <div className="lg:hidden">
                  <p className="text-14 font-medium leading-[1.4] text-ink">
                    Centre Nongrim Hills, Shillong
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.45] text-ink-2">
                    Opposite church, near SBI ATM, Nongrimbah, 793014
                  </p>
                  {site.mapsUrl ? (
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-prose mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink"
                    >
                      <MapPinIcon />
                      <span>Find our office on Google Maps</span>
                    </a>
                  ) : null}
                </div>
                <div className="hidden space-y-1 lg:block">
                  <p className="text-[13px] leading-[1.4] text-ink-2">
                    {pickupLine}
                  </p>
                  {site.mapsUrl ? (
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-prose inline-flex items-center gap-1.5 py-0.5 text-[13px] font-medium text-ink"
                    >
                      <MapPinIcon />
                      <span>Find our office on Google Maps</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. FLEET INDEX — sticky left heading/preview + ruled car rows; transparent so spilled map shows behind */}
        <Section
          surface="paper"
          transparent
          spacing="none"
          aria-labelledby="fleet-heading"
          className="relative z-10 col-start-1 row-start-2 pt-10 pb-section lg:pt-12"
        >
          <Container>
            <FleetIndex cars={cars} />
          </Container>
        </Section>
      </div>

      {/* 3. HOW IT WORKS — split layout with sticky headline + large mono numeral steps */}
      <Section surface="mist" aria-labelledby="how-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
            <div className="space-y-4 md:col-span-5 md:sticky md:top-28 md:self-start">
              <Label tone="muted" className="block">
                {copy.how.label}
              </Label>
              <h2
                id="how-heading"
                className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                {copy.how.title}
              </h2>
              <div className="pt-1">
                <Link
                  href="/how-it-works"
                  className="link-slide text-14 font-medium text-ink"
                >
                  Pick-up and return details
                </Link>
              </div>
            </div>

            <ol className="divide-y divide-rule border-t border-b border-rule md:col-span-7">
              {copy.how.steps.map((step, index) => (
                <li key={step.title} className="py-6 md:py-8">
                  <Reveal delayMs={Math.min(index, 3) * 50}>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <div className="sm:col-span-3">
                        <span className="font-mono text-32 lg:text-48 font-normal leading-none tracking-[-0.02em] text-rust">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="space-y-2 sm:col-span-9">
                        <h3 className="font-display text-22 lg:text-32 font-normal leading-[1.12] tracking-[-0.01em] text-ink">
                          {step.title}
                        </h3>
                        <p className="max-w-[62ch] text-17 text-ink-2">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* 5. BEFORE YOU COME — two-column ruled checklist matrix + terms link */}
      <Section surface="paper" ruled aria-labelledby="before-heading">
        <Container>
          <div className="flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Label tone="rust" className="block">
                {copy.before.label}
              </Label>
              <h2
                id="before-heading"
                className="mt-3 font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                {copy.before.title}
              </h2>
            </div>
            <Link
              href="/self-drive-car-rental-meghalaya"
              className="link-slide self-start text-14 font-medium text-ink md:self-auto"
            >
              Self-drive car rental in Meghalaya
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <ul className="contents">
              {beforeYouCome.map((item, index) => (
                <li
                  key={item}
                  className="border-b border-rule py-5 md:py-6 md:odd:pr-8 md:even:border-l md:even:pl-8"
                >
                  <Reveal
                    delayMs={Math.min(index, 4) * 40}
                    className="flex items-baseline gap-4"
                  >
                    <Label tone="rust" className="shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </Label>
                    <span className="text-17 text-ink">{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule py-5 md:border-l md:py-6 md:pl-8">
              <span className="text-14 text-ink-2">{copy.fleet.datesNote}</span>
              <Link
                href="/rental-terms-faq"
                className="link-slide text-14 font-medium text-ink"
              >
                {copy.before.linkText}
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. REVIEWS — hidden when empty */}
      {reviews.length === 0 ? null : (
        <Section surface="paper" ruled aria-labelledby="reviews-heading">
          <Container>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-8 md:col-start-3">
                <h2
                  id="reviews-heading"
                  className="mb-8 font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
                >
                  {copy.reviews.title}
                </h2>

                <ul className="divide-y divide-rule border-t border-b border-rule">
                  {reviews.map((review, index) => (
                    <li key={`${review.name}-${index}`} className="py-8">
                      <Reveal delayMs={Math.min(index, 3) * 50}>
                        <figure className="space-y-4">
                          <blockquote className="font-display text-22 lg:text-32 font-normal leading-[1.2] tracking-[-0.01em] text-ink">
                            {review.text}
                          </blockquote>
                          <figcaption className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <span className="text-14 font-medium text-ink">
                              {review.name}
                            </span>
                            <Label tone="muted">{review.source}</Label>
                          </figcaption>
                        </figure>
                      </Reveal>
                    </li>
                  ))}
                </ul>

                {site.mapsUrl ? (
                  <div className="mt-6">
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-slide text-14 font-medium text-ink"
                    >
                      {copy.reviews.linkText}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* 7. CLOSING BAND — full-width typographic statement + action & contact rule */}
      <Section surface="mist" ruled aria-labelledby="closing-heading">
        <Container>
          <div className="max-w-4xl space-y-4">
            <h2
              id="closing-heading"
              className="font-display text-72 lg:text-112 font-normal leading-[1.02] tracking-[-0.02em] text-ink"
            >
              {copy.closing.title}
            </h2>
            <p className="max-w-[54ch] text-17 text-ink-2">
              {copy.closing.body}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-8 md:mt-12 md:grid-cols-12 md:items-start md:gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 md:col-span-6">
              <WhatsAppButton
                label={copy.closing.primary}
                fullWidth
                className="sm:w-auto"
              />
              <a
                href={`tel:${site.phone}`}
                className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
              >
                {copy.closing.call}
              </a>
              {site.mapsUrl ? (
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
                >
                  {copy.closing.directions}
                </a>
              ) : null}
            </div>

            <dl className="grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2 md:col-span-6 md:border-t-0 md:pt-0">
              <div className="space-y-1">
                <dt>
                  <Label tone="muted">Hours</Label>
                </dt>
                <dd className="text-17 text-ink">{site.hoursLabel}</dd>
              </div>
              <div className="space-y-1">
                <dt>
                  <Label tone="muted">Pick-up</Label>
                </dt>
                <dd className="text-17 text-ink">{pickupLine}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>
    </>
  );
}
