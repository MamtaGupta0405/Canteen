import { createSlice } from "@reduxjs/toolkit";

import {
  createProductThunk,
  getAllProductsThunk,
  getSingleProductThunk,
  updateProductThunk,
  deleteProductThunk,
  toggleProductLikeThunk,
  getLikedProductsThunk,
  searchProductsThunk,
  searchSuggestionsThunk,
} from "./ProductApi";

const initialState = {
  products: [],
  product: null,
  selectedProduct: null,

  // LIKE / WISHLIST
  likedProducts: [],

  // SEARCH
  searchResults: [],
  searchQuery: "",
  searchTotal: 0,
  searchPagination: null,
  searchFilters: null, // { priceRange, prepTimeRange, categories }
  fallbackProducts: [], // search mein kuch na mile to popular products
  searchLoading: false,
  searchError: null,

  // AUTOCOMPLETE
  suggestions: [],
  suggestionCategories: [],

  loading: false,
  error: null,
  success: false,
  message: "",

  isEditPopUp: false,
  isDeletePopUp: false,
  isCreatePopUp: false,
};

const ProductSlice = createSlice({
  name: "product",
  initialState,

  reducers: {
    openEditPopUp: (state, action) => {
      state.selectedProduct = action.payload;
      state.isEditPopUp = true;
    },

    closeEditPopUp: (state) => {
      state.isEditPopUp = false;
      state.selectedProduct = null;
    },

    openDeletePopUp: (state, action) => {
      state.selectedProduct = action.payload;
      state.isDeletePopUp = true;
    },

    closeDeletePopUp: (state) => {
      state.isDeletePopUp = false;
      state.selectedProduct = null;
    },

    openCreatePopUp: (state) => {
      state.isCreatePopUp = true;
    },

    closeCreatePopUp: (state) => {
      state.isCreatePopUp = false;
    },

    // Search page se bahar jaate waqt ya search clear karte waqt
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchQuery = "";
      state.searchTotal = 0;
      state.searchPagination = null;
      state.searchFilters = null;
      state.fallbackProducts = [];
      state.searchError = null;
    },

    // Dropdown band karte waqt
    clearSuggestions: (state) => {
      state.suggestions = [];
      state.suggestionCategories = [];
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE PRODUCT
      .addCase(createProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
        state.products.unshift(action.payload.product);
      })
      .addCase(createProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL PRODUCTS
      .addCase(getAllProductsThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
      })
      .addCase(getAllProductsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET SINGLE PRODUCT
      .addCase(getSingleProductThunk.fulfilled, (state, action) => {
        state.product = action.payload.product;
      })

      // UPDATE PRODUCT
      .addCase(updateProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;

        const updatedProduct = action.payload.product;

        state.products = state.products.map((item) =>
          item._id === updatedProduct._id ? updatedProduct : item,
        );

        // Search results mein bhi update karo
        state.searchResults = state.searchResults.map((item) =>
          item._id === updatedProduct._id ? updatedProduct : item,
        );

        state.selectedProduct = null;
        state.isEditPopUp = false;
      })
      .addCase(updateProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE PRODUCT
      .addCase(deleteProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;

        state.products = state.products.filter(
          (item) => item._id !== action.meta.arg,
        );

        state.likedProducts = state.likedProducts.filter(
          (item) => item._id !== action.meta.arg,
        );

        // Search results se bhi hatao
        const beforeCount = state.searchResults.length;
        state.searchResults = state.searchResults.filter(
          (item) => item._id !== action.meta.arg,
        );
        if (state.searchResults.length < beforeCount) {
          state.searchTotal = Math.max(state.searchTotal - 1, 0);
        }

        state.selectedProduct = null;
        state.isDeletePopUp = false;
      })
      .addCase(deleteProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LIKE / UNLIKE PRODUCT
      .addCase(toggleProductLikeThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(toggleProductLikeThunk.fulfilled, (state, action) => {
        const { product, isLiked } = action.payload;

        // Update product in all products
        state.products = state.products.map((item) =>
          item._id === product._id ? product : item,
        );

        // Update product in search results
        state.searchResults = state.searchResults.map((item) =>
          item._id === product._id ? product : item,
        );

        // Update single product
        if (state.product?._id === product._id) {
          state.product = product;
        }

        // Update wishlist
        if (isLiked) {
          const alreadyExists = state.likedProducts.some(
            (item) => item._id === product._id,
          );

          if (!alreadyExists) {
            state.likedProducts.unshift(product);
          }
        } else {
          state.likedProducts = state.likedProducts.filter(
            (item) => item._id !== product._id,
          );
        }
      })
      .addCase(toggleProductLikeThunk.rejected, (state, action) => {
        state.error = action.payload;
      })

      // GET ALL LIKED PRODUCTS
      .addCase(getLikedProductsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLikedProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.likedProducts = action.payload.products;
      })
      .addCase(getLikedProductsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // SEARCH PRODUCTS
      .addCase(searchProductsThunk.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
      })
      .addCase(searchProductsThunk.fulfilled, (state, action) => {
        const {
          query,
          totalProducts,
          products,
          fallbackProducts,
          pagination,
          filters,
        } = action.payload;

        state.searchLoading = false;
        state.searchQuery = query;
        state.searchTotal = totalProducts;
        state.searchResults = products;
        state.fallbackProducts = fallbackProducts || [];
        state.searchPagination = pagination;
        state.searchFilters = filters;
      })
      .addCase(searchProductsThunk.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = action.payload;
      })

      // SEARCH SUGGESTIONS
      .addCase(searchSuggestionsThunk.fulfilled, (state, action) => {
        state.suggestions = action.payload.suggestions;
        state.suggestionCategories = action.payload.categories || [];
      })
      .addCase(searchSuggestionsThunk.rejected, (state) => {
        state.suggestions = [];
        state.suggestionCategories = [];
      });
  },
});

export const {
  openEditPopUp,
  closeEditPopUp,
  openDeletePopUp,
  closeDeletePopUp,
  closeCreatePopUp,
  openCreatePopUp,
  clearSearch,
  clearSuggestions,
} = ProductSlice.actions;

const ProductReducer = ProductSlice.reducer;

export default ProductReducer;
