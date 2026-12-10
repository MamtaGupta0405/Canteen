
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, ArrowLeft, LockKeyhole } from "lucide-react";
import { getCartThunk } from "../../Store/AddToCard/CartApi";
import { AddtoCartCard } from "./AddtoCartCard";

export const AddtoCart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthorized } = useSelector((state) => state.userReducer);
  const { cart, totalAmount } = useSelector(
    (state) => state.CardReducer
  );

  // Get Cart Data
  useEffect(() => {
    if (isAuthorized) {
      dispatch(getCartThunk());
    }
  }, [dispatch, isAuthorized]);

  // If User Not Login
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
        <div className="bg-white shadow-xl rounded-3xl p-10 text-center max-w-md w-full">
          <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5">
            <LockKeyhole size={38} className="text-orange-600" />
          </div>

          <h2 className="text-2xl font-extrabold text-gray-800">
            Login Required
          </h2>

          <p className="text-gray-500 mt-3">
            Please login to your account to view your shopping cart.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-7 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition"
          >
            Login Now
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-orange-600 font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-4 md:px-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              My Cart
            </h1>
            <p className="text-gray-500 mt-2">
              Review your items before checkout.
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700"
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </button>
        </div>

        {/* Empty Cart */}
        {!cart || cart.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md p-12 text-center">
            <ShoppingCart
              size={65}
              className="mx-auto text-orange-400"
            />

            <h2 className="text-2xl font-bold text-gray-800 mt-5">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mt-2">
              Looks like you haven't added anything to your cart yet.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-7 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-bold"
            >
              Explore Food
            </button>
          </div>
        ) : (

          /* Cart Products */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Product List */}
            <div className="lg:col-span-2 space-y-5">
              {cart.map((item) => (
                <AddtoCartCard
                  key={item._id}
                  cartItem={item}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl shadow-md p-6 h-fit sticky top-5">

              <h2 className="text-xl font-extrabold text-gray-800 border-b pb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mt-6 text-gray-600">
                <span>Total Items</span>
                <span className="font-bold">
                  {cart.length}
                </span>
              </div>

              <div className="flex justify-between mt-4 text-gray-600">
                <span>Total Amount</span>
                <span className="font-bold text-orange-600">
                  ₹{totalAmount}
                </span>
              </div>

              <div className="border-t mt-6 pt-5 flex justify-between">
                <span className="font-extrabold text-gray-800">
                  Grand Total
                </span>
                <span className="text-2xl font-extrabold text-orange-600">
                  ₹{totalAmount}
                </span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-7 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold transition"
              >
                Proceed to Checkout
              </button>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};
