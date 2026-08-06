import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './booksSlice';

// Redux store setup
export const store = configureStore({
  reducer: {
    books: booksReducer,
  },
});