import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Zap,
  ShoppingBag,
  ArrowLeft,
  Loader2,
  Utensils,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  toggleProductLikeThunk,
  getLikedProductsThunk,
} from "../../Store/Product/ProductApi";

import {
  verifyRazorpayPaymentThunk,
  createRazorpayOrderThunk,
} from "../../Store/RazorPay/RazorPayApi";

export const Like = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { likedProducts, loading } = useSelector(
    (state) => state.ProductReducer,
  );

  const { isAuthorized } = useSelector((state) => state.userReducer);

  const [likingId, setLikingId] = useState(null);
  const [buyingId, setBuyingId] = useState(null);

  // FETCH LIKED PRODUCTS
  useEffect(() => {
    if (isAuthorized) {
      dispatch(getLikedProductsThunk());
    }
  }, [dispatch, isAuthorized]);

  // UNLIKE PRODUCT
  const handleUnlike = async (productId) => {
    try {
      setLikingId(productId);

      const result = await dispatch(toggleProductLikeThunk(productId)).unwrap();

      toast.success(result.message);
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to unlike product",
      );
    } finally {
      setLikingId(null);
    }
  };

  // BUY NOW - RAZORPAY
  const handleBuyNow = async (product) => {
    try {
      setBuyingId(product._id);

      const order = await dispatch(
        createRazorpayOrderThunk(product._id),
      ).unwrap();

      if (!window.Razorpay) {
        toast.error("Razorpay SDK not loaded. Please refresh page.");
        setBuyingId(null);
        return;
      }

      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "CampusBite",
        description: `Payment for ${product.productName}`,
        order_id: order.orderId,

        // PAYMENT SUCCESS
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
            setBuyingId(null);
          }
        },

        modal: {
          ondismiss: function () {
            setBuyingId(null);
          },
        },

        theme: {
          color: "#F97316",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");

        setBuyingId(null);
      });

      razorpay.open();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to create Razorpay order",
      );

      setBuyingId(null);
    }
  };

  // LOGIN CHECK
  if (!isAuthorized) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-50 px-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 text-center max-w-md w-full">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 flex items-center justify-center mb-4">
            <Heart size={32} className="text-orange-500" />
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            Login Required
          </h2>

          <p className="text-gray-500 mt-2 text-sm">
            Please login to view your wishlist.
          </p>

          <Link
            to="/login"
            className="mt-6 flex items-center justify-center w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const count = likedProducts?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 text-gray-700 hover:text-orange-600 font-semibold mb-5 transition"
        >
          <span className="w-10 h-10 rounded-full bg-white shadow-md border border-orange-100 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
            <ArrowLeft size={20} />
          </span>
          Back
        </button>

        {/* HEADER */}
        <div className="relative bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl px-6 sm:px-8 py-7 mb-8 overflow-hidden shadow-xl shadow-orange-200/60">
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full" />
          <div className="absolute -bottom-14 left-1/3 w-36 h-36 bg-white/10 rounded-full" />

          <div className="relative flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <Heart size={28} className="text-red-500 fill-red-500" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  My Wishlist
                </h1>
                <p className="text-orange-50 text-sm mt-0.5">
                  Your favourite food in one place
                </p>
              </div>
            </div>

            <span className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
              {count} {count === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 size={40} className="animate-spin text-orange-500" />
          </div>
        )}

        {/* EMPTY WISHLIST */}
        {!loading && count === 0 && (
          <div className="max-w-md mx-auto text-center bg-white rounded-3xl p-10 shadow-xl shadow-orange-100 border border-orange-100">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-orange-50 flex items-center justify-center">
              <ShoppingBag size={40} className="text-orange-400" />
            </div>

            <h2 className="text-2xl font-extrabold text-gray-900 mt-5">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              You haven't liked any products yet. Tap the heart on any dish to
              save it here.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition"
            >
              <Utensils size={18} />
              Explore Food
            </Link>
          </div>
        )}

        {/* LIKED PRODUCTS */}
        {!loading && count > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {likedProducts.map((product) => {
              const unavailable =
                product.isAvailable === false ||
                (product.stock !== undefined && product.stock <= 0);

              return (
                <div
                  key={product._id}
                  className="bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.productName}
                      className={`w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500 ${
                        unavailable ? "grayscale opacity-70" : ""
                      }`}
                    />

                    {/* Category chip */}
                    {product.category && (
                      <span className="absolute top-3 left-3 bg-white/95 text-orange-700 px-3 py-1 rounded-full text-xs font-bold shadow">
                        {product.category}
                      </span>
                    )}

                    {/* UNLIKE BUTTON */}
                    <button
                      onClick={() => handleUnlike(product._id)}
                      disabled={likingId === product._id}
                      className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition disabled:opacity-60"
                      title="Remove from wishlist"
                    >
                      {likingId === product._id ? (
                        <Loader2
                          size={18}
                          className="animate-spin text-red-500"
                        />
                      ) : (
                        <Heart
                          size={20}
                          className="fill-red-500 text-red-500"
                        />
                      )}
                    </button>

                    {unavailable && (
                      <div className="absolute bottom-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Unavailable
                      </div>
                    )}
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5 flex flex-col flex-1">
                    <h2 className="text-lg font-extrabold text-gray-900 truncate">
                      {product.productName}
                    </h2>

                    <p className="text-gray-500 text-sm mt-1.5 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-2xl font-extrabold text-orange-600">
                        ₹{product.price}
                      </span>
                    </div>

                    {/* BUY NOW */}
                    <button
                      onClick={() => handleBuyNow(product)}
                      disabled={buyingId === product._id || unavailable}
                      className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] text-white py-3 rounded-xl font-bold shadow-lg shadow-orange-200 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
                    >
                      {buyingId === product._id ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Zap size={18} />
                          Buy Now
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
