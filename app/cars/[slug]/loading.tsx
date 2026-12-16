import { Container } from "@/components/Container";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";

export default function CarDetailLoading() {
  return (
    <Section surface="paper" spacing="compact" aria-busy={true} aria-label="Loading car details">
      <Container>
        <div className="mb-6">
          <div className="h-8 w-28 bg-mist" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <div className="flex aspect-[3/2] w-full items-end border border-rule bg-mist p-4 md:p-6">
              <Label tone="muted">Loading car</Label>
            </div>
          </div>

          <div className="space-y-6 md:col-span-5">
            <div className="space-y-3">
              <div className="h-4 w-20 bg-mist" />
              <div className="h-12 w-3/4 bg-mist" />
              <div className="h-6 w-full bg-mist" />
            </div>

            <div className="divide-y divide-rule border-t border-b border-rule">
              <div className="flex min-h-12 items-center justify-between py-3">
                <div className="h-4 w-24 bg-mist" />
                <div className="h-4 w-28 bg-mist" />
              </div>
              <div className="flex min-h-12 items-center justify-between py-3">
                <div className="h-4 w-16 bg-mist" />
                <div className="h-4 w-20 bg-mist" />
              </div>
            </div>

            <div className="h-12 w-full bg-mist" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
