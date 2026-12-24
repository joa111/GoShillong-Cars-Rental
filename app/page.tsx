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
import { routes } from "@/lib/routes";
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

export default async function HomePage() {
  const cars = await getCars();
  const pickupLine = site.address ?? copy.closing.pickupPending;
  const deliveryLine = `Delivery within ${site.serviceArea}`;

  return (
    <>
      <JsonLd data={buildAutoRentalJsonLd()} />
      {/* 1. HERO — real HTML copy in clear zone; <picture> swaps mobile and desktop WebP artwork */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-rule bg-paper pt-5 pb-0 text-ink md:flex md:min-h-[55.82vw] md:items-center md:py-8"
      >
        <Container className="relative z-10 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-6">
            <div className="space-y-3 md:col-span-6 md:col-start-1 md:row-start-1 md:space-y-5 lg:col-span-5">
              <Label tone="rust" className="block">
                {copy.hero.label}
              </Label>
              <h1
                id="hero-heading"
                className="font-display text-72 xl:text-112 font-normal leading-[1.02] tracking-[-0.02em] text-ink"
              >
                {copy.hero.title}
              </h1>
              <p className="max-w-[54ch] text-17 text-ink-2">
                {copy.hero.body}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 md:pt-2">
                <WhatsAppButton label={copy.hero.primary} />
                <Link
                  href="/cars"
                  className="link-slide text-14 font-medium text-ink"
                >
                  {copy.hero.secondary}
                </Link>
              </div>
            </div>

            <div className="mt-6 border-t border-rule pt-4 md:col-span-6 md:col-start-1 md:row-start-2 md:mt-8 md:self-end lg:col-span-5">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4 md:grid-cols-1 lg:flex lg:flex-wrap lg:items-baseline lg:justify-between lg:gap-x-5">
                <li>
                  <Label tone="muted">{pickupLine}</Label>
                </li>
                <li>
                  <Label tone="muted">{site.hoursLabel}</Label>
                </li>
                <li>
                  <Label tone="muted">{deliveryLine}</Label>
                </li>
              </ul>
            </div>
          </div>
        </Container>

        <div className="mt-4 w-full md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:z-0 md:mt-0">
          <picture className="block w-full">
            <source
              media="(min-width: 768px)"
              srcSet="/brand/hero-desktop.webp"
              width={1920}
              height={1072}
            />
            <img
              src="/brand/hero-mobile.webp"
              alt=""
              width={1080}
              height={956}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="block h-auto w-full"
            />
          </picture>
        </div>
      </section>

      {/* 2. FLEET INDEX — sticky left heading/preview + ruled car rows */}
      <Section
        surface="paper"
        aria-labelledby="fleet-heading"
      >
        <Container>
          <FleetIndex cars={cars} />
        </Container>
      </Section>

      {/* 3. ROUTES — full-width dark pine band with horizontal ruled route sheet */}
      <Section surface="pine" aria-labelledby="routes-heading">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[58ch] space-y-3">
              <Label tone="on-dark" className="block">
                {copy.routes.label}
              </Label>
              <h2
                id="routes-heading"
                className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-paper"
              >
                {copy.routes.title}
              </h2>
              <p className="text-17 text-mist">{copy.routes.intro}</p>
            </div>

            <Link
              href="/routes"
              className="link-slide self-start text-14 font-medium text-paper md:self-end"
            >
              Route guide
            </Link>
          </div>

          <ul className="mt-8 divide-y divide-rule-dark border-t border-b border-rule-dark lg:hidden">
            {routes.map((route, index) => (
              <li key={route.slug} className="py-5">
                <Reveal
                  delayMs={Math.min(index, 3) * 40}
                  className="space-y-2"
                >
                  <h3 className="font-display text-32 font-normal leading-[1.1] tracking-[-0.02em] text-paper">
                    {route.name}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <Label tone="on-dark">{route.distance}</Label>
                    <Label tone="on-dark">{route.time}</Label>
                  </div>
                  <p className="text-17 text-mist">{route.note}</p>
                  <Label tone="on-dark" className="block pt-1">
                    {route.carType}
                  </Label>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-10 hidden lg:block">
            <table className="w-full border-collapse border-t border-b border-rule-dark text-left">
              <thead className="border-b border-rule-dark">
                <tr>
                  <th scope="col" className="py-3 pr-6 font-normal">
                    <Label tone="on-dark">Route</Label>
                  </th>
                  <th scope="col" className="py-3 pr-6 font-normal">
                    <Label tone="on-dark">Distance</Label>
                  </th>
                  <th scope="col" className="py-3 pr-6 font-normal">
                    <Label tone="on-dark">Time</Label>
                  </th>
                  <th scope="col" className="py-3 pr-6 font-normal">
                    <Label tone="on-dark">Notes</Label>
                  </th>
                  <th scope="col" className="py-3 font-normal text-right">
                    <Label tone="on-dark">Car</Label>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule-dark">
                {routes.map((route) => (
                  <tr key={route.slug} className="align-baseline">
                    <td className="py-5 pr-6 font-display text-22 lg:text-32 font-normal leading-[1.15] tracking-[-0.01em] text-paper">
                      {route.name}
                    </td>
                    <td className="py-5 pr-6 whitespace-nowrap">
                      <Label tone="on-dark">{route.distance}</Label>
                    </td>
                    <td className="py-5 pr-6 whitespace-nowrap">
                      <Label tone="on-dark">{route.time}</Label>
                    </td>
                    <td className="max-w-[38ch] py-5 pr-6 text-17 text-mist">
                      {route.note}
                    </td>
                    <td className="min-w-[13rem] py-5 text-right">
                      <Label tone="on-dark">{route.carType}</Label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 4. HOW IT WORKS — split layout with sticky headline + large mono numeral steps */}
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
          <div className="border-b border-rule pb-6">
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
