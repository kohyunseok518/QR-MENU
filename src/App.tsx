import { useRef, useState } from "react";
import {
  Wine,
  LayoutGrid,
  Flame,
  Soup,
  Utensils,
} from "lucide-react";
import { BrandMark } from "./components/BrandMark";
import { BrandWordmark } from "./components/BrandWordmark";
import { LanguageSelect } from "./components/LanguageSelect";
import { MenuCard } from "./components/MenuCard";
import { MenuDetail } from "./components/MenuDetail";
import { catalog } from "./data/catalog";
import { useLocale } from "./hooks/useLocale";
import { useMenuDialog } from "./hooks/useMenuDialog";
import "./styles.css";

const categoryIcons = [Soup, Flame, Utensils, Wine];

export default function App() {
  const { locale, setLocale, t } = useLocale();
  const dialog = useMenuDialog();
  const [categoryId, setCategoryId] = useState("all");
  const menuStart = useRef<HTMLElement>(null);
  const selectedCategory = catalog.categories.find(
    (category) => category.id === categoryId,
  );
  const visibleItems = catalog.items.filter(
    (item) => !selectedCategory || item.categoryId === selectedCategory.id,
  );
  const selectedItem =
    catalog.items.find((item) => item.id === dialog.selectedId) ?? null;
  function selectCategory(id: string, button: HTMLButtonElement) {
    setCategoryId(id);
    button.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "auto",
    });
    if (
      menuStart.current &&
      menuStart.current.getBoundingClientRect().top < 0
    )
      menuStart.current.scrollIntoView({ block: "start", behavior: "auto" });
  }
  return (
    <>
      <a className="skip-link" href="#menu">
        {t.skip}
      </a>
      <header className="site-header container">
        <a
          className="brand"
          href={`/menu?lang=${locale}`}
          aria-label={t.restaurant}
        >
          <BrandWordmark />
        </a>
        <LanguageSelect locale={locale} onChange={setLocale} />
      </header>
      <main id="menu" ref={menuStart} tabIndex={-1} aria-labelledby="menu-heading">
        <h1 id="menu-heading" className="sr-only">
          {t.menu}
        </h1>
        <nav className="category-nav" aria-label={t.category}>
          <div className="container category-scroll">
            <button
              className={`category-button ${!selectedCategory ? "active" : ""}`}
              aria-pressed={!selectedCategory}
              onClick={(event) => selectCategory("all", event.currentTarget)}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              {t.all}
            </button>
            {catalog.categories.map((category, index) => {
              const Icon = categoryIcons[index] ?? Utensils;
              return (
                <button
                  key={category.id}
                  className={`category-button ${selectedCategory?.id === category.id ? "active" : ""}`}
                  aria-pressed={selectedCategory?.id === category.id}
                  onClick={(event) =>
                    selectCategory(category.id, event.currentTarget)
                  }
                >
                  <Icon size={17} aria-hidden="true" />
                  {category.name[locale]}
                </button>
              );
            })}
          </div>
        </nav>
        <section
          className="menu-section container"
          aria-label={selectedCategory?.name[locale] ?? t.menu}
        >
          {visibleItems.length ? (
            <div className="menu-grid">
              {visibleItems.map((item, index) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  priority={index < 2}
                  onOpen={() => dialog.open(item.id)}
                />
              ))}
            </div>
          ) : (
            <div className="state-message">
              <BrandMark />
              <h3>{t.emptyTitle}</h3>
              <p>{t.emptyDescription}</p>
            </div>
          )}
        </section>
      </main>
      <MenuDetail
        item={selectedItem}
        locale={locale}
        setLocale={setLocale}
        close={dialog.close}
        restoreFocus={dialog.restoreFocus}
      />
    </>
  );
}
