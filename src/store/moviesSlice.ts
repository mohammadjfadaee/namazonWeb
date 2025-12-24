import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { DataTypes } from "../modules/types_file";

interface MoviesState {
  moviesByCategory: {
    [key: string]: DataTypes[];
  };
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  moviesByCategory: {},
  loading: false,
  error: null,
};

export const fetchCategoryMovies = createAsyncThunk<
  { api: string; data: DataTypes[] }, // return type
  string                               // argument type
>("movies/fetchCategory", async (apiEndpoint: string) => {
  const res = await axios.get(apiEndpoint);
  return { api: apiEndpoint, data: res.data.results.slice(0, 7) };
});

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoryMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategoryMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.moviesByCategory[action.payload.api] = action.payload.data;
      })
      .addCase(fetchCategoryMovies.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch movies";
      });
  },
});

export default moviesSlice.reducer;
