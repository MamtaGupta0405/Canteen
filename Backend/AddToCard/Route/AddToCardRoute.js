import express from "express";

import {
  addToCart,
  getCart,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
  clearCart,
} from "../Controller/AddToCardController.js";

import isAuthorized from "../../Middleware/IsAuthorized.js";

const CartRouter = express.Router();

// Add To Cart
CartRouter.post("/addToCart/add/:productId", isAuthorized, addToCart);

// Get All Cart Products
CartRouter.get("/addToCart/all", isAuthorized, getCart);

// Increase Quantity
CartRouter.put("/addToCart/increase/:id", isAuthorized, increaseCartQuantity);

// Decrease Quantity
CartRouter.put("/addToCart/decrease/:id", isAuthorized, decreaseCartQuantity);

// Remove Product From Cart
CartRouter.delete("/addToCart/remove/:id", isAuthorized, removeFromCart);

// Clear Cart
CartRouter.delete("/addToCart/clear", isAuthorized, clearCart);

export default CartRouter;
