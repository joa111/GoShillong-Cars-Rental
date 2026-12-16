export const CAR_CATEGORIES = [
  "hatchback",
  "sedan",
  "suv",
  "4x4",
  "mpv",
] as const;

export type CarCategory = (typeof CAR_CATEGORIES)[number];

export const CAR_CATEGORY_LABELS: Record<CarCategory, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  suv: "SUV",
  "4x4": "4x4",
  mpv: "MPV",
};

export type CarImage = {
  id: string;
  carId: string;
  path: string;
  url: string;
  alt: string;
  sortOrder: number;
};

export type Car = {
  id: string;
  slug: string;
  make: string;
  model: string;
  name: string;
  category: CarCategory;
  /** Daily rate in INR. 0 means "Rate on WhatsApp". */
  dailyRate: number;
  seats: number | null;
  summary: string;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string | null;
  updatedAt: string | null;
  images: CarImage[];
};

export type GetCarsOptions = {
  category?: CarCategory | string;
};
