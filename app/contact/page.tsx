import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import {
  buildAutoRentalJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { site } from "@/lib/site";
import { beforeYouCome } from "@/lib/terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.contact.title,
    description: copy.meta.contact.description,
    path: "/contact",
  });
}

export default function ContactPage() {
  const addressLine = site.address ?? copy.closing.pickupPending;

  return (
    <>
      <JsonLd data={buildAutoRentalJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Section surface="paper" spacing="compact" aria-labelledby="contact-page-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="space-y-8 md:col-span-6">
              <div className="space-y-4">
                <Label tone="rust" className="block">
                  {site.hoursLabel}
                </Label>
                <h1
                  id="contact-page-heading"
                  className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
                >
                  {copy.contact.title}
                </h1>
                <p className="max-w-[54ch] text-17 text-ink-2">
                  {copy.contact.intro}
                </p>
              </div>

              <div className="space-y-5 border-t border-b border-rule py-6 md:py-8">
                <Label as="h2" tone="muted" className="block">
                  WhatsApp
                </Label>
                <p className="font-display text-32 lg:text-48 font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                  {site.phoneDisplay}
                </p>
                <WhatsAppButton
                  label={copy.closing.primary}
                  size="large"
                  fullWidth
                />
                <p className="text-14 text-ink-2">
                  {copy.fleet.datesNote}
                </p>
              </div>
            </div>

            <div className="md:col-span-6 md:self-start md:pt-2">
              <Label as="h2" tone="muted" className="mb-4 block">
                Phone, email &amp; base
              </Label>

              <dl className="divide-y divide-rule border-t border-b border-rule">
                <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt>
                    <Label tone="muted">Phone</Label>
                  </dt>
                  <dd>
                    <a
                      href={`tel:${site.phone}`}
                      className="link-prose inline-flex min-h-12 items-center text-17 font-medium text-ink"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt>
                    <Label tone="muted">Email</Label>
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="link-prose inline-flex min-h-12 items-center break-all text-17 font-medium text-ink"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>

                <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt>
                    <Label tone="muted">Hours</Label>
                  </dt>
                  <dd className="text-17 text-ink">{site.hoursLabel}</dd>
                </div>

                <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt className="shrink-0">
                    <Label tone="muted">Pick-up</Label>
                  </dt>
                  <dd className="text-17 text-ink sm:text-right">
                    {addressLine}
                  </dd>
                </div>

                <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt>
                    <Label tone="muted">Delivery</Label>
                  </dt>
                  <dd className="text-17 text-ink sm:text-right">
                    {copy.contact.deliveryNote}
                  </dd>
                </div>

                {site.mapsUrl ? (
                  <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt>
                      <Label tone="muted">Directions</Label>
                    </dt>
                    <dd>
                      <a
                        href={site.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-prose inline-flex min-h-12 items-center text-17 font-medium text-ink"
                      >
                        {copy.closing.directions}
                      </a>
                    </dd>
                  </div>
                ) : null}

                {site.instagram ? (
                  <div className="flex min-h-14 flex-col justify-center gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt>
                      <Label tone="muted">Instagram</Label>
                    </dt>
                    <dd>
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-prose inline-flex min-h-12 items-center text-17 font-medium text-ink"
                      >
                        Instagram
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="mist" spacing="compact" ruled aria-labelledby="contact-before-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <Label tone="ink" className="block">
                {copy.before.label}
              </Label>
              <h2
                id="contact-before-heading"
                className="font-display text-32 font-normal leading-[1.08] tracking-[-0.02em] text-ink"
              >
                {copy.before.title}
              </h2>
              <Link
                href="/rental-terms-faq"
                className="link-slide text-14 font-medium text-ink"
              >
                {copy.before.linkText}
              </Link>
            </div>

            <ul className="divide-y divide-rule border-t border-b border-rule md:col-span-7">
              {beforeYouCome.map((item, index) => (
                <li key={item} className="flex items-baseline gap-4 py-3.5">
                  <Label tone="muted" className="shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </Label>
                  <span className="text-17 text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
}
