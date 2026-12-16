"use client";

import Image from "next/image";
import { useState } from "react";
import { Label } from "@/components/Label";
import { Reveal } from "@/components/Reveal";

export type CarLeadImageProps = {
  carName: string;
  src: string | null;
  alt: string;
  sizes: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  fallbackBgClass?: string;
  reveal?: boolean;
};

/**
 * 3:2 car image with automatic fallback to a --mist block showing the car name
 * when no image is present or if loading the remote image fails.
 */
export function CarLeadImage({
  carName,
  src,
  alt,
  sizes,
  preload = false,
  fetchPriority,
  fallbackBgClass = "bg-mist",
  reveal = true,
}: CarLeadImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex h-full w-full items-end p-4 ${fallbackBgClass}`.trim()}
      >
        <Label tone="muted">{carName}</Label>
      </div>
    );
  }

  const imageEl = (
    <Image
      src={src}
      alt={alt || carName}
      fill
      sizes={sizes}
      className="object-cover object-center"
      preload={preload}
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
    />
  );

  if (!reveal) {
    return imageEl;
  }

  return (
    <Reveal variant="clip" className="relative h-full w-full">
      {imageEl}
    </Reveal>
  );
}
