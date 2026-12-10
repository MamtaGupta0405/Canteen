import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  ShieldCheck,
  CreditCard,
  ArrowLeft,
  CheckCircle,
  Clock,
  Utensils,
} from "lucide-react";

import { getCartThunk } from "../../Store/AddToCard/CartApi";

import {
  createRazorpayOrderThunk,
  verifyRazorpayPaymentThunk,
} from "../../Store/RazorPay/RazorPayApi";

export const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, totalAmount } = useSelector((state) => state.CardReducer);

  const { user } = useSelector((state) => state.userReducer);

  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);

  // Load Razorpay Script
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // Fetch Cart
  useEffect(() => {
    dispatch(getCartThunk());
  }, [dispatch]);

  // Open Razorpay Popup
  const handlePayment = async () => {
    try {
      if (!cart || cart.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      setLoading(true);

      // Load Razorpay
      const loaded = await loadRazorpay();

      if (!loaded) {
        toast.error("Razorpay SDK failed to load");
        setLoading(false);
        return;
      }

      // Create Order from Backend
      const orderData = await dispatch(createRazorpayOrderThunk()).unwrap();

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "CampusBite",
        description: "Canteen Food Order",
        order_id: orderData.orderId,

        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.contactNumber || "",
        },

        theme: {
          color: "#ea580c",
        },

        // Payment Success Handler
        handler: async function (response) {
          try {
            const paymentData = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            };

            const result = await dispatch(
              verifyRazorpayPaymentThunk(paymentData),
            ).unwrap();

            setBooking(result.booking);

            toast.success("Payment successful! Booking confirmed.");

            dispatch(getCartThunk());
          } catch (error) {
            toast.error(error || "Payment verification failed");
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");
        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      toast.error(error || "Unable to start payment");
      setLoading(false);
    }
  };

  // Booking Success Screen
  if (booking) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-5">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-xl p-8 text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle size={45} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold mt-5 text-gray-800">
            Order Confirmed!
          </h1>

          <p className="text-gray-500 mt-2">
            Your payment was successful. Your food is being prepared.
          </p>

          <div className="bg-orange-50 rounded-2xl p-5 mt-7">
            <p className="text-sm text-gray-500">Your Booking Token</p>

            <h2 className="text-2xl font-bold text-orange-600 mt-2 tracking-wider">
              {booking.bookingToken}
            </h2>

            <p className="text-xs text-gray-500 mt-2">
              Save this token to check your booking.
            </p>
          </div>

          <div className="flex justify-between mt-6 border-b pb-4">
            <span className="text-gray-500">Total Paid</span>
            <span className="font-bold">₹{booking.totalAmount}</span>
          </div>

          <div className="flex justify-between mt-4">
            <span className="text-gray-500">Status</span>
            <span className="text-green-600 font-semibold capitalize">
              {booking.bookingStatus}
            </span>
          </div>

          <button
            onClick={() => navigate("/my-bookings")}
            className="w-full mt-7 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-semibold"
          >
            View My Bookings
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-gray-500 hover:text-orange-600"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-500 hover:text-orange-600 mb-5"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Checkout
            <span className="text-orange-600">.</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your order and enjoy delicious food!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-3 border-b pb-5">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <ShoppingBag className="text-orange-600" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Your Order
                  </h2>

                  <p className="text-sm text-gray-500">
                    {cart?.length || 0} items in your cart
                  </p>
                </div>
              </div>

              <div className="divide-y">
                {cart?.map((item) => {
                  const product = item.productId;

                  return (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 py-5"
                    >
                      <img
                        src={product?.image}
                        alt={product?.productName}
                        className="w-20 h-20 object-cover rounded-xl bg-gray-100"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {product?.productName}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          ₹{product?.price} × {item.quantity}
                        </p>
                      </div>

                      <p className="font-bold text-gray-800">
                        ₹{product?.price * item.quantity}
                      </p>
                    </div>
                  );
                })}

                {(!cart || cart.length === 0) && (
                  <div className="text-center py-10">
                    <ShoppingBag size={45} className="mx-auto text-gray-300" />

                    <p className="text-gray-500 mt-3">Your cart is empty</p>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <ShieldCheck className="text-green-600" />
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">Secure Payment</h2>

                  <p className="text-sm text-gray-500">
                    Your payment is protected by Razorpay.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6 border rounded-xl p-4">
                <CreditCard className="text-orange-600" />

                <div>
                  <p className="font-semibold text-gray-800">Razorpay</p>

                  <p className="text-xs text-gray-500">
                    UPI, Cards, Net Banking and more
                  </p>
                </div>

                <CheckCircle className="ml-auto text-green-600" />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-5">
              <h2 className="text-xl font-bold text-gray-800 border-b pb-5">
                Order Summary
              </h2>

              <div className="space-y-4 mt-5">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{totalAmount || 0}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Delivery Charges</span>
                  <span className="text-green-600">Free</span>
                </div>

                <div className="border-t pt-4 flex justify-between">
                  <span className="font-bold text-gray-800">Total Amount</span>

                  <span className="text-2xl font-bold text-orange-600">
                    ₹{totalAmount || 0}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading || !cart?.length}
                className="w-full mt-7 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition"
              >
                {loading ? (
                  "Please Wait..."
                ) : (
                  <>
                    <CreditCard size={20} />
                    Pay ₹{totalAmount || 0}
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-5">
                <ShieldCheck size={15} />
                Secure payment powered by Razorpay
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-3">
                <Clock size={15} />
                Quick and easy checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
