import { cacheLife } from "next/cache";
import { z } from "zod";
import {
  isCarCategory,
  parseCarRow,
  parseCarRows,
  type PublicUrlResolver,
} from "@/lib/cars-schema";
import { isPlaceholderSlug } from "@/lib/seo";
import {
  CARS_STORAGE_BUCKET,
  tryCreateSupabaseServerClient,
} from "@/lib/supabase/server";
import type { Car, GetCarsOptions } from "@/types/car";

const CAR_SELECT =
  "id, slug, make, model, name, category, daily_rate, seats, summary, description, is_active, sort_order, created_at, updated_at, car_images(id, car_id, path, alt, sort_order)";

const slugRowSchema = z.object({
  slug: z.string().trim().min(1),
});

function createImageUrlResolver(
  supabase: NonNullable<ReturnType<typeof tryCreateSupabaseServerClient>>
): PublicUrlResolver {
  return (storagePath: string) =>
    supabase.storage.from(CARS_STORAGE_BUCKET).getPublicUrl(storagePath).data
      .publicUrl;
}

const FLEET_CACHE_LIFE = {
  stale: 300,
  revalidate: 300,
  expire: 3600,
};

async function fetchActiveCars(
  options: GetCarsOptions = {},
  { throwOnError = false }: { throwOnError?: boolean } = {}
): Promise<Car[]> {
  const category = options.category?.trim();
  if (category && !isCarCategory(category)) {
    return [];
  }

  const supabase = tryCreateSupabaseServerClient();
  if (!supabase) {
    console.warn(
      "[cars] Supabase environment variables are not configured; returning empty fleet."
    );
    return [];
  }

  try {
    let query = supabase
      .from("cars")
      .select(CAR_SELECT)
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      console.error("[cars] Failed to fetch cars:", error.message);
      if (throwOnError) {
        throw new Error(`Failed to fetch cars: ${error.message}`);
      }
      return [];
    }

    return parseCarRows(data, createImageUrlResolver(supabase)).filter(
      (car) => !isPlaceholderSlug(car.slug)
    );
  } catch (err) {
    console.error("[cars] Unexpected error fetching cars:", err);
    if (throwOnError) {
      throw err;
    }
    return [];
  }
}

/**
 * Fetch active fleet cars ordered by sort_order, optionally filtered by category.
 * Cached for 300s (ISR) via Next.js Cache Components.
 */
export async function getCars(options: GetCarsOptions = {}): Promise<Car[]> {
  "use cache";
  cacheLife(FLEET_CACHE_LIFE);

  return fetchActiveCars(options);
}

/**
 * Cached fleet query for /cars that throws on Supabase failure so the error boundary renders.
 */
export async function getCarsOrThrow(
  options: GetCarsOptions = {}
): Promise<Car[]> {
  "use cache";
  cacheLife(FLEET_CACHE_LIFE);

  return fetchActiveCars(options, { throwOnError: true });
}

async function fetchCarBySlug(
  slug: string,
  { throwOnError = false }: { throwOnError?: boolean } = {}
): Promise<Car | null> {
  const cleanSlug = slug.trim();
  if (!cleanSlug || isPlaceholderSlug(cleanSlug)) {
    return null;
  }

  const supabase = tryCreateSupabaseServerClient();
  if (!supabase) {
    console.warn(
      "[cars] Supabase environment variables are not configured; returning null car."
    );
    return null;
  }

  try {
    const { data, error } = await supabase
      .from("cars")
      .select(CAR_SELECT)
      .eq("is_active", true)
      .eq("slug", cleanSlug)
      .maybeSingle();

    if (error) {
      console.error("[cars] Failed to fetch car by slug:", {
        slug: cleanSlug,
        error: error.message,
      });
      if (throwOnError) {
        throw new Error(`Failed to fetch car: ${error.message}`);
      }
      return null;
    }

    if (!data) {
      return null;
    }

    return parseCarRow(data, createImageUrlResolver(supabase));
  } catch (err) {
    console.error("[cars] Unexpected error fetching car by slug:", {
      slug: cleanSlug,
      err,
    });
    if (throwOnError) {
      throw err;
    }
    return null;
  }
}

/**
 * Fetch one active car by its slug, with sorted images and public storage URLs.
 * Returns null when not found or if row validation fails.
 */
export async function getCarBySlug(slug: string): Promise<Car | null> {
  "use cache";
  cacheLife(FLEET_CACHE_LIFE);

  return fetchCarBySlug(slug);
}

/**
 * Cached single-car query that throws on Supabase failure so the error boundary renders
 * instead of falsely showing a 404.
 */
export async function getCarBySlugOrThrow(slug: string): Promise<Car | null> {
  "use cache";
  cacheLife(FLEET_CACHE_LIFE);

  return fetchCarBySlug(slug, { throwOnError: true });
}

/**
 * Fetch all active car slugs ordered by sort_order.
 * Note: callers building sitemaps or JSON-LD must exclude slugs starting with "placeholder-".
 */
export async function getAllSlugs(): Promise<string[]> {
  "use cache";
  cacheLife(FLEET_CACHE_LIFE);

  const supabase = tryCreateSupabaseServerClient();
  if (!supabase) {
    console.warn(
      "[cars] Supabase environment variables are not configured; returning empty slugs."
    );
    return [];
  }

  try {
    const { data, error } = await supabase
      .from("cars")
      .select("slug")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (error) {
      console.error("[cars] Failed to fetch car slugs:", error.message);
      return [];
    }

    const slugs: string[] = [];
    for (const row of data ?? []) {
      const parsed = slugRowSchema.safeParse(row);
      if (!parsed.success) {
        console.error("[cars] Skipping invalid slug row", {
          issues: parsed.error.issues,
        });
        continue;
      }
      if (!isPlaceholderSlug(parsed.data.slug)) {
        slugs.push(parsed.data.slug);
      }
    }

    return slugs;
  } catch (err) {
    console.error("[cars] Unexpected error fetching car slugs:", err);
    return [];
  }
}
