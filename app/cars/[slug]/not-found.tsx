import Link from "next/link";
import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";

export default function CarNotFound() {
  return (
    <Section surface="paper">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
          <div className="space-y-4 md:col-span-8">
            <Label tone="rust">404 — Car not found</Label>
            <h1 className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
              This car is not on our route sheet.
            </h1>
            <p className="max-w-[62ch] text-17 text-ink-2">
              It may have been updated or removed from the fleet. Browse the
              cars we have listed, or message us directly on WhatsApp.
            </p>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppButton
                label={copy.closing.primary}
                fullWidth
                className="sm:w-auto"
              />
              <Link
                href="/cars"
                className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
              >
                {copy.hero.secondary}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
