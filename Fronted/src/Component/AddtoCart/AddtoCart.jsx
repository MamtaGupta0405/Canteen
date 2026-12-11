import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { getCartThunk } from "../../Store/AddToCard/CartApi";
import { AddtoCartCard } from "./AddtoCartCard";

export const AddtoCart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthorized } = useSelector((state) => state.userReducer);
  const { cart, totalAmount } = useSelector((state) => state.CardReducer);

  // Get Cart Data
  useEffect(() => {
    if (isAuthorized) {
      dispatch(getCartThunk());
    }
  }, [dispatch, isAuthorized]);

  // If User Not Login
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center px-4">
        <div className="bg-white shadow-xl shadow-orange-100 border border-orange-100 rounded-3xl p-8 sm:p-10 text-center max-w-md w-full">
          <div className="bg-orange-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <LockKeyhole size={32} className="text-orange-500" />
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            Login Required
          </h2>

          <p className="text-gray-500 mt-2 text-sm">
            Please login to your account to view your cart.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-7 w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition"
          >
            Login Now
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-orange-600 hover:text-orange-700 font-semibold text-sm"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const itemCount = cart?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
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

        {/* Header */}
        <div className="relative bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl px-6 sm:px-8 py-7 mb-8 overflow-hidden shadow-xl shadow-orange-200/60">
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full" />
          <div className="absolute -bottom-14 left-1/3 w-36 h-36 bg-white/10 rounded-full" />

          <div className="relative flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <ShoppingCart size={28} className="text-orange-500" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  My Cart
                </h1>
                <p className="text-orange-50 text-sm mt-0.5">
                  Review your items before checkout
                </p>
              </div>
            </div>

            <span className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
              {itemCount} {itemCount === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        {/* Empty Cart */}
        {!cart || cart.length === 0 ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 p-10 text-center">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-orange-50 flex items-center justify-center">
              <ShoppingCart size={40} className="text-orange-400" />
            </div>

            <h2 className="text-2xl font-extrabold text-gray-900 mt-5">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              Looks like you haven't added anything to your cart yet.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition"
            >
              <Utensils size={18} />
              Explore Food
            </button>
          </div>
        ) : (
          /* Cart Products */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Product List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <AddtoCartCard key={item._id} cartItem={item} />
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 p-6 sticky top-5">
              <h2 className="text-lg font-extrabold text-gray-900 pb-4 border-b border-gray-100">
                Order Summary
              </h2>

              <div className="space-y-3 mt-5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-bold text-gray-900">{itemCount}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">
                    ₹{totalAmount}
                  </span>
                </div>
              </div>

              <div className="border-t border-dashed border-gray-200 mt-5 pt-5 flex items-center justify-between">
                <span className="font-extrabold text-gray-900">
                  Grand Total
                </span>
                <span className="text-2xl font-extrabold text-orange-600">
                  ₹{totalAmount}
                </span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition-all"
              >
                Proceed to Checkout
                <ArrowRight size={19} />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 mt-4">
                <ShieldCheck size={14} className="text-green-600" />
                Safe & secure payment
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
