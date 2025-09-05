import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setLocations } from "../store/mapSlice";
import { Location } from "../types/location";

export const useLocationData = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLocations = async () => {
      try {
        setLoading(true);
        // Load location.json from public folder
        const response = await fetch("/location.json");
        if (!response.ok) {
          throw new Error("Failed to load location data");
        }
        const locations: Location[] = await response.json();
        dispatch(setLocations(locations));
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error loading locations:", err);
      } finally {
        setLoading(false);
      }
    };

    loadLocations();
  }, [dispatch]);

  return { loading, error };
};



