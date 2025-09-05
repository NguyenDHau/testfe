import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { setSearchQuery, setSortBy, setSortOrder } from "../../store/mapSlice";

const SearchAndSort: React.FC = () => {
  const dispatch = useDispatch();
  const { searchQuery, sortBy, sortOrder, locations, filteredLocations } =
    useSelector((state: RootState) => state.map);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortBy(e.target.value as "name" | "rating"));
  };

  const handleSortOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortOrder(e.target.value as "asc" | "desc"));
  };

  const clearSearch = () => {
    dispatch(setSearchQuery(""));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Locations
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by name or description..."
              className="w-full px-4 py-2 pl-10 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Sort By */}
        <div className="lg:w-48">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={handleSortByChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="name">Name</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Sort Order */}
        <div className="lg:w-32">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Order
          </label>
          <select
            value={sortOrder}
            onChange={handleSortOrderChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="asc">
              {sortBy === "name" ? "A-Z" : "Low-High"}
            </option>
            <option value="desc">
              {sortBy === "name" ? "Z-A" : "High-Low"}
            </option>
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mt-4 flex flex-wrap items-center justify-between text-sm text-gray-600">
        <div className="flex items-center space-x-4">
          <span>
            Showing{" "}
            <span className="font-medium text-gray-900">
              {filteredLocations.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-900">
              {locations.length}
            </span>{" "}
            locations
          </span>
          {searchQuery && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
              Search: "{searchQuery}"
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2 mt-2 lg:mt-0">
          <span>Sorted by:</span>
          <span className="font-medium text-gray-900 capitalize">
            {sortBy} ({sortOrder === "asc" ? "ascending" : "descending"})
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-gray-900">
            {locations.length}
          </div>
          <div className="text-xs text-gray-600">Total Locations</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-blue-900">
            {filteredLocations.length}
          </div>
          <div className="text-xs text-blue-600">Filtered Results</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-yellow-900">
            {locations.length > 0
              ? (
                  locations.reduce((sum, loc) => sum + loc.rating, 0) /
                  locations.length
                ).toFixed(1)
              : "0"}
          </div>
          <div className="text-xs text-yellow-600">Avg Rating</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-green-900">
            {locations.length > 0
              ? Math.max(...locations.map((loc) => loc.rating)).toFixed(1)
              : "0"}
          </div>
          <div className="text-xs text-green-600">Top Rating</div>
        </div>
      </div>
    </div>
  );
};

export default SearchAndSort;



