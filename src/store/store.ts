import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import listSlice from "./listSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    list : listSlice,
  
  },
});




// Types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
