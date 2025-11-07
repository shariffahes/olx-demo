import { configureStore } from '@reduxjs/toolkit';
import { categoriesSlice } from './slices/categoriesSlice';

export const store = configureStore({
  reducer: {
    categories: categoriesSlice.reducer,
  },
});

export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch'];
