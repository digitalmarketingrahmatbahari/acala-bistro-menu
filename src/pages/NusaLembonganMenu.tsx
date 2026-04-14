import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import MenuHeader from "../components/MenuHeader";
import FilterPanel from "../components/FilterPanel";
import { nusaLembonganMenu } from "../data/nusa-lembongan-menu";
import MenuList from "../components/MenuList";
import { matchesFilters, type FilterType } from "../utils/menuFilters";

export default function NusaLembonganMenu() {
  const [activeCategoryId, setActiveCategoryId] = useState(nusaLembonganMenu.categories[0]?.id || "");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [filters, setFilters] = useState<FilterType>({
    priceRange: "all",
    dietary: "all",
    showPopularOnly: false,
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const activeCategory = nusaLembonganMenu.categories.find((cat) => cat.id === activeCategoryId);

  const getAllMatchingItems = () => {
    const keyword = debouncedSearch.toLowerCase();
    if (!keyword && filters.priceRange === "all" && filters.dietary === "all" && !filters.showPopularOnly) return [];

    const matches: {
      id: string;
      name: string;
      description: string;
      price: string;
      categoryName: string;
      isMarketPrice?: boolean;
    }[] = [];

    nusaLembonganMenu.categories.forEach((category) => {
      category.items.forEach((item, index) => {
        const matchesSearch =
          !keyword || item.name.toLowerCase().includes(keyword) || item.description.toLowerCase().includes(keyword);

        const matchesFilter = matchesFilters(item, filters);

        if (matchesSearch && matchesFilter) {
          matches.push({
            id: `${category.id}-${index}`,
            name: item.name,
            description: item.description,
            price: item.price,
            categoryName: category.name,
          });
        }
      });
    });

    return matches;
  };

  const searchResults = getAllMatchingItems();
  const isSearching =
    debouncedSearch.length > 0 || filters.priceRange !== "all" || filters.dietary !== "all" || filters.showPopularOnly;

  const filteredItems =
    !isSearching && activeCategory
      ? activeCategory.items.filter((item) => {
          const keyword = debouncedSearch.toLowerCase();
          const matchesSearch =
            !keyword || item.name.toLowerCase().includes(keyword) || item.description.toLowerCase().includes(keyword);
          const matchesFilter = matchesFilters(item, filters);
          return matchesSearch && matchesFilter;
        })
      : [];

  if (!nusaLembonganMenu.categories.length) {
    return <div className="min-h-screen flex items-center justify-center">No menu data available</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      <Sidebar
        categories={nusaLembonganMenu.categories}
        activeCategoryId={activeCategoryId}
        onCategoryChange={setActiveCategoryId}
        title="Acala Nusa Lembongan"
        subtitle="Refined Tropical Dining"
      />

      <main className="flex-1 p-6 md:p-12">
        <MenuHeader
          title={isSearching ? `Results (${searchResults.length})` : activeCategory?.name}
          isEmpty={!isSearching && activeCategory?.items.length === 0}
          search={search}
          onSearchChange={setSearch}
          onFilterClick={() => setShowFilters(!showFilters)}
          filterActive={filters.priceRange !== "all" || filters.dietary !== "all" || filters.showPopularOnly}
        />

        {/* Filter Panel */}
        {showFilters && (
          <FilterPanel filters={filters} onFiltersChange={setFilters} onClose={() => setShowFilters(false)} />
        )}

        {isSearching ? (
          searchResults.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No items match your search or filters</div>
          ) : (
            Object.entries(
              searchResults.reduce(
                (acc, item) => {
                  if (!acc[item.categoryName]) acc[item.categoryName] = [];
                  acc[item.categoryName].push(item);
                  return acc;
                },
                {} as Record<string, typeof searchResults>,
              ),
            ).map(([categoryName, items]) => (
              <div key={categoryName} className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-3 pb-2 border-b">{categoryName}</h3>
                <MenuList items={items} />
              </div>
            ))
          )
        ) : (
          <MenuList items={filteredItems} />
        )}
      </main>
    </div>
  );
}
