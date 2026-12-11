import express from "express";

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  toggleProductLike,
  getLikedProducts,
  searchProducts,
  searchSuggestions,
} from "../Controller/ProductController.js";

import isAuthorized from "../../Middleware/IsAuthorized.js";
import isCanteenOwner from "../../Middleware/IsCanteenOwner.js";

const ProductRouter = express.Router();

// ================= Public Routes =================
ProductRouter.get("/all-products", getAllProducts);

// Search (advanced) + autocomplete suggestions
// GET /search-products?q=pizza&category=snacks&minPrice=50&maxPrice=300&sort=relevance&page=1&limit=12
ProductRouter.get("/search-products", searchProducts);
// GET /search-suggestions?q=pi
ProductRouter.get("/search-suggestions", searchSuggestions);

ProductRouter.get("/product-details/:id", getSingleProduct);

// ================= User Routes =================
// Like / Unlike
ProductRouter.put("/like/:id", isAuthorized, toggleProductLike);

// Get All Liked Products
ProductRouter.get("/liked-products", isAuthorized, getLikedProducts);

// ================= Canteen Owner Routes =================
ProductRouter.post("/add-product", isAuthorized, isCanteenOwner, createProduct);

ProductRouter.put(
  "/update-product/:id",
  isAuthorized,
  isCanteenOwner,
  updateProduct,
);

ProductRouter.delete(
  "/delete-product/:id",
  isAuthorized,
  isCanteenOwner,
  deleteProduct,
);

export default ProductRouter;
