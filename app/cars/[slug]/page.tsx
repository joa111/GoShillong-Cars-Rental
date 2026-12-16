import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarGallery } from "@/components/CarGallery";
import { CarLeadImage } from "@/components/CarLeadImage";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  getAllSlugs,
  getCarBySlug,
  getCarBySlugOrThrow,
  getCars,
} from "@/lib/cars";
import { copy } from "@/lib/copy";
import { formatDailyRate } from "@/lib/format";
import {
  buildBreadcrumbJsonLd,
  buildCarMetaDescription,
  buildCarProductJsonLd,
  buildPageMetadata,
  isPlaceholderSlug,
} from "@/lib/seo";
import { site } from "@/lib/site";
import { CAR_CATEGORY_LABELS, type Car } from "@/types/car";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  if (slugs.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCarBySlug(slug);

  if (!car) {
    return {
      title: copy.meta.cars.title,
      robots: { index: false, follow: false },
    };
  }

  const isPlaceholder = isPlaceholderSlug(car.slug);
  const title = `${car.name} Rental in Shillong | ${site.shortName}`;

  return buildPageMetadata({
    title,
    description: buildCarMetaDescription(car),
    path: `/cars/${car.slug}`,
    robots: isPlaceholder
      ? {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        }
      : undefined,
  });
}

function getOtherCars(allCars: Car[], currentSlug: string): Car[] {
  const currentIndex = allCars.findIndex((item) => item.slug === currentSlug);
  if (currentIndex === -1) {
    return allCars.filter((item) => item.slug !== currentSlug).slice(0, 2);
  }

  const rotated = [
    ...allCars.slice(currentIndex + 1),
    ...allCars.slice(0, currentIndex),
  ];
  return rotated.slice(0, 2);
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [car, allCars] = await Promise.all([
    getCarBySlugOrThrow(slug),
    getCars(),
  ]);

  if (!car) {
    notFound();
  }

  const isPlaceholder = isPlaceholderSlug(car.slug);
  const isDev = process.env.NODE_ENV === "development";
  const otherCars = getOtherCars(allCars, car.slug);
  const dailyRateLabel = formatDailyRate(car.dailyRate);

  return (
    <>
      {!isPlaceholder ? (
        <>
          <JsonLd
            data={buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Cars", path: "/cars" },
              { name: car.name, path: `/cars/${car.slug}` },
            ])}
          />
          <JsonLd data={buildCarProductJsonLd(car)} />
        </>
      ) : null}
      <Section surface="paper" spacing="compact">
        <Container>
          <div className="mb-4 md:mb-6">
            <Link
              href="/cars"
              className="link-slide text-14 font-medium text-ink"
            >
              Back to {copy.fleet.title.toLowerCase()}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
            <div className="min-w-0 md:col-span-7">
              <CarGallery carName={car.name} images={car.images} />
            </div>

            <div className="min-w-0 space-y-6 md:col-span-5 md:sticky md:top-28 md:self-start">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Label tone="rust">{CAR_CATEGORY_LABELS[car.category]}</Label>
                  {isDev && isPlaceholder ? (
                    <Label
                      tone="muted"
                      className="border border-rule bg-mist px-2 py-0.5"
                    >
                      Placeholder
                    </Label>
                  ) : null}
                </div>

                <h1 className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                  {car.name}
                </h1>

                <p className="max-w-[62ch] text-17 text-ink-2">{car.summary}</p>
              </div>

              <dl className="divide-y divide-rule border-t border-b border-rule">
                <div className="flex min-h-12 flex-wrap items-center justify-between gap-4 py-3">
                  <dt>
                    <Label tone="muted">Daily rate</Label>
                  </dt>
                  <dd>
                    <Label tone={car.dailyRate > 0 ? "rust" : "ink"}>
                      {dailyRateLabel}
                    </Label>
                  </dd>
                </div>

                {car.seats !== null ? (
                  <div className="flex min-h-12 flex-wrap items-center justify-between gap-4 py-3">
                    <dt>
                      <Label tone="muted">Seats</Label>
                    </dt>
                    <dd>
                      <Label tone="ink">{car.seats} seats</Label>
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div className="space-y-2 text-14 text-ink-2">
                <p>{copy.fleet.hourlyWeekly}</p>
                <p>{copy.fleet.datesNote}</p>
              </div>

              <WhatsAppButton
                carName={car.name}
                label={`Ask about the ${car.name} on WhatsApp`}
                fullWidth
              />
            </div>
          </div>

          {car.description ? (
            <div className="mt-12 border-t border-rule pt-8 md:mt-16 md:pt-10">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-4">
                  <Label as="h2" tone="muted">
                    Details
                  </Label>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[62ch] whitespace-pre-line text-17 text-ink">
                    {car.description}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </Container>
      </Section>

      {otherCars.length > 0 ? (
        <Section surface="mist" ruled aria-labelledby="other-cars-heading">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
              <div className="space-y-2">
                <Label tone="muted" className="block">
                  {copy.fleet.label}
                </Label>
                <h2
                  id="other-cars-heading"
                  className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
                >
                  Other cars
                </h2>
              </div>
              <Link
                href="/cars"
                className="link-slide text-14 font-medium text-ink"
              >
                See all cars
              </Link>
            </div>

            <ul className="divide-y divide-rule border-b border-rule">
              {otherCars.map((other) => {
                const otherImage = other.images[0] ?? null;

                return (
                  <li key={other.id} className="group relative py-6 md:py-8">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-8">
                      <div className="md:col-span-4">
                        <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
                          <CarLeadImage
                            carName={other.name}
                            src={otherImage?.url ?? null}
                            alt={otherImage?.alt ?? other.name}
                            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 33vw, 400px"
                          />
                        </div>
                      </div>

                      <div className="min-w-0 space-y-2 md:col-span-5">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <Label tone="muted">
                            {CAR_CATEGORY_LABELS[other.category]}
                          </Label>
                          {other.seats !== null ? (
                            <Label tone="muted">{other.seats} seats</Label>
                          ) : null}
                        </div>

                        <h3 className="font-display text-32 font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                          <Link
                            href={`/cars/${other.slug}`}
                            className="inline-flex min-h-11 items-center transition-colors duration-200 ease-sheet after:absolute after:inset-0 after:content-[''] group-hover:text-rust group-active:text-rust focus-visible:text-rust"
                          >
                            {other.name}
                          </Link>
                        </h3>

                        <p className="max-w-[62ch] text-17 text-ink-2">
                          {other.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:col-span-3 md:flex-col md:items-end md:text-right">
                        <Label tone={other.dailyRate > 0 ? "ink" : "muted"}>
                          {formatDailyRate(other.dailyRate)}
                        </Label>
                        <WhatsAppButton
                          carName={other.name}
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
          </Container>
        </Section>
      ) : null}

      {/* Mobile sticky bottom bar: inside <main> before <Footer />, so it never covers content or the footer */}
      <div className="sticky bottom-0 z-30 border-t border-rule bg-paper py-3 md:hidden">
        <Container className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <Label
              as="p"
              tone={car.dailyRate > 0 ? "rust" : "muted"}
              className="truncate"
            >
              {dailyRateLabel}
            </Label>
          </div>
          <WhatsAppButton
            carName={car.name}
            label="Ask on WhatsApp"
            showIcon={false}
            className="shrink-0 px-4"
          />
        </Container>
      </div>
    </>
  );
}
