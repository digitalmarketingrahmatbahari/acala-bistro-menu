import type { MenuItem } from "../types/menu";

export type FilterType = {
  priceRange: string;
  dietary: string;
  showPopularOnly: boolean;
};

export const matchesFilters = (item: MenuItem, filters: FilterType): boolean => {
  const priceNumber = parseInt(item.price.toString().replace("k", "")) * 1000;
  if (filters.priceRange !== "all") {
    if (filters.priceRange === "under100" && priceNumber >= 100000) return false;
    if (filters.priceRange === "100-200" && (priceNumber < 100000 || priceNumber > 200000)) return false;
    if (filters.priceRange === "over200" && priceNumber <= 200000) return false;
  }

  if (filters.dietary !== "all" && item.dietary && item.dietary.length > 0) {
    if (!item.dietary.includes(filters.dietary)) return false;
  }

  if (filters.showPopularOnly && item.popular !== true) return false;

  return true;
};

export const parsePrice = (price: string | number): number => {
  const priceString = price.toString();
  return parseInt(priceString.replace("k", "")) * 1000;
};
