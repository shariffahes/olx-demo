import { CategoryAPI } from "@/services/endpoints";
import { flattenCategories } from "@/services/utils";
import { Category, CategorySlice } from "@/types/category.type";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: CategorySlice = {
  categories: [],
  loading: false,
  error: null,
  flattenedCategories: {}
}

export const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<{categories: Category[]}>) => {
      state.categories = action.payload.categories;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
        state.flattenedCategories = flattenCategories(action.payload);
        state.error = null
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.categories = [];
        state.flattenedCategories = {};
        state.error = action.error.message || "Failed to fetch categories";
      })
  }
})

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await CategoryAPI.getCategories();
    return response.data;
  }
)

export const { setCategories } = categoriesSlice.actions;
