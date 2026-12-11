import axiosInstance from "../../../axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

// ADD PRODUCT
export const createProductThunk = createAsyncThunk(
  "product/add",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/add-product", formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Product creation failed",
      );
    }
  },
);

// GET ALL PRODUCTS
export const getAllProductsThunk = createAsyncThunk(
  "product/all",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/all-products");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products",
      );
    }
  },
);

// GET SINGLE PRODUCT
export const getSingleProductThunk = createAsyncThunk(
  "product/single",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/product-details/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Product not found",
      );
    }
  },
);

// UPDATE PRODUCT
export const updateProductThunk = createAsyncThunk(
  "product/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/update-product/${id}`,
        formData,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Product update failed",
      );
    }
  },
);

// DELETE PRODUCT
export const deleteProductThunk = createAsyncThunk(
  "product/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/delete-product/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Product deletion failed",
      );
    }
  },
);

// LIKE / UNLIKE PRODUCT
export const toggleProductLikeThunk = createAsyncThunk(
  "product/toggleLike",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/like/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to like product",
      );
    }
  },
);

// GET ALL LIKED PRODUCTS
export const getLikedProductsThunk = createAsyncThunk(
  "product/likedProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/liked-products");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch liked products",
      );
    }
  },
);

// SEARCH PRODUCTS (advanced: filters + sort + pagination)
// dispatch(searchProductsThunk({ q: "pizza", category: "snacks", minPrice: 50,
//          maxPrice: 300, maxPrepTime: 20, sort: "price_asc", page: 1, limit: 12 }))
export const searchProductsThunk = createAsyncThunk(
  "product/search",
  async (params = {}, { rejectWithValue }) => {
    try {
      // Khaali / undefined values query se hata do
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(
          ([, v]) => v !== undefined && v !== null && v !== "",
        ),
      );

      const response = await axiosInstance.get("/search-products", {
        params: cleanParams,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Search failed");
    }
  },
);

// SEARCH SUGGESTIONS (navbar autocomplete)
// dispatch(searchSuggestionsThunk("pi"))
export const searchSuggestionsThunk = createAsyncThunk(
  "product/searchSuggestions",
  async (q, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/search-suggestions", {
        params: { q },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch suggestions",
      );
    }
  },
);
