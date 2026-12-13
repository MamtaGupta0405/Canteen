import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  increaseCartQuantityThunk,
  decreaseCartQuantityThunk,
  removeFromCartThunk,
} from "../../Store/AddToCard/CartApi";
import { Plus, Minus, Trash2, Loader2, Tag } from "lucide-react";
import toast from "react-hot-toast";

export const AddtoCartCard = ({ cartItem, index = 0 }) => {
  const dispatch = useDispatch();
  const [busy, setBusy] = useState(false);

  const product = cartItem?.productId;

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
    <article
      className={`cart-up group relative overflow-hidden bg-white rounded-[1.75rem] border border-orange-100/90 shadow-md shadow-orange-900/5 hover:shadow-xl hover:shadow-orange-500/10 hover:border-orange-300 hover:-translate-y-1 p-4 sm:p-5 transition-all duration-300 ${
        busy ? "opacity-80 scale-[0.995]" : ""
      }`}
      style={{ "--d": `${Math.min(index, 8) * 80}ms` }}
    >
      {/* Subtle Hover Top Accent */}
      <div className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r from-orange-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
        {/* Product Image */}
        <div className="relative shrink-0 overflow-hidden rounded-2xl border border-orange-100 bg-orange-50">
          <img
            src={product.image}
            alt={product.productName}
            className="w-full sm:w-36 h-44 sm:h-36 object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {product.category && (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 backdrop-blur-xs text-orange-700 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-sm border border-orange-100">
              <Tag size={10} className="text-orange-500" />
              {product.category}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="cart-display text-xl font-extrabold text-[#2b1608] truncate group-hover:text-orange-600 transition-colors">
                {product.productName}
              </h2>

              <p className="text-xs sm:text-sm text-[#7c5840] mt-1 line-clamp-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Remove Button */}
            <button
              type="button"
              onClick={handleRemove}
              disabled={busy}
              aria-label={`Remove ${product.productName}`}
              title="Remove from cart"
              className="group/del shrink-0 w-10 h-10 rounded-2xl border border-red-100 text-red-500 bg-red-50/80 hover:bg-red-500 hover:text-white hover:shadow-md hover:shadow-red-500/25 active:scale-90 flex items-center justify-center transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Trash2
                size={17}
                className="transition-transform duration-300 group-hover/del:rotate-12"
              />
            </button>
          </div>

          {/* Price, Quantity Stepper, Subtotal */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-dashed border-orange-100">
            <div>
              <p className="text-[10px] text-[#8a6a52] font-extrabold uppercase tracking-widest">
                Unit Price
              </p>
              <p className="cart-display text-lg font-extrabold text-[#2b1608] mt-0.5">
                ₹{product.price}
              </p>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-1.5 bg-[#fff7ed] border border-orange-200/80 rounded-2xl p-1 shadow-inner">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={busy}
                aria-label="Decrease quantity"
                title="Decrease quantity"
                className="w-9 h-9 rounded-xl bg-white text-orange-600 border border-orange-100 shadow-2xs hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white active:scale-90 flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Minus size={15} />
              </button>

              <span className="w-10 text-center cart-display text-base font-extrabold text-[#2b1608] tabular-nums">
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
                type="button"
                onClick={handleIncrease}
                disabled={busy}
                aria-label="Increase quantity"
                title="Increase quantity"
                className="w-9 h-9 rounded-xl bg-white text-orange-600 border border-orange-100 shadow-2xs hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white active:scale-90 flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Plus size={15} />
              </button>
            </div>

            <div className="text-right">
              <p className="text-[10px] text-[#8a6a52] font-extrabold uppercase tracking-widest">
                Subtotal
              </p>
              <p className="cart-display text-xl font-extrabold text-orange-600 mt-0.5 tabular-nums">
                ₹{product.price * cartItem.quantity}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
