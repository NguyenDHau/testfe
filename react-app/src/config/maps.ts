import { Library } from "@googlemaps/js-api-loader";

export const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || "",
  libraries: ["places", "geometry"] as Library[],
  mapOptions: {
    center: { lat: 16.0583, lng: 108.2772 }, // Vietnam center
    zoom: 6,
    mapTypeId: "roadmap" as const,
  },
};
