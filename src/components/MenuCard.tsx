import type { MenuItem } from "../types/menu";
import { formatPrice } from "../utils/formatPrice";
import { getDishImage } from "../utils/getDishImage";

type Props = {
  item: MenuItem;
};

export default function MenuCard({ item }: Props) {
  return (
    <div className="bg-white border shadow border-gray-100 rounded-lg hover:shadow-lg transition-all duration-200 overflow-hidden hover:border-gray-200 flex flex-col">
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={getDishImage()}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-bold shadow-md">
          {formatPrice(item.price)}
        </div>
      </div>

      <div className="p-5 flex-1">
        <h3 className="text-lg font-serif font-semibold text-gray-800 mb-2">{item.name}</h3>
        <p className="text-gray-500 leading-relaxed">{item.description}</p>

        {item.isMarketPrice && (
          <span className="inline-block mt-3 text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
            Market Price
          </span>
        )}
      </div>
    </div>
  );
}
