import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { copy } from "@/lib/copy";

export default function CarsLoading() {
  return (
    <Section surface="paper" spacing="compact" aria-labelledby="cars-heading" aria-busy={true}>
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-8">
            <Label tone="rust" className="block">
              {copy.fleet.label}
            </Label>
            <p
              id="cars-heading"
              className="font-display text-48 lg:text-72 font-normal leading-[1.04] tracking-[-0.02em] text-ink"
            >
              Self-drive cars on rent in Shillong
            </p>
            <p className="max-w-[62ch] text-17 text-ink-2">{copy.fleet.intro}</p>
          </div>
          <div className="flex flex-col justify-end gap-1 md:col-span-4 md:items-end md:text-right">
            <p className="text-14 text-ink-2">{copy.contact.deliveryNote}</p>
            <p className="text-14 text-ink-2">{copy.fleet.datesNote}</p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-b border-rule py-3">
          <div className="flex flex-wrap gap-4">
            <div className="h-7 w-16 bg-mist" />
            <div className="h-7 w-20 bg-mist" />
            <div className="h-7 w-14 bg-mist" />
            <div className="h-7 w-12 bg-mist" />
          </div>
          <Label tone="muted">Loading</Label>
        </div>

        <ul className="divide-y divide-rule border-b border-rule">
          {[0, 1, 2].map((item) => (
            <li key={item} className="py-8 md:py-10">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-8">
                <div className="md:col-span-5">
                  <div className="aspect-[3/2] w-full border border-rule bg-mist" />
                </div>
                <div className="space-y-4 md:col-span-7">
                  <div className="h-4 w-28 bg-mist" />
                  <div className="h-10 w-64 bg-mist" />
                  <div className="h-5 w-full max-w-lg bg-mist" />
                  <div className="flex items-center justify-between border-t border-rule pt-4">
                    <div className="h-4 w-32 bg-mist" />
                    <div className="h-5 w-28 bg-mist" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
