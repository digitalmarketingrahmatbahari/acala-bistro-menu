import type { Category } from "../types/menu";

interface SidebarProps {
  categories: Category[];
  activeCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
  title?: string;
  subtitle?: string;
}

export default function Sidebar({
  categories,
  activeCategoryId,
  onCategoryChange,
  title = "Acala Menu",
  subtitle = "Refined Tropical Dining",
}: SidebarProps) {
  return (
    <aside className="lg:w-64 w-full lg:sticky lg:top-0 lg:h-screen relative bg-white border-r overflow-y-auto">
      <div className="p-6 text-center border-b">
        <h1 className="text-xl font-semibold tracking-wide font-serif">{title}</h1>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      <ul className="flex lg:flex-col overflow-x-auto lg:overflow-visible">
        {categories.map((category) => (
          <li
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`cursor-pointer px-6 py-3 text-sm whitespace-nowrap transition
              ${
                activeCategoryId === category.id
                  ? "text-red-600 font-semibold border-l-4 border-red-600 bg-red-50"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            {category.name}
          </li>
        ))}
      </ul>
    </aside>
  );
}
