import React, { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { setSelectedLocation } from "../../store/mapSlice";
import { GOOGLE_MAPS_CONFIG } from "../../config/maps";
import { Location } from "../../types/location";

const GoogleMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<Map<string, google.maps.Marker>>(new Map());
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);

  const dispatch = useDispatch();
  const { filteredLocations, selectedLocationId } = useSelector(
    (state: RootState) => state.map
  );

  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize Google Maps
  useEffect(() => {
    const initMap = async () => {
      try {
        const loader = new Loader({
          apiKey: GOOGLE_MAPS_CONFIG.apiKey,
          version: "weekly",
          libraries: GOOGLE_MAPS_CONFIG.libraries,
        });

        await loader.load();

        if (mapRef.current) {
          const map = new google.maps.Map(
            mapRef.current,
            GOOGLE_MAPS_CONFIG.mapOptions
          );
          mapInstanceRef.current = map;

          // Initialize InfoWindow
          infoWindowRef.current = new google.maps.InfoWindow();

          setIsLoaded(true);
        }
      } catch (err) {
        setError("Failed to load Google Maps");
        console.error("Error loading Google Maps:", err);
      }
    };

    initMap();
  }, []);

  // Update markers when locations change
  useEffect(() => {
    if (!isLoaded || !mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current.clear();

    // Add new markers
    filteredLocations.forEach((location: Location) => {
      const marker = new google.maps.Marker({
        position: { lat: location.location.lat, lng: location.location.lng },
        map: mapInstanceRef.current,
        title: location.name,
        icon: {
          url:
            selectedLocationId === location.id
              ? "https://maps.google.com/mapfiles/ms/icons/red-dot.png"
              : "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
          scaledSize: new google.maps.Size(32, 32),
        },
      });

      // Add click listener
      marker.addListener("click", () => {
        dispatch(setSelectedLocation(location.id));

        // Show info window
        if (infoWindowRef.current) {
          infoWindowRef.current.setContent(`
            <div style="padding: 8px; max-width: 250px;">
              <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">${location.name}</h3>
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #666;">${location.description}</p>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #ffa500;">★</span>
                <span style="font-weight: bold;">${location.rating}</span>
              </div>
            </div>
          `);
          infoWindowRef.current.open(mapInstanceRef.current, marker);
        }
      });

      markersRef.current.set(location.id, marker);
    });

    // Adjust map bounds to fit all markers
    if (filteredLocations.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      filteredLocations.forEach((location) => {
        bounds.extend({
          lat: location.location.lat,
          lng: location.location.lng,
        });
      });
      mapInstanceRef.current?.fitBounds(bounds);
    }
  }, [isLoaded, filteredLocations, selectedLocationId, dispatch]);

  // Fly to selected location
  useEffect(() => {
    if (!isLoaded || !mapInstanceRef.current || !selectedLocationId) return;

    const selectedLocation = filteredLocations.find(
      (loc) => loc.id === selectedLocationId
    );
    if (selectedLocation) {
      mapInstanceRef.current.panTo({
        lat: selectedLocation.location.lat,
        lng: selectedLocation.location.lng,
      });
      mapInstanceRef.current.setZoom(12);

      // Update marker colors
      markersRef.current.forEach((marker, id) => {
        marker.setIcon({
          url:
            id === selectedLocationId
              ? "https://maps.google.com/mapfiles/ms/icons/red-dot.png"
              : "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
          scaledSize: new google.maps.Size(32, 32),
        });
      });
    }
  }, [selectedLocationId, filteredLocations, isLoaded]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
        <div className="text-center">
          <div className="text-red-500 text-lg font-semibold mb-2">
            Map Error
          </div>
          <div className="text-gray-600">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
      <div ref={mapRef} className="w-full h-full" />

      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <div className="text-gray-600">Loading map...</div>
          </div>
        </div>
      )}

      {/* Map Stats */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-3">
        <div className="text-sm font-semibold text-gray-800">
          {filteredLocations.length} locations
        </div>
        {selectedLocationId && (
          <div className="text-xs text-blue-600 mt-1">
            Selected:{" "}
            {filteredLocations.find((l) => l.id === selectedLocationId)?.name}
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleMap;



