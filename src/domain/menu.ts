export const locales = ["ko", "en", "zh-Hans", "zh-Hant"] as const;
export type Locale = (typeof locales)[number];
export type LocalizedText = Record<Locale, string>;
export type CategoryId = "meal" | "meat" | "noodle" | "drink";
export type MenuStatus = "available" | "sold_out" | "hidden";
export type AllergenReviewStatus = "unreviewed" | "reviewed";

export interface Category {
  id: CategoryId;
  name: LocalizedText;
}

export interface OriginInfo {
  ingredient_code: string;
  country_codes: string[];
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  imageUrl: string | null;
  status: MenuStatus;
  origins: OriginInfo[];
  allergens: string[];
  allergenReviewStatus: AllergenReviewStatus;
}

export interface MenuCatalog {
  categories: Category[];
  items: MenuItem[];
}
