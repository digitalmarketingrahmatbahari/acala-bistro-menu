export interface MenuItem {
  name: string;
  description?: string;
  price: string | number;
  isMarketPrice?: boolean;
  options?: string[];
  dietary?: string[];
  spicy?: boolean;
  popular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface MenuResponse {
  categories: Category[];
}

export type RawMenuItem = {
  name: string;
  price: number;
  description?: string;
};
