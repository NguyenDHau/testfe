import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MapState, Location } from "../types/location";

const initialState: MapState = {
  selectedLocationId: null,
  searchQuery: "",
  sortBy: "name",
  sortOrder: "asc",
  locations: [],
  filteredLocations: [],
};

const mapSlice = createSlice({
  name: "map",
  initialState,
  reducers: {
    setLocations: (state, action: PayloadAction<Location[]>) => {
      state.locations = action.payload;
      state.filteredLocations = action.payload;
    },
    setSelectedLocation: (state, action: PayloadAction<string | null>) => {
      state.selectedLocationId = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      // Filter locations based on search query
      if (action.payload.trim() === "") {
        state.filteredLocations = state.locations;
      } else {
        const query = action.payload.toLowerCase();
        state.filteredLocations = state.locations.filter(
          (location) =>
            location.name.toLowerCase().includes(query) ||
            location.description.toLowerCase().includes(query)
        );
      }
      // Apply current sorting
      mapSlice.caseReducers.applySorting(state);
    },
    setSortBy: (state, action: PayloadAction<"name" | "rating">) => {
      state.sortBy = action.payload;
      mapSlice.caseReducers.applySorting(state);
    },
    setSortOrder: (state, action: PayloadAction<"asc" | "desc">) => {
      state.sortOrder = action.payload;
      mapSlice.caseReducers.applySorting(state);
    },
    applySorting: (state) => {
      state.filteredLocations.sort((a, b) => {
        let comparison = 0;

        if (state.sortBy === "name") {
          comparison = a.name.localeCompare(b.name);
        } else if (state.sortBy === "rating") {
          comparison = a.rating - b.rating;
        }

        return state.sortOrder === "asc" ? comparison : -comparison;
      });
    },
  },
});

export const {
  setLocations,
  setSelectedLocation,
  setSearchQuery,
  setSortBy,
  setSortOrder,
} = mapSlice.actions;

export default mapSlice.reducer;



