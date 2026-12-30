import type { Category, MenuCatalog, MenuItem } from "../domain/menu";
import { categories, menuItems } from "./menu";

export function buildCatalog(
  allCategories: Category[],
  allItems: MenuItem[],
): MenuCatalog {
  const items = allItems.filter((item) => item.status !== "hidden");
  return {
    categories: allCategories.filter((category) =>
      items.some((item) => item.categoryId === category.id),
    ),
    items,
  };
}

export const catalog = buildCatalog(categories, menuItems);
