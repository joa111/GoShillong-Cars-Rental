import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { copy } from "@/lib/copy";
import { navItems } from "@/lib/navigation";
import { site } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-paper text-ink">
      <Container className="py-12 md:py-16">
        {/* Top ruled identity row */}
        <div className="flex flex-col gap-4 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center transition-opacity duration-200 ease-sheet hover:opacity-85 active:opacity-75"
            >
              <BrandLogo className="h-11 w-auto md:h-14" />
            </Link>
            <p className="max-w-[62ch] text-14 text-ink-2">
              {site.name} · {site.locality}, {site.region}
            </p>
          </div>

          <Label tone="muted" className="block md:pb-1">
            {site.hoursLabel}
          </Label>
        </div>

        {/* Ruled directory rows (not a card grid) */}
        <div className="grid grid-cols-1 divide-y divide-rule md:grid-cols-12 md:divide-y-0 md:gap-x-6">
          {/* Contact details */}
          <div className="py-8 md:col-span-5 md:py-10">
            <Label as="h2" tone="muted" className="mb-4 block">
              Contact
            </Label>
            <dl className="divide-y divide-rule border-t border-b border-rule">
              <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                <dt>
                  <Label tone="muted">Phone</Label>
                </dt>
                <dd>
                  <a
                    href={`tel:${site.phone}`}
                    className="link-prose inline-flex min-h-12 items-center text-14 font-medium text-ink"
                  >
                    {site.phoneDisplay}
                    <span className="sr-only"> (call)</span>
                  </a>
                </dd>
              </div>

              <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                <dt>
                  <Label tone="muted">WhatsApp</Label>
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-prose inline-flex min-h-12 items-center text-14 font-medium text-ink"
                  >
                    {site.phoneDisplay}
                    <span className="sr-only"> (WhatsApp chat)</span>
                  </a>
                </dd>
              </div>

              <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                <dt>
                  <Label tone="muted">Email</Label>
                </dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-prose inline-flex min-h-12 items-center break-all text-14 font-medium text-ink"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>

              {site.instagram ? (
                <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                  <dt>
                    <Label tone="muted">Instagram</Label>
                  </dt>
                  <dd>
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-prose inline-flex min-h-12 items-center text-14 font-medium text-ink"
                    >
                      Instagram
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Hours & location (null-safe for address and mapsUrl) */}
          <div className="py-8 md:col-span-4 md:py-10">
            <Label as="h2" tone="muted" className="mb-4 block">
              Hours &amp; Base
            </Label>
            <dl className="divide-y divide-rule border-t border-b border-rule">
              <div className="flex min-h-12 flex-col justify-center gap-1 py-2.5">
                <dt>
                  <Label tone="muted">Hours</Label>
                </dt>
                <dd className="text-14 text-ink">{site.hoursLabel}</dd>
              </div>

              <div className="flex min-h-12 flex-col justify-center gap-1 py-2.5">
                <dt>
                  <Label tone="muted">Service area</Label>
                </dt>
                <dd className="text-14 text-ink">
                  {site.locality}, {site.serviceArea}
                </dd>
              </div>

              {site.address ? (
                <div className="flex min-h-12 flex-col justify-center gap-1 py-2.5">
                  <dt>
                    <Label tone="muted">Address</Label>
                  </dt>
                  <dd className="text-14 text-ink">{site.address}</dd>
                </div>
              ) : null}

              {site.mapsUrl ? (
                <div className="flex min-h-12 items-center py-2">
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-prose inline-flex min-h-12 items-center text-14 font-medium text-ink"
                  >
                    {copy.closing.directions}
                  </a>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Navigation links */}
          <div className="py-8 md:col-span-3 md:py-10">
            <Label as="h2" tone="muted" className="mb-4 block">
              Route Sheet
            </Label>
            <nav aria-label="Footer navigation">
              <ul className="divide-y divide-rule border-t border-b border-rule">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-prose flex min-h-12 items-center text-14 font-medium text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/self-drive-car-rental-meghalaya"
                    className="link-prose flex min-h-12 items-center text-14 font-medium text-ink"
                  >
                    Self-drive in Meghalaya
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Small print */}
        <div className="flex flex-col gap-2 border-t border-rule pt-6 text-12 text-ink-2 md:flex-row md:items-center md:justify-between">
          <p>{site.name}</p>
          <p>{copy.contact.deliveryNote}</p>
        </div>
      </Container>
    </footer>
  );
}
