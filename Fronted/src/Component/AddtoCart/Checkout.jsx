import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  ShieldCheck,
  CreditCard,
  ArrowLeft,
  Home,
  CheckCircle2,
  Check,
  Loader2,
  Receipt,
  Copy,
  Utensils,
  Sparkles,
  Flame,
  Lock,
  PartyPopper,
} from "lucide-react";

import { getCartThunk } from "../../Store/AddToCard/CartApi";
import {
  createRazorpayOrderThunk,
  verifyRazorpayPaymentThunk,
} from "../../Store/RazorPay/RazorPayApi";

const HERO_FOOD = [
  { e: "🍔", left: "9%", dur: "14s", delay: "0s", size: "1.6rem" },
  { e: "🍟", left: "28%", dur: "18s", delay: "-5s", size: "1.45rem" },
  { e: "🍕", left: "54%", dur: "16s", delay: "-2s", size: "1.65rem" },
  { e: "☕", left: "76%", dur: "19s", delay: "-8s", size: "1.5rem" },
  { e: "🍩", left: "91%", dur: "15s", delay: "-4s", size: "1.55rem" },
];

const CELEBRATION_ICONS = [
  { e: "🎉", left: "10%", top: "14%", delay: "0s" },
  { e: "🍔", right: "12%", top: "16%", delay: "0.7s" },
  { e: "✨", left: "14%", bottom: "18%", delay: "1.3s" },
  { e: "🍕", right: "10%", bottom: "14%", delay: "0.4s" },
];

const RAZORPAY_SRC = "https://checkout.razorpay.com/v1/checkout.js";

const getErrorMessage = (error, fallback) =>
  typeof error === "string" ? error : error?.message || fallback;

// Razorpay mobile pe sahi dikhe isliye viewport zaroori hai
const ensureViewport = () => {
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "viewport";
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", "width=device-width, initial-scale=1");
};

// Razorpay SDK ek hi baar load karo
const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const existing = document.querySelector(`script[src="${RAZORPAY_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SRC;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .chk-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
  .chk-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

  /* Razorpay popup hamesha sticky bars ke upar aaye */
  .razorpay-container { z-index: 2147483647 !important; }

  @keyframes chkUp {
    from { opacity: 0; transform: translateY(24px) scale(.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes chkPop {
    from { opacity: 0; transform: scale(.9) translateY(16px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes chkDrop {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes chkFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-8px) rotate(4deg); }
  }
  @keyframes chkBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(35px, -25px) scale(1.1); }
    66%      { transform: translate(-25px, 22px) scale(.94); }
  }
  @keyframes chkRise {
    0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
    15%  { opacity: .45; }
    85%  { opacity: .45; }
    100% { transform: translateY(-18rem) rotate(300deg); opacity: 0; }
  }
  @keyframes chkGradient {
    to { background-position: 250% 0; }
  }
  @keyframes chkShine {
    0%   { left: -75%; }
    55%, 100% { left: 135%; }
  }
  @keyframes chkPing {
    0%   { transform: scale(1); opacity: .65; }
    100% { transform: scale(2.05); opacity: 0; }
  }

  .chk-up    { animation: chkUp .7s cubic-bezier(.16, 1, .3, 1) both; animation-delay: var(--d, 0ms); }
  .chk-pop   { animation: chkPop .65s cubic-bezier(.3, 1.3, .5, 1) both; animation-delay: var(--d, 0ms); }
  .chk-drop  { animation: chkDrop .6s cubic-bezier(.16, 1, .3, 1) both; }
  .chk-float { animation: chkFloat 4.2s ease-in-out infinite; }
  .chk-blob  { animation: chkBlob 14s ease-in-out infinite; }
  .chk-ping  { animation: chkPing 1.8s ease-out infinite; }

  .chk-rise {
    position: absolute;
    bottom: -2.2rem;
    opacity: 0;
    animation: chkRise var(--dur, 15s) linear infinite;
    animation-delay: var(--delay, 0s);
  }

  .chk-gradient-text {
    background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: chkGradient 5s linear infinite;
  }

  .chk-shine {
    position: relative;
    overflow: hidden;
  }
  .chk-shine::after {
    content: "";
    position: absolute;
    top: 0;
    left: -75%;
    width: 45%;
    height: 100%;
    background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
    transform: skewX(-22deg);
    animation: chkShine 3.2s ease-in-out infinite;
    pointer-events: none;
  }
  .chk-shine:disabled::after {
    display: none;
  }

  .chk-dots {
    background-image: radial-gradient(rgba(234,88,12,.14) 1.3px, transparent 1.3px);
    background-size: 22px 22px;
  }
`;

export const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, totalAmount } = useSelector((state) => state.CardReducer);
  const { user } = useSelector((state) => state.userReducer);

  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    ensureViewport();
    loadRazorpayScript();
    dispatch(getCartThunk());
  }, [dispatch]);

  const copyToken = async () => {
    try {
      await navigator.clipboard.writeText(booking.bookingToken);
      setCopied(true);
      toast.success("Pickup token copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy token");
    }
  };

  const handlePayment = async () => {
    if (loading) return;

    try {
      if (!cart || cart.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      setLoading(true);

      ensureViewport();

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        toast.error("Razorpay SDK failed to load");
        setLoading(false);
        return;
      }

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
            toast.error(getErrorMessage(error, "Payment verification failed"));
          } finally {
            setLoading(false);
          }
        },

        modal: {
          escape: false,
          backdropclose: false,
          confirm_close: true,
          ondismiss: () => {
            setLoading(false);
          },
        },

        retry: { enabled: true },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");
        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to start payment"));
      setLoading(false);
    }
  };

  /* ============ BOOKING SUCCESS SCREEN ============ */
  if (booking) {
    return (
      <div className="chk-body relative min-h-screen overflow-hidden bg-[#fffaf5] flex items-center justify-center p-4 sm:p-6">
        <style>{styles}</style>

        <div className="chk-dots pointer-events-none absolute inset-0 opacity-70" />
        <div className="chk-blob pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-emerald-300/25 blur-3xl" />
        <div
          className="chk-blob pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-orange-300/25 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />

        {CELEBRATION_ICONS.map((item, idx) => (
          <span
            key={idx}
            className="chk-float pointer-events-none hidden sm:block absolute text-4xl select-none"
            style={{
              left: item.left,
              right: item.right,
              top: item.top,
              bottom: item.bottom,
              animationDelay: item.delay,
            }}
          >
            {item.e}
          </span>
        ))}

        <div className="chk-pop relative bg-white max-w-lg w-full rounded-[2rem] shadow-2xl shadow-orange-900/10 border border-orange-100 overflow-hidden">
          {/* Top Emerald Celebration Header */}
          <div className="relative bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 px-8 py-9 text-center overflow-hidden">
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full" />
            <div className="absolute -bottom-14 -left-10 w-36 h-36 bg-white/10 rounded-full" />

            <div className="relative w-18 h-18 mx-auto">
              <span className="chk-ping absolute inset-0 rounded-2xl bg-white/60" />
              <div className="chk-float relative w-full h-full bg-white rounded-2xl flex items-center justify-center shadow-xl">
                <CheckCircle2 size={38} className="text-emerald-600" />
              </div>
            </div>

            <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-3.5 py-1 text-xs font-extrabold text-white">
              <PartyPopper size={14} />
              Payment Verified
            </div>

            <h1 className="chk-display relative text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Order Confirmed!
            </h1>
            <p className="relative text-emerald-50 text-xs sm:text-sm mt-1">
              Your food is now in the canteen kitchen queue.
            </p>
          </div>

          {/* Ticket Perforation Cutout */}
          <div className="relative h-0">
            <span className="absolute -left-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
            <span className="absolute -right-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
            <span className="absolute left-5 right-5 top-0 border-t-2 border-dashed border-emerald-200" />
          </div>

          {/* Token & Details Body */}
          <div className="p-6 sm:p-8">
            <div className="bg-gradient-to-br from-[#fff5eb] to-[#ffedd5] border-2 border-dashed border-orange-300 rounded-2xl p-5 text-center shadow-inner">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8a6a52]">
                Your Pickup Token
              </p>

              <h2 className="chk-display text-4xl sm:text-5xl font-extrabold mt-2 tracking-wider break-all">
                <span className="chk-gradient-text">
                  {booking.bookingToken}
                </span>
              </h2>

              <button
                type="button"
                onClick={copyToken}
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200 px-4 py-1.5 text-xs font-extrabold text-orange-600 hover:bg-orange-500 hover:text-white shadow-2xs transition-all active:scale-95 cursor-pointer"
              >
                {copied ? <Check size={14} /> : <Copy size={13} />}
                {copied ? "Copied!" : "Copy Token"}
              </button>

              <p className="text-xs font-medium text-[#7c5840] mt-2.5">
                Show this token at the canteen counter when your order is ready.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-orange-100 bg-[#fffaf5] p-4 space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-[#7c5840] font-medium">Total Paid</span>
                <span className="chk-display text-xl font-extrabold text-[#2b1608]">
                  ₹{booking.totalAmount}
                </span>
              </div>

              <div className="flex justify-between items-center border-t border-orange-100 pt-3">
                <span className="text-[#7c5840] font-medium">Order Status</span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-extrabold capitalize">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {booking.bookingStatus}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/my-bookings")}
              className="chk-shine w-full mt-6 bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 hover:shadow-xl hover:shadow-orange-400/40 hover:-translate-y-0.5 active:scale-95 text-white py-3.5 rounded-2xl font-extrabold shadow-lg shadow-orange-300/60 transition-all duration-300 cursor-pointer"
            >
              Track My Order
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-3 py-3 rounded-2xl border border-orange-200 bg-white text-[#4a2a14] hover:border-orange-500 hover:text-orange-600 font-bold text-sm transition-all cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const itemCount = cart?.length || 0;
  const totalQuantity =
    cart?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0;

  return (
    <div className="chk-body relative min-h-screen overflow-x-clip bg-[#fffaf5] text-[#2b1608] pb-24 lg:pb-12">
      <style>{styles}</style>

      {/* Ambient Blobs */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-orange-300/25 blur-3xl chk-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-amber-300/25 blur-3xl chk-blob"
        style={{ animationDelay: "-5s" }}
      />

      {/* ============ STICKY TOP BAR ============ */}
      <header className="chk-drop sticky top-0 z-40 border-b border-orange-100 bg-white/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="group grid h-10 w-10 place-items-center rounded-2xl border border-orange-100 bg-[#fffaf5] text-[#4a2a14] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white active:scale-90 cursor-pointer"
            >
              <ArrowLeft
                size={18}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>

            <Link
              to="/"
              className="group flex h-10 items-center gap-2 rounded-2xl border border-orange-100 bg-[#fffaf5] px-3.5 text-sm font-bold text-[#4a2a14] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-500 hover:text-white active:scale-95"
            >
              <Home
                size={16}
                className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
              />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-md shadow-orange-500/25">
              <Utensils size={17} className="text-white" />
            </div>
            <span className="chk-display text-lg font-extrabold tracking-tight text-[#2b1608]">
              Campus<span className="text-orange-500">Bite</span>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 text-xs font-extrabold text-emerald-700">
            <Lock size={13} />
            <span className="hidden sm:inline">256-Bit SSL</span>
            <span className="sm:hidden">Secure</span>
          </div>
        </div>
      </header>

      <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-6">
        {/* ============ HERO BANNER ============ */}
        <section className="chk-up relative overflow-hidden rounded-[2rem] border border-orange-200/80 bg-gradient-to-br from-[#fff3e6] via-[#fff8f0] to-[#ffedd5] px-6 sm:px-8 py-7 mb-8 shadow-lg shadow-orange-900/5">
          <div className="chk-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]" />

          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {HERO_FOOD.map((f) => (
              <span
                key={f.e}
                className="chk-rise"
                style={{
                  left: f.left,
                  fontSize: f.size,
                  "--dur": f.dur,
                  "--delay": f.delay,
                }}
              >
                {f.e}
              </span>
            ))}
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <span className="chk-ping absolute inset-0 rounded-2xl bg-orange-400/50" />
                <div className="chk-float relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30">
                  <Receipt size={28} className="text-white" />
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white/90 px-3 py-0.5 text-[11px] font-extrabold text-orange-700 shadow-2xs mb-1.5">
                  <Sparkles size={12} className="text-orange-500" />
                  Final Step
                </div>

                <h1 className="chk-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2b1608]">
                  Express <span className="chk-gradient-text">Checkout</span>
                </h1>

                <p className="text-[#7c5840] text-xs sm:text-sm font-medium mt-0.5">
                  Complete your payment to get your instant pickup token
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              <span className="inline-flex items-center gap-1.5 bg-white/95 border border-orange-200 text-[#2b1608] px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold shadow-2xs">
                <Flame size={15} className="text-orange-500" />
                {itemCount} {itemCount === 1 ? "Dish" : "Dishes"}
              </span>

              {totalQuantity > 0 && (
                <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/25">
                  {totalQuantity} {totalQuantity === 1 ? "Unit" : "Units"}
                </span>
              )}
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* ============ LEFT COLUMN ============ */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items Card */}
            <div
              className="chk-up bg-white rounded-[2rem] shadow-lg shadow-orange-900/5 border border-orange-100 p-5 sm:p-7"
              style={{ "--d": "100ms" }}
            >
              <div className="flex items-center justify-between pb-4 border-b border-orange-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
                    <ShoppingBag size={20} />
                  </div>

                  <div>
                    <h2 className="chk-display text-xl font-extrabold text-[#2b1608]">
                      Your Order Items
                    </h2>
                    <p className="text-xs text-[#7c5840] font-medium">
                      {itemCount} {itemCount === 1 ? "dish" : "dishes"} ready
                      for checkout
                    </p>
                  </div>
                </div>

                <Link
                  to="/MyCart"
                  className="text-xs font-extrabold text-orange-600 hover:text-orange-700 underline underline-offset-4"
                >
                  Edit Cart
                </Link>
              </div>

              <div className="divide-y divide-orange-100/80 mt-2">
                {cart?.map((item) => {
                  const product = item.productId;

                  return (
                    <div
                      key={item._id}
                      className="group flex items-center gap-4 py-4 transition-colors hover:bg-[#fffaf5] rounded-2xl px-2 -mx-2"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-orange-100 bg-orange-50 shrink-0 shadow-2xs">
                        <img
                          src={product?.image}
                          alt={product?.productName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="chk-display text-base sm:text-lg font-extrabold text-[#2b1608] truncate group-hover:text-orange-600 transition-colors">
                          {product?.productName}
                        </h3>

                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs sm:text-sm font-semibold text-[#7c5840]">
                            ₹{product?.price} × {item.quantity}
                          </span>
                          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-extrabold text-orange-700">
                            Qty {item.quantity}
                          </span>
                        </div>
                      </div>

                      <p className="chk-display text-lg font-extrabold text-[#2b1608] shrink-0 tabular-nums">
                        ₹{product?.price * item.quantity}
                      </p>
                    </div>
                  );
                })}

                {(!cart || cart.length === 0) && (
                  <div className="text-center py-12">
                    <div className="chk-float w-18 h-18 mx-auto rounded-3xl bg-orange-100 flex items-center justify-center">
                      <ShoppingBag size={34} className="text-orange-500" />
                    </div>

                    <h3 className="chk-display text-xl font-extrabold text-[#2b1608] mt-4">
                      Your cart is empty
                    </h3>
                    <p className="text-[#8a6a52] mt-1 text-sm">
                      Add delicious food items before checking out.
                    </p>

                    <button
                      onClick={() => navigate("/product")}
                      className="chk-shine mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-2xl font-extrabold text-sm shadow-lg shadow-orange-300/60 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Utensils size={16} />
                      Explore Menu
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Gateway Card */}
            <div
              className="chk-up bg-white rounded-[2rem] shadow-lg shadow-orange-900/5 border border-orange-100 p-5 sm:p-7"
              style={{ "--d": "180ms" }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <h2 className="chk-display text-xl font-extrabold text-[#2b1608]">
                      Payment Method
                    </h2>
                    <p className="text-xs text-[#7c5840] font-medium">
                      Instant confirmation via encrypted Razorpay gateway
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 mt-5 border-2 border-orange-300 bg-gradient-to-r from-[#fff7ed] to-[#fffaf5] rounded-2xl p-4 shadow-2xs">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25 shrink-0">
                  <CreditCard size={20} />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-extrabold text-[#2b1608] text-sm">
                      Razorpay Checkout
                    </p>
                    <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-extrabold text-orange-700">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-[#7c5840] mt-0.5 truncate">
                    UPI (GPay, PhonePe, Paytm), Cards & Net Banking
                  </p>
                </div>

                <CheckCircle2
                  size={22}
                  className="ml-auto text-emerald-600 shrink-0"
                />
              </div>

              {user?.name && (
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7c5840] bg-[#fffaf5] border border-orange-100 rounded-xl px-3.5 py-2.5">
                  <span>Ordering as:</span>
                  <span className="font-extrabold text-[#2b1608]">
                    {user.name}
                  </span>
                  {user.email && <span>• {user.email}</span>}
                </div>
              )}
            </div>
          </div>

          {/* ============ RIGHT COLUMN: BILL RECEIPT ============ */}
          <aside
            className="chk-up relative overflow-hidden bg-white rounded-[2rem] shadow-xl shadow-orange-900/5 border border-orange-100 sticky top-20"
            style={{ "--d": "240ms" }}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-red-500" />

            <div className="p-6">
              <div className="flex items-center justify-between pb-4 border-b border-orange-100">
                <h2 className="chk-display text-xl font-extrabold text-[#2b1608]">
                  Bill Summary
                </h2>
                <span className="rounded-full bg-orange-50 border border-orange-200 px-2.5 py-0.5 text-[11px] font-extrabold text-orange-700">
                  Instant Token
                </span>
              </div>

              <div className="space-y-3.5 mt-5 text-sm">
                <div className="flex justify-between text-[#7c5840]">
                  <span>Items ({totalQuantity})</span>
                  <span className="font-extrabold text-[#2b1608]">
                    ₹{totalAmount || 0}
                  </span>
                </div>

                <div className="flex justify-between text-[#7c5840]">
                  <span>Counter Pickup</span>
                  <span className="font-extrabold text-emerald-600">FREE</span>
                </div>

                <div className="flex justify-between text-[#7c5840]">
                  <span>Platform Fee</span>
                  <span className="font-extrabold text-emerald-600">₹0</span>
                </div>
              </div>
            </div>

            {/* Ticket Perforation Cutout */}
            <div className="relative h-0">
              <span className="absolute -left-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
              <span className="absolute -right-3 -top-3 z-10 h-6 w-6 rounded-full border border-orange-100 bg-[#fffaf5]" />
              <span className="absolute left-5 right-5 top-0 border-t-2 border-dashed border-orange-200" />
            </div>

            <div className="bg-[#fff8f1] p-6 pt-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8a6a52]">
                    To Pay
                  </p>
                  <p className="text-[11px] text-[#8a6a52]">
                    Inclusive of all taxes
                  </p>
                </div>

                <span className="chk-display text-3xl font-extrabold text-orange-600 tabular-nums">
                  ₹{totalAmount || 0}
                </span>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading || !cart?.length}
                className="chk-shine w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 hover:shadow-xl hover:shadow-orange-400/40 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 text-white py-4 rounded-2xl font-extrabold shadow-lg shadow-orange-300/60 transition-all duration-300 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard size={20} />
                    Pay ₹{totalAmount || 0}
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#7c5840] mt-4">
                <ShieldCheck size={15} className="text-emerald-600" />
                100% Secure payment powered by Razorpay
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* ============ MOBILE STICKY PAY BAR ============ */}
      {cart && cart.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-orange-200/80 bg-white/95 backdrop-blur-xl px-4 py-3 shadow-[0_-10px_30px_rgba(249,115,22,0.12)]">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a52]">
                Total Payable
              </p>
              <p className="chk-display text-2xl font-extrabold text-[#2b1608]">
                ₹{totalAmount || 0}
              </p>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading || !cart?.length}
              className="chk-shine inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-400/35 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Wait...
                </>
              ) : (
                <>
                  <CreditCard size={17} />
                  Pay ₹{totalAmount || 0}
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
