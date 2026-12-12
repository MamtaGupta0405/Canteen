import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  Utensils,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
  UserPlus,
  Loader2,
  ShieldCheck,
  Zap,
  Clock,
  Timer,
} from "lucide-react";

import { loginThunk } from "../../Store/User/UserApi";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await dispatch(loginThunk(formData)).unwrap();

      toast.success(response.message || "Login successful!");

      navigate("/");
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 transition-colors";

  return (
    <div className="lg-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .lg-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .lg-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .lg-up { opacity: 0; animation: lgUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes lgUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

        .lg-pop { opacity: 0; animation: lgPop .7s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes lgPop { from { opacity: 0; transform: scale(.9) translateY(20px); } to { opacity: 1; transform: none; } }

        .lg-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: lgGradient 6s linear infinite;
        }
        @keyframes lgGradient { to { background-position: 250% 0; } }

        .lg-blob { animation: lgBlob 14s ease-in-out infinite; }
        @keyframes lgBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-24px) scale(1.1); }
          66% { transform: translate(-24px,22px) scale(.94); }
        }

        .lg-float { animation: lgFloat 5s ease-in-out infinite; }
        .lg-float-2 { animation: lgFloat 6.5s ease-in-out infinite reverse; }
        @keyframes lgFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }

        .lg-bar { transform-origin: left; animation: lgBar 3.5s ease-in-out infinite; }
        @keyframes lgBar { 0% { transform: scaleX(.1); } 70%, 100% { transform: scaleX(.85); } }

        .lg-wave { display: inline-block; transform-origin: 70% 70%; animation: lgWave 2.4s ease-in-out infinite; }
        @keyframes lgWave {
          0%, 60%, 100% { transform: rotate(0); }
          10%, 30% { transform: rotate(16deg); }
          20%, 40% { transform: rotate(-8deg); }
          50% { transform: rotate(10deg); }
        }

        .lg-shine { position: relative; overflow: hidden; }
        .lg-shine::after {
          content: "";
          position: absolute; top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: lgShine 3.2s ease-in-out infinite;
        }
        .lg-shine:disabled::after { display: none; }
        @keyframes lgShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        .lg-dots {
          background-image: radial-gradient(rgba(234,88,12,.2) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .lg-up, .lg-pop { opacity: 1; animation: none; transform: none; }
          .lg-gradient-text, .lg-blob, .lg-float, .lg-float-2,
          .lg-bar, .lg-wave, .lg-shine::after { animation: none; }
        }
      `}</style>

      {/* Background decor */}
      <div className="lg-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="lg-blob pointer-events-none absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/40 blur-3xl" />
      <div
        className="lg-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/40 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="lg-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/30 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 px-4 sm:px-6 lg:px-10 py-8">
        {/* ============ LEFT: Showcase (desktop only) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-lg">
            <div
              className="lg-up flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="lg-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="lg-up lg-display mt-10 text-6xl font-extrabold leading-[1.03] tracking-tight"
              style={{ "--d": "120ms" }}
            >
              Skip the queue,
              <span className="block lg-gradient-text pb-1">eat fresh.</span>
            </h1>

            <p
              className="lg-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "240ms" }}
            >
              Order from your campus canteen in seconds and pick it up hot,
              right when it's ready.
            </p>

            {/* Floating showcase */}
            <div
              className="lg-pop relative mt-12 h-56"
              style={{ "--d": "380ms" }}
            >
              <div className="lg-float absolute left-0 top-0 w-60 bg-white rounded-3xl border border-orange-100 shadow-2xl shadow-orange-900/10 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#8a6a52]">
                    Order token
                  </p>
                  <p className="lg-display text-2xl font-extrabold">#42</p>
                </div>
                <div className="mt-3 h-2 rounded-full bg-orange-100 overflow-hidden">
                  <div className="lg-bar h-full w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                  <Timer size={13} />
                  Ready in 8 min
                </p>
              </div>

              <div className="lg-float-2 absolute left-56 top-14 grid place-items-center w-20 h-20 rounded-3xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-4xl rotate-[8deg]">
                🍔
              </div>
              <div className="lg-float absolute left-[26rem] top-2 grid place-items-center w-16 h-16 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl rotate-[-8deg]">
                ☕
              </div>
              <div className="lg-float-2 absolute left-[22rem] top-32 grid place-items-center w-16 h-16 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl rotate-[6deg]">
                🍰
              </div>
            </div>

            {/* Features */}
            <div
              className="lg-up mt-6 flex flex-wrap gap-3"
              style={{ "--d": "520ms" }}
            >
              {[
                { icon: Zap, text: "Order in a few taps" },
                { icon: Clock, text: "No long lines" },
                { icon: ShieldCheck, text: "Safe & secure" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 bg-white border border-orange-100 rounded-full pl-2 pr-4 py-1.5 text-sm font-semibold text-[#4a2a14] shadow-sm"
                >
                  <span className="grid place-items-center w-7 h-7 rounded-full bg-orange-100 text-orange-600">
                    <Icon size={15} />
                  </span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ============ RIGHT: Form ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <Link
            to="/"
            style={{ "--d": "0ms" }}
            className="lg-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-semibold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-0.5 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back to Home
          </Link>

          {/* Mobile logo */}
          <div
            className="lg-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="lg-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="lg-pop relative bg-white/90 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-10"
            style={{ "--d": "150ms" }}
          >
            {/* top accent */}
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

            <div className="mb-8">
              <h2 className="lg-display text-3xl font-extrabold tracking-tight">
                Welcome back! <span className="lg-wave">👋</span>
              </h2>
              <p className="text-[#8a6a52] mt-2 text-sm">
                Login to your account and enjoy your favourite food.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="lg-up" style={{ "--d": "300ms" }}>
                <label className="block text-sm font-bold mb-2">
                  Email Address
                </label>

                <div className="group relative">
                  <Mail size={19} className={iconClass} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="lg-up" style={{ "--d": "380ms" }}>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold">Password</label>
                  <Link
                    to="/forgotPassword"
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline underline-offset-2 transition"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="group relative">
                  <Lock size={19} className={iconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <div className="lg-up pt-1" style={{ "--d": "460ms" }}>
                <button
                  type="submit"
                  disabled={
                    loading || !formData.email.trim() || !formData.password
                  }
                  className="lg-shine w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:-translate-y-0.5 hover:shadow-orange-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all duration-200"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      Login to Account
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Register */}
            <div
              className="lg-up mt-8 pt-6 border-t border-dashed border-orange-200"
              style={{ "--d": "540ms" }}
            >
              <p className="text-center text-[#8a6a52] text-sm">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="mt-3 w-full flex items-center justify-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:-translate-y-0.5 font-bold py-3.5 rounded-2xl transition-all duration-200"
              >
                <UserPlus size={19} />
                Create New Account
              </Link>
            </div>
          </div>

          <p className="text-center text-[#8a6a52] text-xs mt-6">
            © {new Date().getFullYear()} CampusBite. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
