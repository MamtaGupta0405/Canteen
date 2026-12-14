import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingCart,
  Zap,
  Heart,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import { toggleProductLikeThunk } from "../../Store/Product/ProductApi";

import {
  createRazorpayOrderThunk,
  verifyRazorpayPaymentThunk,
} from "../../Store/RazorPay/RazorPayApi";

import { addToCartThunk } from "../../Store/AddToCard/CartApi";

const getErrorMessage = (error, fallback) =>
  typeof error === "string" ? error : error?.message || fallback;

// Razorpay mobile pe sahi dikhe isliye viewport zaroori hai
const ensureViewport = () => {
  const content = "width=device-width, initial-scale=1";
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "viewport";
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
};

// Razorpay SDK load karo (agar pehle se loaded nahi hai)
const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const existing = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export const HeroProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const { likedProducts } = useSelector((state) => state.ProductReducer);
  const { cart } = useSelector((state) => state.CardReducer);
  // NOTE: agar aapke reducer mein user ka naam alag hai (jaise userData / currentUser), to yahan badal do
  const { isAuthorized, user } = useSelector((state) => state.userReducer);

  const [buying, setBuying] = useState(false);
  const [adding, setAdding] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    ensureViewport();
    loadRazorpayScript();
  }, []);

  const isLiked = likedProducts?.some((item) => item._id === product._id);

  const isAlreadyAdded = cart?.some((item) => {
    const cartProductId = item.productId?._id || item.productId;
    return cartProductId?.toString() === product._id?.toString();
  });

  const isSoldOut = product.stock <= 0;

  const oldPrice = Number(product.discountPrice);
  const price = Number(product.price);
  const discount =
    oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  // LIKE / UNLIKE
  const handleLike = async (e) => {
    e.stopPropagation();

    if (!isAuthorized) {
      toast.error("Please login to like products");
      return;
    }

    if (liking) return;

    try {
      setLiking(true);
      const result = await dispatch(
        toggleProductLikeThunk(product._id),
      ).unwrap();
      toast.success(result.message);
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to like product"));
    } finally {
      setLiking(false);
    }
  };

  // ADD TO CART
  const handleAddToCart = async () => {
    if (adding || isAlreadyAdded) return;

    if (!isAuthorized) {
      toast.error("Please login to add products to cart");
      return;
    }

    try {
      setAdding(true);
      await dispatch(addToCartThunk(product._id)).unwrap();
      toast.success("Product added to cart successfully!");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to add product to cart!"));
    } finally {
      setAdding(false);
    }
  };

  // BUY NOW - RAZORPAY
  const handleBuyNow = async () => {
    if (buying) return;

    if (!isAuthorized) {
      toast.error("Please login to buy products");
      return;
    }

    try {
      setBuying(true);

      ensureViewport();

      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        toast.error(
          "Razorpay SDK load nahi hua. Internet check karke retry karo.",
        );
        setBuying(false);
        return;
      }

      const order = await dispatch(
        createRazorpayOrderThunk(product._id),
      ).unwrap();

      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "CampusBite",
        description: `Payment for ${product.productName}`,
        order_id: order.orderId,

        handler: async function (response) {
          try {
            await dispatch(
              verifyRazorpayPaymentThunk({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            ).unwrap();

            toast.success("Order booked successfully!");
          } catch (error) {
            toast.error(getErrorMessage(error, "Payment verification failed"));
          } finally {
            setBuying(false);
          }
        },

        // User ka data prefill (mobile pe typing kam padegi)
        prefill: {
          name: user?.name || user?.fullName || "",
          email: user?.email || "",
          contact: user?.phone || user?.mobile || "",
        },

        modal: {
          escape: false,
          backdropclose: false,
          confirm_close: true,
          ondismiss: function () {
            setBuying(false);
          },
        },

        retry: { enabled: true },

        theme: { color: "#F97316" },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");
        setBuying(false);
      });

      razorpay.open();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to create Razorpay order"));
      setBuying(false);
    }
  };

  return (
    <div className="group relative w-full h-full flex flex-col rounded-[28px] bg-white p-2.5 border border-orange-100 shadow-md shadow-orange-100/50 transition duration-300 md:hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-200/70 motion-reduce:transform-none">
      {/* IMAGE */}
      <div className="relative h-52 overflow-hidden rounded-[22px] bg-orange-50">
        <img
          src={product.image}
          alt={product.productName}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            isSoldOut ? "grayscale" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
          {product.isFeatured && (
            <span className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
              ⭐ Special
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-green-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
              {discount}% OFF
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleLike}
          disabled={liking}
          aria-label={isLiked ? "Unlike product" : "Like product"}
          aria-pressed={Boolean(isLiked)}
          className="absolute top-3 right-3 w-10 h-10 grid place-items-center rounded-full bg-white/95 shadow-lg transition hover:scale-110 active:scale-75 disabled:opacity-60"
        >
          {liking ? (
            <LoaderCircle size={19} className="animate-spin text-orange-500" />
          ) : (
            <Heart
              size={20}
              className={
                isLiked ? "fill-red-500 text-red-500" : "text-gray-600"
              }
            />
          )}
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-700">
          {product.category}
        </span>

        {isSoldOut && (
          <span className="absolute inset-0 grid place-items-center bg-black/40 text-lg font-extrabold uppercase tracking-widest text-white">
            Sold out
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-lg font-extrabold text-gray-900 line-clamp-1 transition-colors group-hover:text-orange-600">
            {product.productName}
          </h3>

          <div className="shrink-0 text-right leading-tight">
            <p className="text-xl font-extrabold text-orange-600">
              ₹{product.price}
            </p>
            {discount > 0 && (
              <p className="text-xs text-gray-400 line-through">₹{oldPrice}</p>
            )}
          </div>
        </div>

        <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-gray-500 line-clamp-2">
          {product.description || "Fresh and delicious food prepared for you."}
        </p>

        {/* BUTTONS */}
        <div className="mt-auto pt-4 flex gap-2.5">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSoldOut || isAlreadyAdded || adding}
            className={`flex-1 min-w-0 flex items-center justify-center gap-2 rounded-2xl border-2 py-3 text-sm font-bold transition active:scale-95 disabled:cursor-not-allowed ${
              isAlreadyAdded
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-orange-200 text-orange-600 hover:border-orange-500 hover:bg-orange-50 disabled:opacity-50"
            }`}
          >
            {adding ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : isAlreadyAdded ? (
              <CheckCircle2 size={18} />
            ) : (
              <ShoppingCart size={18} />
            )}
            {adding ? "Adding..." : isAlreadyAdded ? "Added" : "Add"}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={isSoldOut || buying}
            className="flex-[1.4] min-w-0 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {buying ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Zap size={18} />
            )}
            {buying ? "Processing..." : "Buy Now"}
          </button>
        </div>
      </div>
    </div>
  );
};
