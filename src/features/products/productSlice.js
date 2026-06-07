import { createSlice } from "@reduxjs/toolkit";
import productData from "./productData";

const initialState = {
  products: productData,
  filteredProducts: productData,
  searchQuery: "",
  selectedCategory: "All",
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    searchProduct: (state, action) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      state.filteredProducts = state.products.filter((product) =>
        product.name.toLowerCase().includes(query)
      );
    },
    filterCategory: (state, action) => {
      state.selectedCategory = action.payload;
      const categoryFiltered = state.products.filter((product) =>
        action.payload === "All" || product.category === action.payload
      );
      const query = state.searchQuery.toLowerCase();
      state.filteredProducts = categoryFiltered.filter((product) =>
        product.name.toLowerCase().includes(query)
      );
    },
  },
});

export const { searchProduct, filterCategory } = productSlice.actions;
export default productSlice.reducer;
