import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Zap, ArrowLeft, Heart } from "lucide-react";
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

  const [showDetails, setShowDetails] = useState(false);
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
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md border border-orange-100 hover:shadow-xl transition-all duration-300">
      {/* PRODUCT IMAGE */}
      <div
        onClick={() => setShowDetails(!showDetails)}
        className="relative overflow-hidden bg-orange-50 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.productName}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* SPECIAL BADGE */}
        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">
            ⭐ Special
          </span>
        )}

        {/* LIKE BUTTON */}
        <button
          onClick={handleLike}
          disabled={liking}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-all disabled:opacity-60"
          title={isLiked ? "Unlike product" : "Like product"}
        >
          <Heart
            size={22}
            className={`transition-all ${
              isLiked ? "fill-red-500 text-red-500" : "text-gray-500"
            }`}
          />
        </button>

        {!showDetails && (
          <span className="absolute bottom-3 right-3 bg-white text-orange-600 text-xs font-bold px-3 py-2 rounded-full shadow">
            View Details
          </span>
        )}
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-gray-800 truncate">
          {product.productName}
        </h3>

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

        {/* FULL DETAILS */}
        {showDetails && (
          <div className="mt-4 border-t border-orange-100 pt-4">
            <p className="text-sm text-gray-500 leading-relaxed">
              {product.description}
            </p>

            <p className="text-sm text-gray-600 mt-3">
              <span className="font-bold">Category:</span> {product.category}
            </p>

            <p className="text-sm text-gray-600 mt-2">
              <span className="font-bold">Available Stock:</span>{" "}
              {product.stock}
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3 mt-5">
              {/* ADD TO CART */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0 || isAlreadyAdded || adding}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition disabled:opacity-50 disabled:cursor-not-allowed ${
                  isAlreadyAdded
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-600 hover:bg-orange-200"
                }`}
              >
                {adding ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  <ShoppingCart size={18} />
                )}

                {isAlreadyAdded
                  ? "Already Added"
                  : adding
                    ? "Adding..."
                    : "Add Cart"}
              </button>

              {/* BUY NOW */}
              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0 || buying}
                className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-50"
              >
                {buying ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  <Zap size={18} />
                )}

                {buying ? "Processing..." : "Buy Now"}
              </button>
            </div>

            {/* HIDE DETAILS */}
            <button
              onClick={() => setShowDetails(false)}
              className="flex items-center justify-center gap-2 w-full mt-4 text-orange-600 font-semibold text-sm hover:text-orange-700"
            >
              <ArrowLeft size={16} />
              Hide Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
