import type { Metadata } from "next";
import Link from "next/link";
import { CarLeadImage } from "@/components/CarLeadImage";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { RetryButton } from "@/components/RetryButton";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCarsOrThrow } from "@/lib/cars";
import { isCarCategory } from "@/lib/cars-schema";
import { copy } from "@/lib/copy";
import { formatDailyRate } from "@/lib/format";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CAR_CATEGORIES, CAR_CATEGORY_LABELS } from "@/types/car";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.cars.title,
    description: copy.meta.cars.description,
    path: "/cars",
  });
}

export default async function CarsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  const rawCategory = resolved.category?.trim();
  const activeCategory =
    rawCategory && isCarCategory(rawCategory) ? rawCategory : undefined;

  let cars: Awaited<ReturnType<typeof getCarsOrThrow>> = [];
  let hasError = false;
  try {
    cars = await getCarsOrThrow(
      activeCategory ? { category: activeCategory } : undefined
    );
  } catch {
    hasError = true;
  }

  const isDev = process.env.NODE_ENV === "development";

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cars", path: "/cars" },
        ])}
      />
      <Section surface="paper" spacing="compact" aria-labelledby="cars-heading">
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-8">
            <Label tone="rust" className="block">
              {copy.fleet.label}
            </Label>
            <h1
              id="cars-heading"
              className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
            >
              {copy.fleet.title}
            </h1>
            <p className="max-w-[62ch] text-17 text-ink-2">{copy.fleet.intro}</p>
          </div>
          <div className="flex flex-col justify-end gap-1 md:col-span-4 md:items-end md:text-right">
            <p className="text-14 text-ink-2">{copy.contact.deliveryNote}</p>
            <p className="text-14 text-ink-2">{copy.fleet.datesNote}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-b border-rule py-1.5">
          <nav
            aria-label="Filter cars by category"
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            <Link
              href="/cars"
              aria-current={!activeCategory ? "page" : undefined}
              className={`link-nav text-14 font-medium ${
                !activeCategory ? "text-rust" : "text-ink"
              }`}
            >
              All cars
            </Link>
            {CAR_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <Link
                  key={category}
                  href={`/cars?category=${category}`}
                  aria-current={selected ? "page" : undefined}
                  className={`link-nav text-14 font-medium ${
                    selected ? "text-rust" : "text-ink"
                  }`}
                >
                  {CAR_CATEGORY_LABELS[category]}
                </Link>
              );
            })}
          </nav>

          {!hasError ? (
            <Label as="p" tone="muted" className="shrink-0 py-2">
              {`${cars.length} ${cars.length === 1 ? "car" : "cars"}`}
            </Label>
          ) : null}
        </div>

        {hasError ? (
          <div className="space-y-6 border-b border-rule py-10">
            <div className="space-y-2">
              <Label tone="rust" className="block">
                Fleet unavailable
              </Label>
              <p className="max-w-[62ch] text-17 text-ink-2">
                We could not load the fleet right now. Message us on WhatsApp
                and we will share what is available.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppButton
                label={copy.hero.primary}
                fullWidth
                className="sm:w-auto"
              />
              <RetryButton />
            </div>
          </div>
        ) : cars.length === 0 ? (
          <div className="space-y-6 border-b border-rule py-10">
            <p className="max-w-[62ch] text-17 text-ink-2">
              {activeCategory
                ? `No ${CAR_CATEGORY_LABELS[activeCategory]} cars are listed right now. ${copy.fleet.empty}`
                : copy.fleet.empty}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppButton
                label={copy.hero.primary}
                fullWidth
                className="sm:w-auto"
              />
              {activeCategory ? (
                <Link
                  href="/cars"
                  className="link-slide text-14 font-medium text-ink"
                >
                  Show all cars
                </Link>
              ) : null}
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-rule border-b border-rule">
            {cars.map((car, index) => {
              const leadImage = car.images[0] ?? null;
              const isPlaceholder = car.slug.startsWith("placeholder-");

              return (
                <li key={car.id} className="group relative py-8 md:py-10">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="md:col-span-5">
                      <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
                        <CarLeadImage
                          carName={car.name}
                          src={leadImage?.url ?? null}
                          alt={leadImage?.alt ?? car.name}
                          sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 41vw, 510px"
                          preload={index === 0}
                          fetchPriority={index === 0 ? "high" : undefined}
                        />
                      </div>
                    </div>

                    <Reveal
                      delayMs={Math.min(index, 3) * 40}
                      className="min-w-0 space-y-4 md:col-span-7"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <Label tone="muted">
                            {CAR_CATEGORY_LABELS[car.category]}
                          </Label>
                          {car.seats !== null ? (
                            <Label tone="muted">{car.seats} seats</Label>
                          ) : null}
                          {isDev && isPlaceholder ? (
                            <Label
                              tone="muted"
                              className="border border-rule bg-mist px-2 py-0.5"
                            >
                              Placeholder
                            </Label>
                          ) : null}
                        </div>

                        <h2 className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                          <Link
                            href={`/cars/${car.slug}`}
                            className="inline-flex min-h-11 items-center transition-colors duration-200 ease-sheet after:absolute after:inset-0 after:content-[''] group-hover:text-rust group-active:text-rust focus-visible:text-rust"
                          >
                            {car.name}
                          </Link>
                        </h2>

                        <p className="max-w-[62ch] text-17 text-ink-2">
                          {car.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-rule pt-4">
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
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </Section>
    </>
  );
}
