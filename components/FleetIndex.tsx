"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { copy } from "@/lib/copy";
import { formatDailyRate } from "@/lib/format";
import { CAR_CATEGORY_LABELS, type Car } from "@/types/car";

const DESKTOP_PREVIEW_SIZES =
  "(max-width: 767px) 112px, (max-width: 1279px) 32vw, 395px";

export type FleetIndexProps = {
  cars: Car[];
};

export function FleetIndex({ cars }: FleetIndexProps) {
  const [activeCarId, setActiveCarId] = useState<string | null>(
    cars[0]?.id ?? null
  );
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({});

  useEffect(() => {
    const initialUrl = cars[0]?.images[0]?.url ?? null;
    const otherUrls = Array.from(
      new Set(
        cars
          .slice(1)
          .map((car) => car.images[0]?.url ?? null)
          .filter((url): url is string => Boolean(url && url !== initialUrl))
      )
    );

    if (otherUrls.length === 0) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    let preloaded = false;
    let listeningForLoad = false;

    const preloadOtherPreviews = () => {
      if (preloaded || !desktopQuery.matches) return;
      preloaded = true;

      for (const url of otherUrls) {
        const { props } = getImageProps({
          src: url,
          alt: "",
          fill: true,
          sizes: DESKTOP_PREVIEW_SIZES,
        });
        const img = new window.Image();
        img.decoding = "async";
        if (props.sizes) {
          img.sizes = props.sizes;
        }
        if (props.srcSet) {
          img.srcset = props.srcSet;
        }
        img.src = props.src;
      }
    };

    const scheduleAfterLoad = () => {
      if (!desktopQuery.matches || preloaded) return;
      if (document.readyState === "complete") {
        preloadOtherPreviews();
      } else if (!listeningForLoad) {
        listeningForLoad = true;
        window.addEventListener("load", preloadOtherPreviews, { once: true });
      }
    };

    scheduleAfterLoad();
    desktopQuery.addEventListener("change", scheduleAfterLoad);

    return () => {
      desktopQuery.removeEventListener("change", scheduleAfterLoad);
      if (listeningForLoad) {
        window.removeEventListener("load", preloadOtherPreviews);
      }
    };
  }, [cars]);

  const activeCar = cars.find((car) => car.id === activeCarId) ?? cars[0] ?? null;
  const activeImage = activeCar?.images[0] ?? null;
  const activeImageFailed = activeImage ? Boolean(failedUrls[activeImage.url]) : false;

  const markUrlFailed = (url: string) => {
    setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
        <div className="space-y-3">
          <Label tone="muted" className="block">
            {copy.fleet.label}
          </Label>
          <h2
            id="fleet-heading"
            className="font-display text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink"
          >
            {copy.fleet.title}
          </h2>
          <p className="max-w-[62ch] text-17 text-ink-2">{copy.fleet.intro}</p>
        </div>

        {activeCar ? (
          <div aria-hidden="true" className="mt-8 hidden md:block">
            <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
              {activeImage && !activeImageFailed ? (
                <Image
                  key={activeImage.url}
                  src={activeImage.url}
                  alt=""
                  fill
                  sizes={DESKTOP_PREVIEW_SIZES}
                  loading="lazy"
                  className="object-cover object-center"
                  onError={() => markUrlFailed(activeImage.url)}
                />
              ) : (
                <div className="flex h-full w-full items-end p-4">
                  <Label tone="muted">{activeCar.name}</Label>
                </div>
              )}
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4 border-b border-rule pb-2">
              <span className="font-display text-17 text-ink">
                {activeCar.name}
              </span>
              <Label tone={activeCar.dailyRate > 0 ? "rust" : "muted"}>
                {formatDailyRate(activeCar.dailyRate)}
              </Label>
            </div>
          </div>
        ) : null}
      </div>

      <div className="md:col-span-8">
        {cars.length === 0 ? (
          <div className="space-y-6 border-t border-b border-rule py-10">
            <p className="max-w-[62ch] text-17 text-ink-2">
              {copy.fleet.empty}
            </p>
            <WhatsAppButton
              label={copy.hero.primary}
              fullWidth
              className="sm:w-auto"
            />
          </div>
        ) : (
          <>
            <ul className="divide-y divide-rule border-t border-b border-rule">
              {cars.map((car, index) => {
                const leadImage = car.images[0] ?? null;

                return (
                  <li key={car.id} className="group relative">
                    <Reveal
                      delayMs={Math.min(index, 3) * 40}
                      className="py-6 md:py-7"
                    >
                      <div
                        onMouseEnter={() => setActiveCarId(car.id)}
                        onFocus={() => setActiveCarId(car.id)}
                        className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between md:gap-6"
                      >
                        <div className="flex items-start gap-4 md:block md:min-w-0">
                          <div className="w-28 shrink-0 md:hidden">
                            <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
                              {leadImage && !failedUrls[leadImage.url] ? (
                                <Image
                                  src={leadImage.url}
                                  alt={`${car.name} self-drive rental in Shillong`}
                                  fill
                                  sizes="112px"
                                  loading="lazy"
                                  className="object-cover object-center"
                                  onError={() => markUrlFailed(leadImage.url)}
                                />
                              ) : (
                                <div className="flex h-full w-full items-end p-2">
                                  <Label tone="muted">
                                    {CAR_CATEGORY_LABELS[car.category]}
                                  </Label>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <h3 className="font-display text-32 lg:text-48 font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                              <Link
                                href={`/cars/${car.slug}`}
                                className="inline-flex min-h-11 items-center text-ink transition-colors duration-200 ease-sheet after:absolute after:inset-0 after:content-[''] group-hover:text-rust group-focus-within:text-rust group-active:text-rust focus-visible:text-rust"
                              >
                                {car.name}
                              </Link>
                            </h3>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                              <Label tone="muted">
                                {CAR_CATEGORY_LABELS[car.category]}
                              </Label>
                              {car.seats !== null ? (
                                <Label tone="muted">{car.seats} seats</Label>
                              ) : null}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 md:shrink-0 md:flex-col md:items-end md:text-right">
                          <Label tone={car.dailyRate > 0 ? "rust" : "muted"}>
                            {formatDailyRate(car.dailyRate)}
                          </Label>
                          <WhatsAppButton
                            carName={car.name}
                            label="Ask on WhatsApp"
                            variant="secondary"
                            showIcon={false}
                            className="relative z-10"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="text-14 text-ink-2">{copy.fleet.datesNote}</p>
              <Link
                href="/cars"
                className="link-slide text-14 font-medium text-ink"
              >
                See all cars
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
