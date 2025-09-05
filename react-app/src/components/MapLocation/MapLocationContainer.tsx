import React from "react";
import { useLocationData } from "../../hooks/useLocationData";
import GoogleMap from "./GoogleMap";
import LocationList from "./LocationList";
import SearchAndSort from "./SearchAndSort";

const MapLocationContainer: React.FC = () => {
  const { loading, error } = useLocationData();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Loading Locations
          </h2>
          <p className="text-gray-600">
            Please wait while we load the location data...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Error Loading Data
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Vietnam Locations Explorer
          </h1>
          <p className="text-lg text-gray-600">
            Discover amazing places across Vietnam with interactive map and
            detailed information
          </p>
        </div>

        {/* Search and Sort Controls */}
        <SearchAndSort />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              Interactive Map
            </h2>
            <GoogleMap />

            {/* Map Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">
                Map Instructions:
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Click on any marker to view location details</li>
                <li>• Selected locations are highlighted in red</li>
                <li>
                  • Map automatically adjusts to show all filtered locations
                </li>
                <li>• Use mouse wheel to zoom, drag to pan</li>
              </ul>
            </div>
          </div>

          {/* Location List Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              Location List
            </h2>
            <LocationList />

            {/* List Instructions */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-medium text-green-900 mb-2">
                List Features:
              </h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Click any location to select and view on map</li>
                <li>• Virtualized scrolling for optimal performance</li>
                <li>• Auto-scroll to selected location</li>
                <li>• Real-time search and sorting</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Performance Info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Performance Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-purple-600 text-2xl mb-2">🚀</div>
              <h4 className="font-medium text-purple-900">Virtualized List</h4>
              <p className="text-sm text-purple-700 mt-1">
                Efficiently handles large datasets with react-window
              </p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-orange-600 text-2xl mb-2">🔍</div>
              <h4 className="font-medium text-orange-900">Smart Search</h4>
              <p className="text-sm text-orange-700 mt-1">
                Real-time filtering by name and description
              </p>
            </div>
            <div className="text-center p-4 bg-indigo-50 rounded-lg">
              <div className="text-indigo-600 text-2xl mb-2">🔄</div>
              <h4 className="font-medium text-indigo-900">Live Sync</h4>
              <p className="text-sm text-indigo-700 mt-1">
                Bidirectional synchronization between map and list
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapLocationContainer;



