"use client";

import Image from "next/image";
import { useState } from "react";
import { Label } from "@/components/Label";

export type CarLeadImageProps = {
  carName: string;
  src: string | null;
  alt: string;
  sizes: string;
  loading?: "eager" | "lazy";
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  fallbackBgClass?: string;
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
  loading = "lazy",
  preload = false,
  fetchPriority,
  fallbackBgClass = "bg-mist",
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

  return (
    <Image
      src={src}
      alt={alt || carName}
      fill
      sizes={sizes}
      className="object-cover object-center"
      preload={preload}
      loading={preload ? undefined : loading}
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
    />
  );
}
