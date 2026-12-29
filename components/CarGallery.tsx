"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { Label } from "@/components/Label";
import type { CarImage } from "@/types/car";

export type CarGalleryProps = {
  carName: string;
  images: CarImage[];
};

function ChevronLeftIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

/**
 * Keyboard-accessible 3:2 image gallery with horizontal scroll-snap strip and --mist empty block.
 */
export function CarGallery({ carName, images }: CarGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, true>>({});
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[3/2] w-full items-end border border-rule bg-mist p-4 md:p-6">
        <Label tone="muted">{carName}</Label>
      </div>
    );
  }

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;
  const activeFailed = Boolean(failedIds[activeImage.id]);

  const markFailed = (id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectIndex = (nextIndex: number, moveFocus = false) => {
    const wrapped = (nextIndex + images.length) % images.length;
    setActiveIndex(wrapped);

    const target = thumbRefs.current[wrapped];
    if (target) {
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "nearest",
      });
      if (moveFocus) {
        target.focus();
      }
    }
  };

  const handleThumbKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(images.length - 1, true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-mist">
        {activeFailed ? (
          <div className="flex h-full w-full items-end p-4 md:p-6">
            <Label tone="muted">{carName}</Label>
          </div>
        ) : (
          <Image
            key={activeImage.id}
            src={activeImage.url}
            alt={
              safeIndex === 0
                ? `${carName} self-drive rental in Shillong`
                : activeImage.alt ||
                  `${carName} self-drive rental in Shillong — photo ${safeIndex + 1}`
            }
            fill
            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 57vw, 710px"
            className="object-cover object-center"
            preload={safeIndex === 0}
            loading={safeIndex === 0 ? undefined : "lazy"}
            fetchPriority={safeIndex === 0 ? "high" : undefined}
            onError={() => markFailed(activeImage.id)}
          />
        )}
      </div>

      {hasMultiple ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <Label tone="muted" className="tabular-nums">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </Label>
            <span className="sr-only" aria-live="polite">
              Photo {safeIndex + 1} of {images.length}:{" "}
              {activeImage.alt || carName}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectIndex(safeIndex - 1)}
                aria-label="Previous photo"
                className="inline-flex h-12 w-12 items-center justify-center rounded-button border border-rule bg-paper text-ink transition-colors duration-200 ease-sheet hover:border-ink hover:text-rust active:bg-mist active:text-ink"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(safeIndex + 1)}
                aria-label="Next photo"
                className="inline-flex h-12 w-12 items-center justify-center rounded-button border border-rule bg-paper text-ink transition-colors duration-200 ease-sheet hover:border-ink hover:text-rust active:bg-mist active:text-ink"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>

          <ul
            aria-label={`${carName} photo strip`}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto p-1.5 scroll-smooth"
          >
            {images.map((image, index) => {
              const isSelected = index === safeIndex;
              const thumbFailed = Boolean(failedIds[image.id]);

              return (
                <li
                  key={image.id}
                  className="w-[46%] shrink-0 snap-start sm:w-[32%]"
                >
                  <button
                    ref={(el) => {
                      thumbRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => selectIndex(index)}
                    onKeyDown={(e) => handleThumbKeyDown(e, index)}
                    aria-pressed={isSelected}
                    aria-label={
                      image.alt || `${carName} photo ${index + 1}`
                    }
                    className={`relative block aspect-[3/2] w-full overflow-hidden bg-mist transition-opacity duration-200 ease-sheet ${
                      isSelected
                        ? "border-2 border-rust opacity-100"
                        : "border border-rule opacity-80 hover:opacity-100 active:opacity-100"
                    }`}
                  >
                    {thumbFailed ? (
                      <span className="flex h-full w-full items-end p-2 text-left">
                        <Label tone="muted">{carName}</Label>
                      </span>
                    ) : (
                      <Image
                        src={image.url}
                        alt=""
                        fill
                        sizes="(max-width: 639px) 46vw, (max-width: 767px) 32vw, (max-width: 1279px) 19vw, 226px"
                        className="object-cover object-center"
                        onError={() => markFailed(image.id)}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
