import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import listSlice from "./listSlice";
import searchReducer from "./searchSlice";
import modalReducer from "./modalSlice";
import moviesReducer from "./moviesSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    list : listSlice,
    search: searchReducer,
    modal: modalReducer,
    movies: moviesReducer,
  },
});




// Types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
