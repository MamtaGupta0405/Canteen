import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  ShieldCheck,
  CreditCard,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Receipt,
  Copy,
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

  const copyToken = async () => {
    try {
      await navigator.clipboard.writeText(booking.bookingToken);
      toast.success("Token copied!");
    } catch {
      toast.error("Unable to copy token");
    }
  };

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
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center p-5">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 overflow-hidden">
          <div className="relative bg-gradient-to-br from-green-500 to-emerald-500 px-8 py-9 text-center overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-12 -left-8 w-32 h-32 bg-white/10 rounded-full" />

            <div className="relative w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <CheckCircle2 size={36} className="text-green-600" />
            </div>

            <h1 className="relative text-3xl font-extrabold text-white mt-4">
              Order Confirmed!
            </h1>
            <p className="relative text-green-50 text-sm mt-1.5">
              Payment successful. Your food is being prepared.
            </p>
          </div>

          <div className="p-7 sm:p-8">
            <div className="bg-orange-50 border border-dashed border-orange-300 rounded-2xl p-5 text-center">
              <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                Your Booking Token
              </p>

              <h2 className="text-3xl font-extrabold text-orange-600 mt-2 tracking-wider break-all">
                {booking.bookingToken}
              </h2>

              <button
                onClick={copyToken}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700"
              >
                <Copy size={13} />
                Copy token
              </button>

              <p className="text-xs text-gray-500 mt-2">
                Show this token at the canteen counter.
              </p>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total Paid</span>
                <span className="font-extrabold text-gray-900">
                  ₹{booking.totalAmount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500">Status</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold capitalize">
                  {booking.bookingStatus}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/my-bookings")}
              className="w-full mt-7 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition"
            >
              View My Bookings
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-3 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600 font-bold transition"
            >
              Back to Home
            </button>
          </div>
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
                <Receipt size={28} className="text-orange-500" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Checkout
                </h1>
                <p className="text-orange-50 text-sm mt-0.5">
                  Complete your order and enjoy delicious food
                </p>
              </div>
            </div>

            <span className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
              {itemCount} {itemCount === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-white rounded-3xl shadow-md border border-orange-100 p-5 sm:p-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <ShoppingBag size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    Your Order
                  </h2>
                  <p className="text-xs text-gray-500">
                    {itemCount} items in your cart
                  </p>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {cart?.map((item) => {
                  const product = item.productId;

                  return (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 py-4"
                    >
                      <img
                        src={product?.image}
                        alt={product?.productName}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-100 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 truncate">
                          {product?.productName}
                        </h3>

                        <p className="text-sm text-gray-500 mt-0.5">
                          ₹{product?.price} × {item.quantity}
                        </p>
                      </div>

                      <p className="font-extrabold text-gray-900">
                        ₹{product?.price * item.quantity}
                      </p>
                    </div>
                  );
                })}

                {(!cart || cart.length === 0) && (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 flex items-center justify-center">
                      <ShoppingBag size={32} className="text-orange-400" />
                    </div>

                    <p className="text-gray-500 mt-3 text-sm">
                      Your cart is empty
                    </p>

                    <button
                      onClick={() => navigate("/")}
                      className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-orange-200"
                    >
                      <Utensils size={16} />
                      Explore Food
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-3xl shadow-md border border-orange-100 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h2 className="font-extrabold text-gray-900">
                    Secure Payment
                  </h2>
                  <p className="text-xs text-gray-500">
                    Your payment is protected by Razorpay.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-5 border-2 border-orange-200 bg-orange-50/50 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-white text-orange-600 flex items-center justify-center shadow-sm">
                  <CreditCard size={20} />
                </div>

                <div>
                  <p className="font-bold text-gray-900 text-sm">Razorpay</p>
                  <p className="text-xs text-gray-500">
                    UPI, Cards, Net Banking and more
                  </p>
                </div>

                <CheckCircle2 size={22} className="ml-auto text-green-600" />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 p-6 sticky top-5">
            <h2 className="text-lg font-extrabold text-gray-900 pb-4 border-b border-gray-100">
              Order Summary
            </h2>

            <div className="space-y-3 mt-5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">
                  ₹{totalAmount || 0}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charges</span>
                <span className="font-bold text-green-600">Free</span>
              </div>
            </div>

            <div className="border-t border-dashed border-gray-200 mt-5 pt-5 flex items-center justify-between">
              <span className="font-extrabold text-gray-900">Total Amount</span>
              <span className="text-2xl font-extrabold text-orange-600">
                ₹{totalAmount || 0}
              </span>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading || !cart?.length}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-orange-200 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Please Wait...
                </>
              ) : (
                <>
                  <CreditCard size={20} />
                  Pay ₹{totalAmount || 0}
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 mt-4">
              <ShieldCheck size={14} className="text-green-600" />
              Secure payment powered by Razorpay
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
