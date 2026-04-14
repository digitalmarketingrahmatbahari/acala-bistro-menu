type Props = {
  title?: string;
  isEmpty?: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  onFilterClick?: () => void;
  filterActive?: boolean;
};

export default function MenuHeader({
  title,
  isEmpty,
  search,
  onSearchChange,
  onFilterClick,
  filterActive = false,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
      <div className="text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-serif text-red-600">{title}</h2>
        {isEmpty && <p className="text-gray-500 mt-2">Coming soon...</p>}
      </div>

      <div className="flex gap-3 w-full md:w-auto">
        {onFilterClick && (
          <button
            type="button"
            onClick={onFilterClick}
            className={`px-4 py-2 hover:bg-red-600 hover:text-white hover:border-red-600 duration-300 rounded-lg border transition flex items-center gap-2 cursor-pointer ${
              filterActive ? "bg-red-600 text-white border-red-600" : "text-gray-600 border-gray-300 bg-gray-50"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Filters
            {filterActive && (
              <span className="ml-1 px-1.5 py-0.5 bg-white text-red-600 text-xs rounded-full font-bold">•</span>
            )}
          </button>
        )}

        <div className="flex-1 w-60 lg:w-80">
          <input
            type="text"
            placeholder="Search menu..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-800 placeholder-gray-600"
          />
        </div>
      </div>
    </div>
  );
}
