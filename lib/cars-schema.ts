import { z } from "zod";
import { CAR_CATEGORIES, type Car, type CarCategory, type CarImage } from "@/types/car";

export const carImageRowSchema = z.object({
  id: z.string().uuid(),
  car_id: z.string().uuid(),
  path: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  sort_order: z.number().int().nullable().optional(),
});

export const carRowSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().trim().min(1),
  make: z.string().trim().min(1),
  model: z.string().trim().min(1),
  name: z.string().trim().min(1).nullable().optional(),
  category: z.enum(CAR_CATEGORIES),
  daily_rate: z.number().int().min(0),
  seats: z.number().int().positive().nullable().optional(),
  summary: z.string().trim().min(1),
  description: z.string().nullable().optional(),
  is_active: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  car_images: z.array(z.unknown()).nullable().optional(),
});

export type PublicUrlResolver = (storagePath: string) => string;

export function isCarCategory(value: string): value is CarCategory {
  return (CAR_CATEGORIES as readonly string[]).includes(value);
}

export function normalizeStoragePath(path: string): string {
  return path.trim().replace(/^\/+/, "");
}

function parseCarImages(
  rawImages: unknown[] | null | undefined,
  carId: string,
  resolvePublicUrl: PublicUrlResolver
): CarImage[] {
  if (!Array.isArray(rawImages) || rawImages.length === 0) {
    return [];
  }

  const parsedImages: CarImage[] = [];

  for (const rawImage of rawImages) {
    const result = carImageRowSchema.safeParse(rawImage);
    if (!result.success) {
      console.error("[cars] Skipping invalid car_images row", {
        carId,
        issues: result.error.issues,
      });
      continue;
    }

    const row = result.data;
    const cleanPath = normalizeStoragePath(row.path);

    parsedImages.push({
      id: row.id,
      carId: row.car_id,
      path: cleanPath,
      url: resolvePublicUrl(cleanPath),
      alt: row.alt,
      sortOrder: row.sort_order ?? 0,
    });
  }

  return parsedImages.sort(
    (a, b) => a.sortOrder - b.sortOrder || a.path.localeCompare(b.path)
  );
}

/**
 * Validate and map one raw Supabase car row with nested car_images.
 * Logs and returns null if the row fails Zod validation.
 */
export function parseCarRow(
  rawRow: unknown,
  resolvePublicUrl: PublicUrlResolver
): Car | null {
  const result = carRowSchema.safeParse(rawRow);
  if (!result.success) {
    const maybeId =
      typeof rawRow === "object" && rawRow !== null && "id" in rawRow
        ? (rawRow as { id?: unknown }).id
        : undefined;
    console.error("[cars] Skipping invalid cars row", {
      id: maybeId,
      issues: result.error.issues,
    });
    return null;
  }

  const row = result.data;
  const description = row.description?.trim() ? row.description.trim() : null;

  return {
    id: row.id,
    slug: row.slug,
    make: row.make,
    model: row.model,
    name: row.name ?? `${row.make} ${row.model}`,
    category: row.category,
    dailyRate: row.daily_rate,
    seats: row.seats ?? null,
    summary: row.summary,
    description,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    createdAt: row.created_at ?? null,
    updatedAt: row.updated_at ?? null,
    images: parseCarImages(row.car_images, row.id, resolvePublicUrl),
  };
}

/**
 * Validate and map an array of raw car rows, skipping invalid rows without throwing.
 */
export function parseCarRows(
  rawRows: unknown[] | null | undefined,
  resolvePublicUrl: PublicUrlResolver
): Car[] {
  if (!Array.isArray(rawRows) || rawRows.length === 0) {
    return [];
  }

  const cars: Car[] = [];
  for (const rawRow of rawRows) {
    const parsed = parseCarRow(rawRow, resolvePublicUrl);
    if (parsed) {
      cars.push(parsed);
    }
  }

  return cars;
}
