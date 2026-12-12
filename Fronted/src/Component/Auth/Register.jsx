import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerThunk } from "../../Store/User/UserApi";
import { toast } from "react-hot-toast";

import {
  UserRound,
  Mail,
  Lock,
  Phone,
  GraduationCap,
  Briefcase,
  Eye,
  EyeOff,
  Utensils,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Check,
  X,
  Zap,
  Clock,
  ShieldCheck,
  Timer,
} from "lucide-react";

export const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    role: "student",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      if (/^[a-zA-Z ]*$/.test(value)) {
        setFormData({ ...formData, name: value });
      }
      return;
    }

    if (name === "contactNumber") {
      if (/^\d{0,10}$/.test(value)) {
        setFormData({ ...formData, contactNumber: value });
      }
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      toast.error("Please enter a valid name");
      return;
    }

    if (!/^\d{10}$/.test(formData.contactNumber)) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await dispatch(registerThunk(formData)).unwrap();

      toast.success(response.message || "Registration successful!");

      navigate("/otpVerify", {
        state: {
          email: formData.email,
        },
      });
    } catch (error) {
      toast.error(error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const phoneOk = formData.contactNumber.length === 10;
  const passOk = formData.password.length >= 6;

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 text-[#2b1608] text-sm placeholder:text-[#b8998a] outline-none transition-all hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 transition-colors pointer-events-none";

  const roles = [
    { value: "student", label: "Student", icon: GraduationCap },
    { value: "staff", label: "Staff", icon: Briefcase },
  ];

  return (
    <div className="rg-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rg-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .rg-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .rg-up { opacity: 0; animation: rgUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rgUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

        .rg-pop { opacity: 0; animation: rgPop .7s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rgPop { from { opacity: 0; transform: scale(.9) translateY(20px); } to { opacity: 1; transform: none; } }

        .rg-check { animation: rgCheck .35s cubic-bezier(.3,1.6,.5,1) both; }
        @keyframes rgCheck { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }

        .rg-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rgGradient 6s linear infinite;
        }
        @keyframes rgGradient { to { background-position: 250% 0; } }

        .rg-blob { animation: rgBlob 14s ease-in-out infinite; }
        @keyframes rgBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-24px) scale(1.1); }
          66% { transform: translate(-24px,22px) scale(.94); }
        }

        .rg-float { animation: rgFloat 5s ease-in-out infinite; }
        .rg-float-2 { animation: rgFloat 6.5s ease-in-out infinite reverse; }
        @keyframes rgFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }

        .rg-bar { transform-origin: left; animation: rgBar 3.5s ease-in-out infinite; }
        @keyframes rgBar { 0% { transform: scaleX(.1); } 70%, 100% { transform: scaleX(.85); } }

        .rg-wave { display: inline-block; transform-origin: 70% 70%; animation: rgWave 2.4s ease-in-out infinite; }
        @keyframes rgWave {
          0%, 60%, 100% { transform: rotate(0); }
          10%, 30% { transform: rotate(14deg); }
          20%, 40% { transform: rotate(-8deg); }
          50% { transform: rotate(10deg); }
        }

        .rg-shine { position: relative; overflow: hidden; }
        .rg-shine::after {
          content: "";
          position: absolute; top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: rgShine 3.2s ease-in-out infinite;
        }
        .rg-shine:disabled::after { display: none; }
        @keyframes rgShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        .rg-dots {
          background-image: radial-gradient(rgba(234,88,12,.2) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .rg-up, .rg-pop, .rg-check { opacity: 1; animation: none; transform: none; }
          .rg-gradient-text, .rg-blob, .rg-float, .rg-float-2,
          .rg-bar, .rg-wave, .rg-shine::after { animation: none; }
        }
      `}</style>

      {/* Background decor */}
      <div className="rg-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="rg-blob pointer-events-none absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/40 blur-3xl" />
      <div
        className="rg-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/40 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="rg-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/30 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 px-4 sm:px-6 lg:px-10 py-8">
        {/* ============ LEFT: Showcase (desktop only) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-lg">
            <div
              className="rg-up flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="rg-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="rg-up rg-display mt-10 text-6xl font-extrabold leading-[1.03] tracking-tight"
              style={{ "--d": "120ms" }}
            >
              Join the club,
              <span className="block rg-gradient-text pb-1">eat smarter.</span>
            </h1>

            <p
              className="rg-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "240ms" }}
            >
              Create your account in under a minute and order from your campus
              canteen without the wait.
            </p>

            {/* Floating showcase */}
            <div
              className="rg-pop relative mt-12 h-56"
              style={{ "--d": "380ms" }}
            >
              <div className="rg-float absolute left-0 top-0 w-60 bg-white rounded-3xl border border-orange-100 shadow-2xl shadow-orange-900/10 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#8a6a52]">
                    Order token
                  </p>
                  <p className="rg-display text-2xl font-extrabold">#42</p>
                </div>
                <div className="mt-3 h-2 rounded-full bg-orange-100 overflow-hidden">
                  <div className="rg-bar h-full w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                  <Timer size={13} />
                  Ready in 8 min
                </p>
              </div>

              <div className="rg-float-2 absolute left-56 top-14 grid place-items-center w-20 h-20 rounded-3xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-4xl rotate-[8deg]">
                🍕
              </div>
              <div className="rg-float absolute left-[26rem] top-2 grid place-items-center w-16 h-16 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl rotate-[-8deg]">
                🥤
              </div>
              <div className="rg-float-2 absolute left-[22rem] top-32 grid place-items-center w-16 h-16 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl rotate-[6deg]">
                🍟
              </div>
            </div>

            {/* Features */}
            <div
              className="rg-up mt-6 flex flex-wrap gap-3"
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
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{ "--d": "0ms" }}
            className="rg-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-semibold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-0.5 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back
          </button>

          {/* Mobile logo */}
          <div
            className="rg-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="rg-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="rg-pop relative bg-white/90 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "150ms" }}
          >
            {/* top accent */}
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

            <div className="mb-6">
              <h2 className="rg-display text-3xl font-extrabold tracking-tight">
                Create account <span className="rg-wave">🍽️</span>
              </h2>
              <p className="text-[#8a6a52] mt-2 text-sm">
                Join CampusBite and enjoy delicious food.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="rg-up" style={{ "--d": "280ms" }}>
                <label className="block text-sm font-bold mb-2">
                  Full Name
                </label>
                <div className="group relative">
                  <UserRound size={19} className={iconClass} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    autoComplete="name"
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="rg-up" style={{ "--d": "340ms" }}>
                <label className="block text-sm font-bold mb-2">
                  Email Address
                </label>
                <div className="group relative">
                  <Mail size={19} className={iconClass} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              {/* Contact Number */}
              <div className="rg-up" style={{ "--d": "400ms" }}>
                <label className="block text-sm font-bold mb-2">
                  Contact Number
                </label>
                <div className="group relative">
                  <Phone size={19} className={iconClass} />
                  <input
                    type="tel"
                    name="contactNumber"
                    placeholder="10 digit mobile number"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel"
                    className={`${inputClass} pr-20`}
                  />
                  <span
                    className={`absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-xs font-bold ${
                      phoneOk ? "text-green-600" : "text-[#c4a592]"
                    }`}
                  >
                    {phoneOk && <Check size={13} className="rg-check" />}
                    {formData.contactNumber.length}/10
                  </span>
                </div>
              </div>

              {/* Password */}
              <div className="rg-up" style={{ "--d": "460ms" }}>
                <label className="block text-sm font-bold mb-2">Password</label>
                <div className="group relative">
                  <Lock size={19} className={iconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 transition"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {formData.password && (
                  <p
                    className={`rg-check flex items-center gap-1.5 text-xs font-semibold mt-2 ${
                      passOk ? "text-green-600" : "text-[#b8998a]"
                    }`}
                  >
                    {passOk ? <Check size={13} /> : <X size={13} />}
                    At least 6 characters
                  </p>
                )}
              </div>

              {/* Role */}
              <div className="rg-up" style={{ "--d": "520ms" }}>
                <label className="block text-sm font-bold mb-2">I am a</label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map(({ value, label, icon: Icon }) => {
                    const active = formData.role === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, role: value })
                        }
                        aria-pressed={active}
                        className={`flex items-center justify-center gap-2 py-3 rounded-2xl border text-sm font-bold transition-all duration-300 ${
                          active
                            ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30 scale-[1.03]"
                            : "bg-[#fff6ec] border-orange-100 text-[#4a2a14] hover:border-orange-400 hover:-translate-y-0.5"
                        }`}
                      >
                        <Icon size={18} />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <div className="rg-up pt-1" style={{ "--d": "600ms" }}>
                <button
                  type="submit"
                  disabled={loading}
                  className="rg-shine group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 hover:-translate-y-0.5 hover:shadow-orange-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-bold py-4 rounded-2xl shadow-xl shadow-orange-500/30 transition-all duration-200"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight
                        size={19}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Login */}
            <div
              className="rg-up mt-7 pt-5 border-t border-dashed border-orange-200 text-center"
              style={{ "--d": "680ms" }}
            >
              <p className="text-sm text-[#8a6a52]">
                Already have an account?
                <Link
                  to="/login"
                  className="text-orange-600 font-bold ml-1 hover:text-orange-700 hover:underline underline-offset-2"
                >
                  Login
                </Link>
              </p>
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
