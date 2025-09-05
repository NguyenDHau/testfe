export interface Location {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  description: string;
  rating: number;
}

export interface MapState {
  selectedLocationId: string | null;
  searchQuery: string;
  sortBy: "name" | "rating";
  sortOrder: "asc" | "desc";
  locations: Location[];
  filteredLocations: Location[];
}



