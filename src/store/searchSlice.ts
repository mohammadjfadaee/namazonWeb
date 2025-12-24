import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { baseUrl, apiKey } from "../modules/ApiLiks";

export const fetchSearchResults = createAsyncThunk(
  "search/fetch",
  async (query: string) => {
    const res = await axios.get(
      `${baseUrl}/search/multi?query=${query}&api_key=${apiKey}`
    );
    return res.data.results || [];
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchQuery: "",
    searchResults: [],
    isSearching: false,
  },
  reducers: {
    setQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.isSearching = action.payload.length > 0;
    },
    clearSearch: (state) => {
      state.searchQuery = "";
      state.searchResults = [];
      state.isSearching = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSearchResults.fulfilled, (state, action) => {
      state.searchResults = action.payload;
    });
  },
});

export const { setQuery, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
