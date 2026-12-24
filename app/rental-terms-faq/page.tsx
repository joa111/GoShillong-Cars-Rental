import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { terms } from "@/lib/terms";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: copy.meta.terms.title,
    description: copy.meta.terms.description,
    path: "/rental-terms-faq",
  });
}

const FAQ_QUESTIONS: Record<string, string> = {
  age: "What is the minimum age to drive?",
  documents: "What documents do I need to bring?",
  deposit: "Is an advance deposit required?",
  fuel: "What is the fuel rule?",
  distance: "Is there a kilometre limit?",
  outside: "Can I take the car outside Meghalaya?",
  delivery: "Do you deliver and collect the car?",
  cancellation: "Can I cancel a booking?",
  insurance: "Are the cars insured?",
  late: "What happens if I return the car late?",
};

export default function RentalTermsFaqPage() {
  const faqEntries = terms.map((term) => ({
    question: FAQ_QUESTIONS[term.id] ?? term.title,
    answer: term.body,
  }));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Rental terms and FAQ", path: "/rental-terms-faq" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(faqEntries)} />
      <Section surface="paper" spacing="compact" aria-labelledby="terms-page-heading">
        <Container>
          <div className="max-w-[62ch] space-y-4">
            <Label tone="rust" className="block">
              Rental terms
            </Label>
            <h1
              id="terms-page-heading"
              className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
            >
              Rental terms and FAQ
            </h1>
            <p className="text-17 text-ink-2">
              {copy.meta.terms.description}
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="mist" ruled aria-labelledby="terms-summary-heading">
        <Container>
          <div className="flex flex-col gap-2 border-b border-rule pb-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <Label tone="ink" className="block">
                At a glance
              </Label>
              <h2
                id="terms-summary-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                The short version
              </h2>
            </div>
            <p className="text-14 text-ink-2">{copy.fleet.datesNote}</p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2">
            {terms.map((term, index) => (
              <li
                key={term.id}
                className="border-b border-rule md:odd:pr-8 md:even:border-l md:even:pl-8"
              >
                <a
                  href={`#${term.id}`}
                  className="group flex min-h-14 items-baseline justify-between gap-6 py-4 text-ink transition-colors duration-200 ease-sheet"
                >
                  <div className="flex items-baseline gap-4">
                    <Label
                      aria-hidden
                      tone="muted"
                      className="shrink-0 group-hover:text-ink group-focus-visible:text-ink"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Label>
                    <span className="text-17 font-medium underline decoration-rule underline-offset-4 transition-colors duration-200 ease-sheet group-hover:decoration-rust group-focus-visible:decoration-rust">
                      {term.title}
                    </span>
                  </div>
                  <span className="text-right text-14 text-ink-2">
                    {term.summary}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section
        id="faq"
        surface="paper"
        ruled
        aria-labelledby="faq-heading"
        className="scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <Label tone="rust" className="block">
                FAQ &amp; details
              </Label>
              <h2
                id="faq-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
              >
                Common questions
              </h2>
              <p className="text-17 text-ink-2">{copy.closing.body}</p>
              <div className="pt-2">
                <WhatsAppButton
                  label={copy.closing.primary}
                  fullWidth
                  className="sm:w-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="max-w-[62ch] divide-y divide-rule border-t border-b border-rule">
                {terms.map((term, index) => {
                  const question = FAQ_QUESTIONS[term.id] ?? term.title;

                  return (
                    <article
                      key={term.id}
                      id={term.id}
                      className="scroll-mt-28 space-y-3 py-7 md:py-8"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <Label tone="rust">
                          {String(index + 1).padStart(2, "0")}
                        </Label>
                        <Label tone="muted">{term.title}</Label>
                      </div>
                      <h3 className="font-display text-22 lg:text-32 font-normal leading-[1.12] tracking-[-0.01em] text-ink">
                        {question}
                      </h3>
                      <p className="text-17 leading-[1.6] text-ink-2">
                        {term.body}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        surface="pine"
        spacing="compact"
        ruled
        aria-labelledby="terms-closing-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-7">
              <h2
                id="terms-closing-heading"
                className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-paper"
              >
                {copy.closing.title}
              </h2>
              <p className="max-w-[62ch] text-17 text-mist">
                {copy.contact.deliveryNote}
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
                href="/how-it-works"
                className="link-slide self-start text-14 font-medium text-paper sm:self-auto"
              >
                How it works
              </Link>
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
