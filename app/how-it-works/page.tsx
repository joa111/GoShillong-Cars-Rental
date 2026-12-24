import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { terms, type Term } from "@/lib/terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.how.title,
    description: copy.meta.how.description,
    path: "/how-it-works",
  });
}

function getTermById(id: string): Term {
  const match = terms.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing expected rental term: ${id}`);
  }
  return match;
}

export default function HowItWorksPage() {
  const pickupTerms = [getTermById("documents"), getTermById("insurance")];
  const returnTerms = [getTermById("fuel"), getTermById("late")];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How it works", path: "/how-it-works" },
        ])}
      />
      <Section surface="paper" spacing="compact" aria-labelledby="how-page-heading">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="space-y-4 md:col-span-8">
              <Label tone="rust" className="block">
                {copy.how.label}
              </Label>
              <h1
                id="how-page-heading"
                className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
              >
                {copy.how.title}
              </h1>
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.contact.deliveryNote}
              </p>
            </div>

            <div className="md:col-span-4 md:flex md:justify-end">
              <WhatsAppButton
                label={copy.closing.primary}
                fullWidth
                className="md:w-auto"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="pine" ruled aria-label="Rental steps">
        <Container>
          <ol className="divide-y divide-rule-dark border-t border-b border-rule-dark">
            {copy.how.steps.map((step, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");

              return (
                <li key={step.title} className="py-8 md:py-10">
                  <Reveal delayMs={Math.min(index, 3) * 50}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-8">
                      <div className="md:col-span-2">
                        <span className="font-mono text-48 lg:text-72 font-normal leading-none tracking-[-0.02em] text-mist">
                          {stepNumber}
                        </span>
                      </div>

                      <div className="md:col-span-4">
                        <h2 className="font-display text-32 font-normal leading-[1.1] tracking-[-0.02em] text-paper">
                          {step.title}
                        </h2>
                      </div>

                      <div className="space-y-4 md:col-span-6">
                        <p className="max-w-[62ch] text-17 text-mist">
                          {step.body}
                        </p>

                        {index === 0 ? (
                          <Link
                            href="/cars"
                            className="link-slide text-14 font-medium text-paper"
                          >
                            {copy.hero.secondary}
                          </Link>
                        ) : null}

                        {index === 1 ? (
                          <WhatsAppButton
                            variant="secondary"
                            onDark
                            label={copy.closing.primary}
                          />
                        ) : null}

                        {index === 2 ? (
                          <Link
                            href="/rental-terms-faq"
                            className="link-slide text-14 font-medium text-paper"
                          >
                            {copy.before.linkText}
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      <Section surface="mist" ruled aria-label="Handover and return">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="space-y-6 md:col-span-6">
              <div className="space-y-2">
                <Label tone="ink" className="block">
                  Handover
                </Label>
                <h2 className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                  At pick-up or delivery
                </h2>
              </div>

              <dl className="divide-y divide-rule border-t border-b border-rule">
                {pickupTerms.map((term) => (
                  <div key={term.id} className="space-y-2 py-5">
                    <dt className="font-display text-22 font-normal leading-[1.15] text-ink">
                      {term.title}
                    </dt>
                    <dd className="max-w-[62ch] text-17 text-ink-2">
                      {term.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-6 border-t border-rule pt-10 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <div className="space-y-2">
                <Label tone="ink" className="block">
                  Return
                </Label>
                <h2 className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                  When you return the car
                </h2>
              </div>

              <dl className="divide-y divide-rule border-t border-b border-rule">
                {returnTerms.map((term) => (
                  <div key={term.id} className="space-y-2 py-5">
                    <dt className="font-display text-22 font-normal leading-[1.15] text-ink">
                      {term.title}
                    </dt>
                    <dd className="max-w-[62ch] text-17 text-ink-2">
                      {term.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="paper" spacing="compact" ruled aria-labelledby="how-closing-heading">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-7">
              <h2
                id="how-closing-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                {copy.closing.title}
              </h2>
              <p className="max-w-[62ch] text-17 text-ink-2">
                {copy.closing.body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 md:col-span-5 md:justify-end">
              <WhatsAppButton
                label={copy.closing.primary}
                fullWidth
                className="sm:w-auto"
              />
              <Link
                href="/rental-terms-faq"
                className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
              >
                {copy.before.linkText}
              </Link>
              <Link
                href="/routes"
                className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
              >
                {copy.routes.title}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
