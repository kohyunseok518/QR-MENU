import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales } from "../domain/menu";
import { buildCatalog, catalog } from "./catalog";
import { categories, menuItems } from "./menu";

describe("catalog", () => {
  it("omits hidden menus and now-empty categories, but retains sold-out menus", () => {
    const base = menuItems[0]!;
    const result = buildCatalog(categories, [
      { ...base, id: "a", categoryId: "drink", status: "hidden" },
      { ...base, id: "b", categoryId: "noodle", status: "sold_out" },
    ]);
    expect(result.items.map((item) => item.id)).toEqual(["b"]);
    expect(result.categories.map((category) => category.id)).toEqual(["noodle"]);
  });
});

// Hand-edited data: catch mistakes the type checker cannot see.
describe("menu data", () => {
  it("uses each menu id once", () => {
    const ids = menuItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps menus grouped in category order", () => {
    const order = categories.map((category) => category.id);
    const positions = menuItems.map((item) => order.indexOf(item.categoryId));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it.each(catalog.items)("$id is ready for guests", (item) => {
    expect(Number.isInteger(item.price) && item.price > 0).toBe(true);
    for (const locale of locales) {
      expect(item.name[locale].trim()).not.toBe("");
      expect(item.description[locale].trim()).not.toBe("");
    }
    if (item.imageUrl) expect(existsSync(`public${item.imageUrl}`)).toBe(true);
  });
});
