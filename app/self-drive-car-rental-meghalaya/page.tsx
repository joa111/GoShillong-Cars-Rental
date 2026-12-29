import type { Metadata } from "next";
import Link from "next/link";
import { CarLeadImage } from "@/components/CarLeadImage";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCars } from "@/lib/cars";
import { copy } from "@/lib/copy";
import { formatDailyRate } from "@/lib/format";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { terms, type Term } from "@/lib/terms";
import { CAR_CATEGORY_LABELS } from "@/types/car";

const MEGHALAYA_TERM_IDS = [
  "delivery",
  "outside",
  "distance",
  "fuel",
  "deposit",
  "age",
  "documents",
] as const;

function getTermById(id: string): Term {
  const match = terms.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing expected rental term: ${id}`);
  }
  return match;
}

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.meghalaya.title,
    description: copy.meta.meghalaya.description,
    path: "/self-drive-car-rental-meghalaya",
  });
}

export default async function MeghalayaRentalPage() {
  const cars = await getCars();
  const stateTerms = MEGHALAYA_TERM_IDS.map(getTermById);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: "Self-drive car rental in Meghalaya",
            path: "/self-drive-car-rental-meghalaya",
          },
        ])}
      />

      <Section
        surface="paper"
        spacing="compact"
        aria-labelledby="meghalaya-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="space-y-4 md:col-span-8">
              <Label tone="rust" className="block">
                {site.serviceArea} · {site.hoursLabel}
              </Label>
              <h1
                id="meghalaya-heading"
                className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
              >
                Self-drive car rental in Meghalaya
              </h1>
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.hero.body}
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <WhatsAppButton
                label={copy.closing.primary}
                fullWidth
                className="md:w-auto"
              />
              <Link
                href="/cars"
                className="link-slide self-start text-14 font-medium text-ink md:self-end"
              >
                {copy.hero.secondary}
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        surface="mist"
        ruled
        aria-labelledby="meghalaya-terms-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
            <div className="space-y-4 md:col-span-4 md:sticky md:top-28 md:self-start">
              <Label tone="ink" className="block">
                Rental rules
              </Label>
              <h2
                id="meghalaya-terms-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                Across Meghalaya
              </h2>
              <p className="max-w-[54ch] text-17 text-ink-2">
                {copy.fleet.datesNote}
              </p>
              <div className="pt-1">
                <Link
                  href="/rental-terms-faq"
                  className="link-slide text-14 font-medium text-ink"
                >
                  {copy.before.linkText}
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-rule border-t border-b border-rule md:col-span-8">
              {stateTerms.map((term, index) => (
                <div
                  key={term.id}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 md:py-6"
                >
                  <dt className="flex items-baseline gap-3 sm:col-span-4">
                    <Label tone="rust" className="shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </Label>
                    <span className="font-display text-22 font-normal leading-[1.15] text-ink">
                      {term.title}
                    </span>
                  </dt>
                  <dd className="max-w-[62ch] text-17 text-ink-2 sm:col-span-8">
                    {term.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section
        surface="paper"
        ruled
        aria-labelledby="meghalaya-fleet-heading"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
            <div className="space-y-2">
              <Label tone="muted" className="block">
                {copy.fleet.label}
              </Label>
              <h2
                id="meghalaya-fleet-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                {copy.fleet.title}
              </h2>
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.fleet.intro}
              </p>
            </div>
            <Link
              href="/cars"
              className="link-slide text-14 font-medium text-ink"
            >
              See all cars
            </Link>
          </div>

          {cars.length === 0 ? (
            <div className="space-y-6 border-b border-rule py-10">
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.fleet.empty}
              </p>
              <WhatsAppButton
                label={copy.hero.primary}
                fullWidth
                className="sm:w-auto"
              />
            </div>
          ) : (
            <ul className="divide-y divide-rule border-b border-rule">
              {cars.map((car, index) => {
                const leadImage = car.images[0] ?? null;

                return (
                  <li key={car.id} className="group relative py-6 md:py-8">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-8">
                      <div className="md:col-span-4">
                        <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
                          <CarLeadImage
                            carName={car.name}
                            src={leadImage?.url ?? null}
                            alt={`${car.name} self-drive rental in Shillong`}
                            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 33vw, 400px"
                            loading="lazy"
                          />
                        </div>
                      </div>

                      <Reveal
                        delayMs={Math.min(index, 3) * 40}
                        className="min-w-0 space-y-2 md:col-span-5"
                      >
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <Label tone="muted">
                            {CAR_CATEGORY_LABELS[car.category]}
                          </Label>
                          {car.seats !== null ? (
                            <Label tone="muted">{car.seats} seats</Label>
                          ) : null}
                        </div>

                        <h3 className="font-display text-32 font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                          <Link
                            href={`/cars/${car.slug}`}
                            className="inline-flex min-h-11 items-center transition-colors duration-200 ease-sheet after:absolute after:inset-0 after:content-[''] group-hover:text-rust group-active:text-rust focus-visible:text-rust"
                          >
                            {car.name}
                          </Link>
                        </h3>

                        <p className="max-w-[62ch] text-17 text-ink-2">
                          {car.summary}
                        </p>
                      </Reveal>

                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:col-span-3 md:flex-col md:items-end md:text-right">
                        <Label tone={car.dailyRate > 0 ? "rust" : "muted"}>
                          {formatDailyRate(car.dailyRate)}
                        </Label>
                        <WhatsAppButton
                          carName={car.name}
                          label="Ask on WhatsApp"
                          variant="secondary"
                          showIcon={false}
                          className="relative z-10"
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </Section>

      <Section
        surface="pine"
        spacing="compact"
        ruled
        aria-labelledby="meghalaya-closing-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-7">
              <h2
                id="meghalaya-closing-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-paper"
              >
                {copy.closing.title}
              </h2>
              <p className="max-w-[62ch] text-17 text-mist">
                {copy.closing.body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 md:col-span-5 md:justify-end">
              <WhatsAppButton
                label={copy.closing.primary}
                onDark
                fullWidth
                className="sm:w-auto"
              />
              <a
                href={`tel:${site.phone}`}
                className="link-slide self-start text-14 font-medium text-paper sm:self-auto"
              >
                {copy.closing.call}
              </a>
              <Link
                href="/how-it-works"
                className="link-slide self-start text-14 font-medium text-paper sm:self-auto"
              >
                How it works
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
