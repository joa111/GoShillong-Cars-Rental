import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import { routes } from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.routes.title,
    description: copy.meta.routes.description,
    path: "/routes",
  });
}

type CategoryLink = {
  href: string;
  label: string;
};

const ROUTE_CATEGORY_LINKS: Record<string, readonly CategoryLink[]> = {
  cherrapunji: [
    { href: "/cars?category=suv", label: "See SUVs" },
    { href: "/cars?category=4x4", label: "See 4x4s" },
  ],
  dawki: [
    { href: "/cars?category=suv", label: "See SUVs" },
    { href: "/cars?category=4x4", label: "See 4x4s" },
  ],
};

function getRouteCarLinks(slug: string): readonly CategoryLink[] {
  return ROUTE_CATEGORY_LINKS[slug] ?? [{ href: "/cars", label: "See all cars" }];
}

export default function RoutesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Routes", path: "/routes" },
        ])}
      />
      <Section surface="paper" spacing="compact" aria-labelledby="routes-page-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end md:gap-8">
            <div className="space-y-4 md:col-span-7">
              <Label tone="rust" className="block">
                {copy.routes.label}
              </Label>
              <h1
                id="routes-page-heading"
                className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
              >
                {copy.routes.title}
              </h1>
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.routes.intro}
              </p>
            </div>

            <nav
              aria-label="Destinations on this sheet"
              className="md:col-span-5"
            >
              <ol className="divide-y divide-rule border-t border-b border-rule">
                {routes.map((route, index) => (
                  <li key={route.slug}>
                    <a
                      href={`#${route.slug}`}
                      className="group flex min-h-12 items-baseline justify-between gap-4 py-2 text-14 font-medium text-ink transition-colors duration-200 ease-sheet hover:text-rust focus-visible:text-rust"
                    >
                      <span className="underline decoration-rule underline-offset-4 transition-colors duration-200 ease-sheet group-hover:decoration-rust group-focus-visible:decoration-rust">
                        {route.name}
                      </span>
                      <Label aria-hidden tone="muted" className="group-hover:text-rust">
                        {String(index + 1).padStart(2, "0")}
                      </Label>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </Container>
      </Section>

      <Section surface="mist" ruled aria-label="Destination details">
        <Container>
          <div className="divide-y divide-rule border-t border-b border-rule">
            {routes.map((route, index) => {
              const carLinks = getRouteCarLinks(route.slug);
              const numberLabel = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={route.slug}
                  id={route.slug}
                  className="scroll-mt-28 py-8 md:py-12"
                >
                  <Reveal delayMs={Math.min(index, 3) * 40}>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                      <div className="space-y-4 md:col-span-5">
                        <div className="space-y-2">
                          <Label tone="ink" className="block">
                            {numberLabel}
                          </Label>
                          <h2 className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                            {route.name}
                          </h2>
                        </div>

                        <dl className="grid grid-cols-2 gap-4 border-t border-rule pt-4">
                          <div className="space-y-1">
                            <dt>
                              <Label tone="muted">Distance</Label>
                            </dt>
                            <dd className="font-mono text-14 text-ink">
                              {route.distance}
                            </dd>
                          </div>
                          <div className="space-y-1">
                            <dt>
                              <Label tone="muted">Drive time</Label>
                            </dt>
                            <dd className="font-mono text-14 text-ink">
                              {route.time}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-col justify-between gap-6 md:col-span-7">
                        <p className="max-w-[62ch] text-17 text-ink">
                          {route.note}
                        </p>

                        <div className="flex flex-col gap-4 border-t border-rule pt-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="space-y-1">
                            <Label tone="muted" className="block">
                              Suggested car
                            </Label>
                            <p className="text-17 font-medium text-ink">
                              {route.carType}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            {carLinks.map((carLink) => (
                              <Link
                                key={carLink.href}
                                href={carLink.href}
                                className="link-slide text-14 font-medium text-ink"
                              >
                                {carLink.label}
                                <span className="sr-only">
                                  {" "}
                                  for {route.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section
        surface="pine"
        spacing="compact"
        ruled
        aria-labelledby="routes-closing-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-7">
              <h2
                id="routes-closing-heading"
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
              <Link
                href="/cars"
                className="link-slide self-start text-14 font-medium text-paper sm:self-auto"
              >
                {copy.hero.secondary}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
