import { createSlice } from '@reduxjs/toolkit';
import { fetchMovies } from './moviesThunks';

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    items: [],
    filteredItems: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    searchTerm: '',
  },
  reducers: {
    removeMovie: (state, action) => {
      const movieId = action.payload;
      state.items = state.items.filter(movie => movie.id !== movieId);
      state.filteredItems = state.filteredItems.filter(movie => movie.id !== movieId);
    },
    searchMovies: (state, action) => {
      state.searchTerm = action.payload;
      if (action.payload.trim() === '') {
        state.filteredItems = state.items;
      } else {
        const searchLower = action.payload.toLowerCase();
        state.filteredItems = state.items.filter(movie =>
          movie.name.toLowerCase().includes(searchLower)
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { removeMovie, searchMovies } = moviesSlice.actions;
export default moviesSlice.reducer;