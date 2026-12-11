import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingCart,
  Zap,
  Heart,
  Tag,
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

export const HeroProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const { likedProducts } = useSelector((state) => state.ProductReducer);

  const { cart } = useSelector((state) => state.CardReducer);

  const { isAuthorized } = useSelector((state) => state.userReducer);

  const [buying, setBuying] = useState(false);
  const [adding, setAdding] = useState(false);
  const [liking, setLiking] = useState(false);

  // CHECK PRODUCT ALREADY LIKED
  const isLiked = likedProducts?.some((item) => item._id === product._id);

  // CHECK PRODUCT ALREADY EXISTS IN CART
  const isAlreadyAdded = cart?.some((item) => {
    const cartProductId = item.productId?._id || item.productId;

    return cartProductId?.toString() === product._id?.toString();
  });

  // LIKE / UNLIKE PRODUCT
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
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to like product",
      );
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
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Failed to add product to cart!",
      );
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

      const order = await dispatch(
        createRazorpayOrderThunk(product._id),
      ).unwrap();

      if (!window.Razorpay) {
        toast.error("Razorpay SDK not loaded. Please refresh page.");
        setBuying(false);
        return;
      }

      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "CampusBite",
        description: `Payment for ${product.productName}`,
        order_id: order.orderId,

        handler: async function (response) {
          try {
            const result = await dispatch(
              verifyRazorpayPaymentThunk({
                razorpay_order_id: response.razorpay_order_id,

                razorpay_payment_id: response.razorpay_payment_id,

                razorpay_signature: response.razorpay_signature,
              }),
            ).unwrap();

            const token = result.booking?.bookingToken;

            if (token) {
              toast.success(`Order booked successfully! Token: ${token}`, {
                duration: 6000,
              });
            } else {
              toast.success("Order booked successfully!");
            }
          } catch (error) {
            toast.error(
              typeof error === "string"
                ? error
                : error?.message || "Payment verification failed",
            );
          } finally {
            setBuying(false);
          }
        },

        modal: {
          ondismiss: function () {
            setBuying(false);
          },
        },

        theme: {
          color: "#F97316",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");

        setBuying(false);
      });

      razorpay.open();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to create Razorpay order",
      );

      setBuying(false);
    }
  };

  return (
    <div className="group w-full h-full bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-md hover:shadow-xl transition-shadow duration-300">
      {/* PRODUCT IMAGE */}
      <div className="relative h-52 overflow-hidden bg-orange-50">
        <img
          src={product.image}
          alt={product.productName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* SPECIAL BADGE */}
        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
            ⭐ Special
          </span>
        )}

        {/* LIKE BUTTON */}
        <button
          type="button"
          onClick={handleLike}
          disabled={liking}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 backdrop-blur-sm shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 disabled:opacity-60"
          title={isLiked ? "Unlike product" : "Like product"}
        >
          {liking ? (
            <LoaderCircle size={21} className="animate-spin text-orange-500" />
          ) : (
            <Heart
              size={22}
              className={
                isLiked ? "fill-red-500 text-red-500" : "text-gray-500"
              }
            />
          )}
        </button>
      </div>

      {/* PRODUCT CONTENT */}
      <div className="p-5">
        {/* PRODUCT NAME */}
        <h3 className="text-xl font-extrabold text-gray-800 line-clamp-1">
          {product.productName}
        </h3>

        {/* PRICE */}
        <div className="flex items-center gap-3 mt-3">
          <span className="text-2xl font-extrabold text-orange-600">
            ₹{product.price}
          </span>

          {product.discountPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.discountPrice}
            </span>
          )}
        </div>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-500 leading-relaxed mt-3 line-clamp-2 min-h-[40px]">
          {product.description || "Fresh and delicious food prepared for you."}
        </p>

        {/* CATEGORY ONLY */}
        <div className="flex items-center gap-2 mt-4 py-3 border-y border-orange-100 text-sm text-gray-600">
          <Tag size={16} className="text-orange-500 shrink-0" />

          <span>{product.category}</span>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3 mt-5">
          {/* ADD TO CART */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0 || isAlreadyAdded || adding}
            className={`flex-1 min-w-0 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 active:scale-95 disabled:cursor-not-allowed ${
              isAlreadyAdded
                ? "bg-green-100 text-green-700 border border-green-200"
                : adding
                  ? "bg-orange-400 text-white cursor-wait"
                  : "bg-orange-100 text-orange-600 hover:bg-orange-200"
            }`}
          >
            {adding ? (
              <>
                <LoaderCircle size={19} className="animate-spin shrink-0" />
                <span>Adding...</span>
              </>
            ) : isAlreadyAdded ? (
              <>
                <CheckCircle2 size={19} className="shrink-0" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart size={19} className="shrink-0" />
                <span>Add Cart</span>
              </>
            )}
          </button>

          {/* BUY NOW */}
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0 || buying}
            className="flex-1 min-w-0 flex items-center justify-center gap-2 bg-orange-500 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {buying ? (
              <>
                <LoaderCircle size={19} className="animate-spin shrink-0" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Zap size={19} className="shrink-0" />
                <span>Buy Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
