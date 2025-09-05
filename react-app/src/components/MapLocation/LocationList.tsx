import React from "react";
import { List } from "react-window";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { setSelectedLocation } from "../../store/mapSlice";

interface LocationItemProps {
  index: number;
  style: React.CSSProperties;
}


const LocationItem: React.FC<LocationItemProps> = ({ index, style }) => {
  const dispatch = useDispatch();
  const { filteredLocations, selectedLocationId } = useSelector(
    (state: RootState) => state.map
  );
  const location = filteredLocations[index];
  const isSelected = selectedLocationId === location.id;

  const handleClick = () => {
    dispatch(setSelectedLocation(location.id));
  };

  return (
    <div style={style}>
      <div
        onClick={handleClick}
        className={`p-4 m-2 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${
          isSelected
            ? "border-blue-500 bg-blue-50 shadow-md"
            : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        <div className="flex justify-between items-start mb-2">
          <h3
            className={`font-semibold text-lg ${
              isSelected ? "text-blue-700" : "text-gray-800"
            }`}
          >
            {location.name}
          </h3>
          <div className="flex items-center space-x-1 ml-2">
            <span className="text-yellow-500">★</span>
            <span
              className={`font-medium ${
                isSelected ? "text-blue-600" : "text-gray-700"
              }`}
            >
              {location.rating}
            </span>
          </div>
        </div>

        <p
          className={`text-sm mb-3 line-clamp-2 ${
            isSelected ? "text-blue-600" : "text-gray-600"
          }`}
        >
          {location.description}
        </p>

        <div className="flex justify-between items-center text-xs">
          <span className={`${isSelected ? "text-blue-500" : "text-gray-500"}`}>
            📍 {location.location.lat.toFixed(4)},{" "}
            {location.location.lng.toFixed(4)}
          </span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              isSelected
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            ID: {location.id}
          </span>
        </div>
      </div>
    </div>
  );
};

const LocationList: React.FC = () => {
  const { filteredLocations, selectedLocationId } = useSelector(
    (state: RootState) => state.map
  );


  if (filteredLocations.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-4">📍</div>
          <div className="text-gray-600 text-lg font-medium">
            No locations found
          </div>
          <div className="text-gray-500 text-sm mt-2">
            Try adjusting your search criteria
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-96 bg-gray-50 rounded-lg overflow-hidden">
      <div className="p-4 bg-white border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">
          Locations ({filteredLocations.length})
        </h2>
        {selectedLocationId && (
          <p className="text-sm text-blue-600 mt-1">
            Selected:{" "}
            {filteredLocations.find((l) => l.id === selectedLocationId)?.name}
          </p>
        )}
      </div>

      <List
        rowCount={filteredLocations.length}
        rowHeight={120}
        rowComponent={LocationItem}
        rowProps={{}}
        defaultHeight={320}
        className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
      />
    </div>
  );
};

export default LocationList;

