
import React from "react";
import { useDispatch } from "react-redux";
import {
  increaseCartQuantityThunk,
  decreaseCartQuantityThunk,
  removeFromCartThunk
} from "../../Store/AddToCard/CartApi";

import {
  Plus,
  Minus,
  Trash2,
  Clock,
  ShoppingBag
} from "lucide-react";

import toast from "react-hot-toast";

export const AddtoCartCard = ({ cartItem }) => {

  const dispatch = useDispatch();

  const product = cartItem?.productId;

  // Increase Quantity
  const handleIncrease = async () => {
    try {
      await dispatch(
        increaseCartQuantityThunk(cartItem._id)
      ).unwrap();

      toast.success("Quantity increased!");
    } catch (error) {
      toast.error(error || "Failed to increase quantity");
    }
  };

  // Decrease Quantity
  const handleDecrease = async () => {
    try {
      await dispatch(
        decreaseCartQuantityThunk(cartItem._id)
      ).unwrap();

      toast.success("Quantity decreased!");
    } catch (error) {
      toast.error(error || "Failed to decrease quantity");
    }
  };

  // Remove Product
  const handleRemove = async () => {
    try {
      await dispatch(
        removeFromCartThunk(cartItem._id)
      ).unwrap();

      toast.success("Product removed from cart!");
    } catch (error) {
      toast.error(error || "Failed to remove product");
    }
  };

  if (!product) return null;

  return (
    <div className="bg-white rounded-3xl shadow-md border border-orange-100 p-4 md:p-5 hover:shadow-lg transition">

      <div className="flex flex-col sm:flex-row gap-5">

        {/* Product Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.productName}
            className="w-full sm:w-36 h-36 object-cover rounded-2xl"
          />

          <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Food
          </span>
        </div>

        {/* Product Details */}
        <div className="flex-1">

          <div className="flex justify-between gap-3">

            <div>
              <h2 className="text-xl font-extrabold text-gray-800">
                {product.productName}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {product.category}
              </p>
            </div>

            {/* Remove Button */}
            <button
              onClick={handleRemove}
              className="text-red-500 hover:bg-red-50 p-2 rounded-xl h-fit transition"
              title="Remove from cart"
            >
              <Trash2 size={20} />
            </button>

          </div>

          <p className="text-sm text-gray-500 mt-3 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Quantity */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

            <div>
              <p className="text-xs text-gray-400 font-semibold">
                PRICE
              </p>

              <h3 className="text-2xl font-extrabold text-orange-600">
                ₹{product.price}
              </h3>
            </div>

            {/* Quantity Buttons */}
            <div className="flex items-center border border-orange-200 rounded-xl overflow-hidden">

              <button
                onClick={handleDecrease}
                className="p-3 text-orange-600 hover:bg-orange-100 transition"
                title="Decrease quantity"
              >
                <Minus size={17} />
              </button>

              <span className="px-4 font-bold text-gray-800">
                {cartItem.quantity}
              </span>

              <button
                onClick={handleIncrease}
                className="p-3 text-orange-600 hover:bg-orange-100 transition"
                title="Increase quantity"
              >
                <Plus size={17} />
              </button>

            </div>

          </div>

          {/* Subtotal */}
          <div className="border-t border-orange-100 mt-5 pt-4 flex justify-between items-center">

            <span className="text-sm text-gray-500 font-semibold">
              Subtotal
            </span>

            <span className="text-lg font-extrabold text-gray-800">
              ₹{product.price * cartItem.quantity}
            </span>

          </div>

        </div>
      </div>
    </div>
  );
};
