import type { MenuItem } from "../types/menu";
import MenuCard from "./MenuCard";

type Props = {
  items: MenuItem[];
};

export default function MenuList({ items }: Props) {
  if (!items.length) {
    return (
      <div className="text-center text-gray-500 py-12">
        <p>No items available in this category.</p>
        <p className="text-sm mt-2">Please check back later!</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <MenuCard key={`${item.name}-${index}`} item={item} />
      ))}
    </div>
  );
}
