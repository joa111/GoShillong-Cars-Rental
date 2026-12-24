"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";

export default function CarsError({
  error,
  retry,
  reset,
}: {
  error: unknown;
  retry?: () => void;
  reset?: () => void;
}) {
  useEffect(() => {
    console.error("[cars] Route error:", error);
  }, [error]);

  const handleRetry = () => {
    if (retry) {
      retry();
      return;
    }
    reset?.();
  };

  return (
    <Section surface="paper">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
          <div className="space-y-4 md:col-span-8">
            <Label tone="rust" className="block">
              {copy.fleet.label}
            </Label>
            <h1 className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
              We could not load the cars.
            </h1>
            <p className="max-w-[62ch] text-17 text-ink-2">
              Try loading the page again, or message us on WhatsApp and we will
              tell you what is in the fleet today.
            </p>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:gap-6">
              <WhatsAppButton
                label={copy.hero.primary}
                fullWidth
                className="sm:w-auto"
              />
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-button border border-ink bg-paper px-5 py-3 text-14 font-medium leading-none text-ink transition-colors duration-200 ease-sheet hover:bg-ink hover:text-paper active:border-pine active:bg-pine active:text-paper sm:w-auto"
              >
                Try again
              </button>
              <Link
                href="/"
                className="link-slide self-start text-14 font-medium text-ink sm:self-auto"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
