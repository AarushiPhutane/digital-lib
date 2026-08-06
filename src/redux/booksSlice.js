import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_BOOKS } from '../utils/mockBooks';

// Slice managing global library state
const booksSlice = createSlice({
  name: 'books',
  initialState: {
    list: INITIAL_BOOKS,
  },
  reducers: {
    // Adds a new book to the BEGINNING of the list (as required)
    addBook: (state, action) => {
      state.list.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;