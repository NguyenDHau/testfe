import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./formSlice";
import mapReducer from "./mapSlice";

export const store = configureStore({
  reducer: {
    form: formReducer,
    map: mapReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
