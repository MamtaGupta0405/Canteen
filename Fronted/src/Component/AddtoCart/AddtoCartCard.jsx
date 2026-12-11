import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  increaseCartQuantityThunk,
  decreaseCartQuantityThunk,
  removeFromCartThunk,
} from "../../Store/AddToCard/CartApi";

import { Plus, Minus, Trash2, Loader2 } from "lucide-react";

import toast from "react-hot-toast";

export const AddtoCartCard = ({ cartItem }) => {
  const dispatch = useDispatch();

  // true jab tak koi request chal rahi ho (double click rokne ke liye)
  const [busy, setBusy] = useState(false);

  const product = cartItem?.productId;

  // Increase Quantity
  const handleIncrease = async () => {
    try {
      setBusy(true);
      await dispatch(increaseCartQuantityThunk(cartItem._id)).unwrap();
    } catch (error) {
      toast.error(error || "Failed to increase quantity");
    } finally {
      setBusy(false);
    }
  };

  // Decrease Quantity
  const handleDecrease = async () => {
    try {
      setBusy(true);
      await dispatch(decreaseCartQuantityThunk(cartItem._id)).unwrap();
    } catch (error) {
      toast.error(error || "Failed to decrease quantity");
    } finally {
      setBusy(false);
    }
  };

  // Remove Product
  const handleRemove = async () => {
    try {
      setBusy(true);
      await dispatch(removeFromCartThunk(cartItem._id)).unwrap();
      toast.success("Product removed from cart!");
    } catch (error) {
      toast.error(error || "Failed to remove product");
      setBusy(false);
    }
  };

  if (!product) return null;

  return (
    <div
      className={`bg-white rounded-3xl border border-orange-100 shadow-md hover:shadow-lg p-4 sm:p-5 transition ${
        busy ? "opacity-80" : ""
      }`}
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
        {/* Product Image */}
        <div className="relative shrink-0">
          <img
            src={product.image}
            alt={product.productName}
            className="w-full sm:w-32 h-40 sm:h-32 object-cover rounded-2xl"
          />

          {product.category && (
            <span className="absolute top-2 left-2 bg-white/95 text-orange-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
              {product.category}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-gray-900 truncate">
                {product.productName}
              </h2>

              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {product.description}
              </p>
            </div>

            {/* Remove Button */}
            <button
              onClick={handleRemove}
              disabled={busy}
              className="shrink-0 w-10 h-10 rounded-xl text-red-500 bg-red-50 hover:bg-red-500 hover:text-white flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed"
              title="Remove from cart"
            >
              <Trash2 size={18} />
            </button>
          </div>

          {/* Price, Quantity, Subtotal */}
          <div className="flex flex-wrap items-end justify-between gap-4 mt-4 pt-4 border-t border-gray-100">
            <div>
              <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">
                Price
              </p>
              <p className="text-lg font-extrabold text-orange-600">
                ₹{product.price}
              </p>
            </div>

            {/* Quantity Buttons */}
            <div className="flex items-center gap-1 bg-orange-50 border border-orange-100 rounded-xl p-1">
              <button
                onClick={handleDecrease}
                disabled={busy}
                className="w-9 h-9 rounded-lg bg-white text-orange-600 shadow-sm hover:bg-orange-500 hover:text-white flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed"
                title="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span className="w-10 text-center font-extrabold text-gray-900">
                {busy ? (
                  <Loader2
                    size={16}
                    className="animate-spin text-orange-500 mx-auto"
                  />
                ) : (
                  cartItem.quantity
                )}
              </span>

              <button
                onClick={handleIncrease}
                disabled={busy}
                className="w-9 h-9 rounded-lg bg-white text-orange-600 shadow-sm hover:bg-orange-500 hover:text-white flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed"
                title="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="text-right">
              <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">
                Subtotal
              </p>
              <p className="text-lg font-extrabold text-gray-900">
                ₹{product.price * cartItem.quantity}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
