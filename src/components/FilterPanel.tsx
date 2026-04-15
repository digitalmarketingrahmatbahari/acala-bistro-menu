import { type FilterType } from "../utils/menuFilters";

type FilterPanelProps = {
  filters: FilterType;
  onFiltersChange: (filters: FilterType) => void;
  onClose?: () => void;
};

export default function FilterPanel({ filters, onFiltersChange, onClose }: FilterPanelProps) {
  const updateFilter = <K extends keyof FilterType>(key: K, value: FilterType[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = filters.priceRange !== "all" || filters.dietary !== "all" || filters.showPopularOnly;

  return (
    <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-300 relative transition-all duration-300 ease-out animate-fade-in">
      {/* Optional close button */}
      {onClose && (
        <button
          type="button"
          title="close button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">Price Range</label>
          <select
            title="price"
            value={filters.priceRange}
            onChange={(e) => updateFilter("priceRange", e.target.value)}
            className="w-full px-1 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
          >
            <option value="all">All Prices</option>
            <option value="under100">Under 100k</option>
            <option value="100-200">100k - 200k</option>
            <option value="over200">Over 200k</option>
          </select>
        </div>

        {/* Dietary */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">Dietary</label>
          <select
            title="dietary"
            value={filters.dietary}
            onChange={(e) => updateFilter("dietary", e.target.value)}
            className="w-full px-1 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
          >
            <option value="all">All</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="gluten-free">Gluten Free</option>
          </select>
        </div>

        {/* Popular Items */}
        <div className="flex items-start">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.showPopularOnly}
              onChange={(e) => updateFilter("showPopularOnly", e.target.checked)}
              className="w-4 h-4 text-red-600 rounded"
            />
            <span className="text-sm font-medium text-gray-600">Show Popular Items Only</span>
          </label>
        </div>
      </div>
      {/* Reset Filters */}
      {hasActiveFilters && (
        <div className="mt-3 pt-3">
          <button
            type="button"
            onClick={() => onFiltersChange({ priceRange: "all", dietary: "all", showPopularOnly: false })}
            className="text-sm text-red-600 hover:text-red-700 cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
