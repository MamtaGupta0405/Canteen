import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  Home,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Utensils,
  Sparkles,
  Receipt,
  Flame,
} from "lucide-react";
import { getCartThunk } from "../../Store/AddToCard/CartApi";
import { AddtoCartCard } from "./AddtoCartCard";

const FLOATING_FOOD = [
  { e: "🍔", left: "8%", dur: "14s", delay: "0s", size: "1.6rem" },
  { e: "🍟", left: "26%", dur: "18s", delay: "-5s", size: "1.45rem" },
  { e: "🍕", left: "52%", dur: "16s", delay: "-2s", size: "1.65rem" },
  { e: "☕", left: "74%", dur: "19s", delay: "-8s", size: "1.5rem" },
  { e: "🍩", left: "90%", dur: "15s", delay: "-4s", size: "1.55rem" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .cart-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
  .cart-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

  @keyframes cartUp {
    from { opacity: 0; transform: translateY(24px) scale(.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes cartPop {
    from { opacity: 0; transform: scale(.9) translateY(14px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes cartDrop {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cartFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-8px) rotate(4deg); }
  }
  @keyframes cartBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(35px, -25px) scale(1.1); }
    66%      { transform: translate(-25px, 22px) scale(.94); }
  }
  @keyframes cartRise {
    0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
    15%  { opacity: .45; }
    85%  { opacity: .45; }
    100% { transform: translateY(-18rem) rotate(300deg); opacity: 0; }
  }
  @keyframes cartGradient {
    to { background-position: 250% 0; }
  }
  @keyframes cartShine {
    0%   { left: -75%; }
    55%, 100% { left: 135%; }
  }
  @keyframes cartPing {
    0%   { transform: scale(1); opacity: .65; }
    100% { transform: scale(2); opacity: 0; }
  }

  .cart-up   { animation: cartUp .7s cubic-bezier(.16, 1, .3, 1) both; animation-delay: var(--d, 0ms); }
  .cart-pop  { animation: cartPop .65s cubic-bezier(.3, 1.3, .5, 1) both; animation-delay: var(--d, 0ms); }
  .cart-drop { animation: cartDrop .6s cubic-bezier(.16, 1, .3, 1) both; }
  .cart-float { animation: cartFloat 4.2s ease-in-out infinite; }
  .cart-blob  { animation: cartBlob 14s ease-in-out infinite; }
  .cart-ping  { animation: cartPing 1.8s ease-out infinite; }

  .cart-rise {
    position: absolute;
    bottom: -2.2rem;
    opacity: 0;
    animation: cartRise var(--dur, 15s) linear infinite;
    animation-delay: var(--delay, 0s);
  }

  .cart-gradient-text {
    background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: cartGradient 5s linear infinite;
  }

  .cart-shine {
    position: relative;
    overflow: hidden;
  }
  .cart-shine::after {
    content: "";
    position: absolute;
    top: 0;
    left: -75%;
    width: 45%;
    height: 100%;
    background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
    transform: skewX(-22deg);
    animation: cartShine 3.2s ease-in-out infinite;
    pointer-events: none;
  }

  .cart-dots {
    background-image: radial-gradient(rgba(234,88,12,.14) 1.3px, transparent 1.3px);
    background-size: 22px 22px;
  }
`;

export const AddtoCart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthorized } = useSelector((state) => state.userReducer);
  const { cart, totalAmount } = useSelector((state) => state.CardReducer);

  useEffect(() => {
    if (isAuthorized) {
      dispatch(getCartThunk());
    }
  }, [dispatch, isAuthorized]);

  /* ============ NOT LOGGED IN VIEW ============ */
  if (!isAuthorized) {
    return (
      <div className="cart-body relative min-h-screen overflow-hidden bg-[#fffaf5] flex items-center justify-center px-4">
        <style>{styles}</style>

        <div className="cart-dots pointer-events-none absolute inset-0 opacity-70" />
        <div className="cart-blob pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl" />
        <div
          className="cart-blob pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-300/30 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />

        <div className="cart-pop relative bg-white/95 backdrop-blur-xl shadow-2xl shadow-orange-900/10 border border-orange-100 rounded-[2rem] p-8 sm:p-10 text-center max-w-md w-full">
          <div className="cart-float bg-gradient-to-br from-orange-500 to-amber-500 w-18 h-18 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-orange-500/30">
            <LockKeyhole size={32} className="text-white" />
          </div>

          <h2 className="cart-display text-2xl sm:text-3xl font-extrabold text-[#2b1608]">
            Login <span className="cart-gradient-text">Required</span>
          </h2>

          <p className="text-[#7c5840] mt-2 text-sm font-medium">
            Please login to your CampusBite account to view and manage your food
            cart.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="cart-shine mt-7 w-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 hover:shadow-xl hover:shadow-orange-400/40 hover:-translate-y-0.5 active:scale-95 text-white py-3.5 rounded-2xl font-extrabold shadow-lg shadow-orange-300/50 transition-all duration-300 cursor-pointer"
          >
            Login Now
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-4 inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-bold text-sm transition cursor-pointer"
          >
            <Home size={15} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const itemCount = cart?.length || 0;
  const totalQuantity =
    cart?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0;

  return (
    <div className="cart-body relative min-h-screen overflow-x-clip bg-[#fffaf5] text-[#2b1608] pb-24 lg:pb-12">
      <style>{styles}</style>

      {/* Ambient Background Blobs */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-orange-300/25 blur-3xl cart-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-amber-300/25 blur-3xl cart-blob"
        style={{ animationDelay: "-5s" }}
      />

      {/* ============ STICKY TOP NAV ============ */}
      <header className="cart-drop sticky top-0 z-40 border-b border-orange-100 bg-white/85 backdrop-blur-xl">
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
            <span className="cart-display text-lg font-extrabold tracking-tight text-[#2b1608]">
              Campus<span className="text-orange-500">Bite</span>
            </span>
          </div>

          <Link
            to="/product"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50/90 px-3.5 py-2 text-xs sm:text-sm font-bold text-orange-700 hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <span>+ Add More</span>
          </Link>
        </div>
      </header>

      <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-6">
        {/* ============ HERO BANNER ============ */}
        <section className="cart-up relative overflow-hidden rounded-[2rem] border border-orange-200/80 bg-gradient-to-br from-[#fff3e6] via-[#fff8f0] to-[#ffedd5] px-6 sm:px-8 py-7 mb-8 shadow-lg shadow-orange-900/5">
          <div className="cart-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]" />

          {/* Floating food emojis */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {FLOATING_FOOD.map((f) => (
              <span
                key={f.e}
                className="cart-rise"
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
                <span className="cart-ping absolute inset-0 rounded-2xl bg-orange-400/50" />
                <div className="cart-float relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30">
                  <ShoppingCart size={28} className="text-white" />
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white/90 px-3 py-0.5 text-[11px] font-extrabold text-orange-700 shadow-2xs mb-1.5">
                  <Sparkles size={12} className="text-orange-500" />
                  Ready for Pickup
                </div>

                <h1 className="cart-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2b1608]">
                  My <span className="cart-gradient-text">Food Cart</span>
                </h1>

                <p className="text-[#7c5840] text-xs sm:text-sm font-medium mt-0.5">
                  Review your delicious picks before placing your canteen order
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              <span className="inline-flex items-center gap-1.5 bg-white/95 border border-orange-200 text-[#2b1608] px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold shadow-xs">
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

        {/* ============ EMPTY CART STATE ============ */}
        {!cart || cart.length === 0 ? (
          <div className="cart-pop relative overflow-hidden max-w-lg mx-auto bg-white/95 rounded-[2rem] shadow-xl shadow-orange-900/5 border-2 border-dashed border-orange-200 p-10 sm:p-12 text-center">
            <span className="cart-float absolute left-8 top-8 text-3xl">
              🍔
            </span>
            <span
              className="cart-float absolute right-8 top-10 text-3xl"
              style={{ animationDelay: "1.2s" }}
            >
              🍕
            </span>

            <div className="cart-float w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-xl shadow-orange-500/25">
              <ShoppingCart size={36} className="text-white" />
            </div>

            <h2 className="cart-display text-2xl sm:text-3xl font-extrabold text-[#2b1608] mt-6">
              Your Cart is Empty!
            </h2>

            <p className="text-[#8a6a52] mt-2 text-sm max-w-xs mx-auto">
              Hungry? Explore fresh snacks, meals, and beverages from your
              campus canteen.
            </p>

            <button
              onClick={() => navigate("/product")}
              className="cart-shine mt-7 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white px-8 py-3.5 rounded-2xl font-extrabold shadow-lg shadow-orange-400/35 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <Utensils size={18} />
              Explore Menu
            </button>
          </div>
        ) : (
          /* ============ CART ITEMS + ORDER SUMMARY ============ */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Product List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, idx) => (
                <AddtoCartCard key={item._id} cartItem={item} index={idx} />
              ))}
            </div>

            {/* Order Summary Ticket Card */}
            <aside
              className="cart-up relative overflow-hidden bg-white rounded-[2rem] shadow-xl shadow-orange-900/5 border border-orange-100 sticky top-20"
              style={{ "--d": "180ms" }}
            >
              {/* Top Gradient Accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-red-500" />

              <div className="p-6">
                <div className="flex items-center justify-between pb-4 border-b border-orange-100">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-100 text-orange-600">
                      <Receipt size={18} />
                    </span>
                    <h2 className="cart-display text-xl font-extrabold text-[#2b1608]">
                      Order Summary
                    </h2>
                  </div>

                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    No Extra Fees
                  </span>
                </div>

                <div className="space-y-3.5 mt-5 text-sm">
                  <div className="flex justify-between text-[#7c5840]">
                    <span>Selected Dishes</span>
                    <span className="font-extrabold text-[#2b1608]">
                      {itemCount}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#7c5840]">
                    <span>Total Quantity</span>
                    <span className="font-extrabold text-[#2b1608]">
                      {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#7c5840]">
                    <span>Item Subtotal</span>
                    <span className="font-extrabold text-[#2b1608]">
                      ₹{totalAmount}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#7c5840]">
                    <span>Canteen Packaging</span>
                    <span className="font-bold text-emerald-600">FREE</span>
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
                      Grand Total
                    </p>
                    <p className="text-[11px] text-[#8a6a52]">
                      Inclusive of all taxes
                    </p>
                  </div>

                  <span className="cart-display text-3xl font-extrabold text-orange-600 tabular-nums">
                    ₹{totalAmount}
                  </span>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="cart-shine group w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 hover:shadow-xl hover:shadow-orange-400/40 hover:-translate-y-0.5 active:scale-[0.98] text-white py-4 rounded-2xl font-extrabold shadow-lg shadow-orange-300/60 transition-all duration-300 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#7c5840] mt-4">
                  <ShieldCheck size={15} className="text-emerald-600" />
                  100% Safe & Instant Campus Checkout
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* ============ MOBILE STICKY CHECKOUT BAR ============ */}
      {cart && cart.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-orange-200/80 bg-white/95 backdrop-blur-xl px-4 py-3 shadow-[0_-10px_30px_rgba(249,115,22,0.12)]">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a52]">
                Grand Total ({totalQuantity} items)
              </p>
              <p className="cart-display text-2xl font-extrabold text-[#2b1608]">
                ₹{totalAmount}
              </p>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="cart-shine inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-400/35 active:scale-95 transition-all cursor-pointer"
            >
              <span>Checkout</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
