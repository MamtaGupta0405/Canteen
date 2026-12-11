import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Zap, ShoppingBag, Utensils } from "lucide-react";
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
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <Heart size={65} className="text-orange-500 mb-4" />

        <h2 className="text-2xl font-extrabold text-gray-800">
          Login Required
        </h2>

        <p className="text-gray-500 mt-2">
          Please login to view your wishlist.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50/40 py-10 px-4 md:px-10">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-3">
          <div className="bg-orange-100 p-3 rounded-2xl">
            <Heart size={30} className="text-orange-600 fill-orange-500" />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">
              My Wishlist
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Your favourite food in one place ❤️
            </p>
          </div>
        </div>

        <p className="mt-5 text-gray-600 font-semibold">
          {likedProducts?.length || 0} Favourite Products
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-orange-500"></span>
        </div>
      )}

      {/* EMPTY WISHLIST */}
      {!loading && likedProducts?.length === 0 && (
        <div className="max-w-md mx-auto text-center bg-white rounded-3xl p-10 shadow-md">
          <ShoppingBag size={65} className="mx-auto text-orange-300" />

          <h2 className="text-2xl font-bold text-gray-800 mt-5">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't liked any products yet.
          </p>
        </div>
      )}

      {/* LIKED PRODUCTS */}
      {!loading && likedProducts?.length > 0 && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {likedProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.productName}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* UNLIKE BUTTON */}
                <button
                  onClick={() => handleUnlike(product._id)}
                  disabled={likingId === product._id}
                  className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition disabled:opacity-50"
                  title="Remove from wishlist"
                >
                  {likingId === product._id ? (
                    <span className="loading loading-spinner loading-xs text-red-500"></span>
                  ) : (
                    <Heart size={22} className="fill-red-500 text-red-500" />
                  )}
                </button>
              </div>

              {/* PRODUCT DETAILS */}
              <div className="p-5">
                <h2 className="text-xl font-extrabold text-gray-800 truncate">
                  {product.productName}
                </h2>

                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-extrabold text-orange-600">
                    ₹{product.price}
                  </span>

                  <span className="text-xs bg-orange-100 text-orange-700 px-3 py-2 rounded-full font-semibold">
                    {product.category}
                  </span>
                </div>

                {/* BUY NOW */}
                <button
                  onClick={() => handleBuyNow(product)}
                  disabled={
                    buyingId === product._id ||
                    product.isAvailable === false ||
                    (product.stock !== undefined && product.stock <= 0)
                  }
                  className="w-full mt-5 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {buyingId === product._id ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    <Zap size={19} />
                  )}

                  {buyingId === product._id ? "Processing..." : "Buy Now"}
                </button>

                {product.isAvailable === false && (
                  <p className="text-red-500 text-xs text-center mt-2">
                    Currently unavailable
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
