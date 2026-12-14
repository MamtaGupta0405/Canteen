import React, { useState, useMemo } from "react";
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
  Star,
  Sparkles,
} from "lucide-react";

const PARTICLES = [
  { e: "🍕", left: "5%", dur: "17s", delay: "0s", size: "2rem" },
  { e: "🥤", left: "17%", dur: "21s", delay: "-7s", size: "1.6rem" },
  { e: "🍩", left: "31%", dur: "18s", delay: "-3s", size: "1.9rem" },
  { e: "🍔", left: "45%", dur: "23s", delay: "-11s", size: "1.8rem" },
  { e: "🥪", left: "59%", dur: "19s", delay: "-8s", size: "1.7rem" },
  { e: "🍟", left: "73%", dur: "22s", delay: "-2s", size: "1.8rem" },
  { e: "☕", left: "85%", dur: "20s", delay: "-13s", size: "1.7rem" },
  { e: "🍰", left: "94%", dur: "24s", delay: "-5s", size: "1.9rem" },
];

const ORBIT = [
  { e: "🥤", a: 0 },
  { e: "🍟", a: 72 },
  { e: "🍩", a: 144 },
  { e: "🥪", a: 216 },
  { e: "☕", a: 288 },
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const isValidEmail = (email) => EMAIL_REGEX.test(email.trim());

export const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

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

  const passScore = useMemo(() => {
    const p = formData.password;
    let s = 0;
    if (p.length >= 6) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  }, [formData.password]);

  const strengthMeta = useMemo(() => {
    if (!formData.password)
      return { label: "", bar: "bg-orange-100", text: "" };
    if (passScore <= 1)
      return { label: "Weak", bar: "bg-red-500", text: "text-red-600" };
    if (passScore === 2)
      return { label: "Fair", bar: "bg-orange-500", text: "text-orange-600" };
    if (passScore === 3)
      return { label: "Good", bar: "bg-amber-500", text: "text-amber-600" };
    return { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-600" };
  }, [formData.password, passScore]);

  const nameOk = formData.name.trim().length >= 2;
  const emailValid = isValidEmail(formData.email);
  const showEmailError =
    emailTouched && formData.email.trim().length > 0 && !emailValid;
  const phoneOk = formData.contactNumber.length === 10;
  const passOk = formData.password.length >= 6;
  const formValid = nameOk && emailValid && phoneOk && passOk;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailTouched(true);

    if (!nameOk) {
      toast.error("Please enter a valid name");
      return;
    }

    if (!emailValid) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!phoneOk) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    if (!passOk) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await dispatch(
        registerThunk({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
        }),
      ).unwrap();

      toast.success(response.message || "Registration successful!");

      navigate("/otpVerify", {
        state: {
          email: formData.email.trim(),
        },
      });
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 text-[#2b1608] text-sm font-medium placeholder:text-[#b8998a] outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-orange-500/10";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300 pointer-events-none";

  const roles = [
    { value: "student", label: "Student", icon: GraduationCap },
    { value: "staff", label: "Staff", icon: Briefcase },
  ];

  return (
    <div className="rg-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .rg-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .rg-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .rg-up { opacity: 0; animation: rgUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rgUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }

        .rg-pop { opacity: 0; animation: rgPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rgPop { from { opacity: 0; transform: scale(.88) translateY(24px); } to { opacity: 1; transform: none; } }

        .rg-slide-left { opacity: 0; animation: rgSlideL .9s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes rgSlideL { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: none; } }

        .rg-check { animation: rgCheck .35s cubic-bezier(.3,1.6,.5,1) both; }
        @keyframes rgCheck { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }

        .rg-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rgGradient 5s linear infinite;
        }
        @keyframes rgGradient { to { background-position: 250% 0; } }

        .rg-blob { animation: rgBlob 14s ease-in-out infinite; }
        @keyframes rgBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(40px,-30px) scale(1.12); }
          66% { transform: translate(-30px,26px) scale(.92); }
        }

        .rg-rise {
          position: absolute; bottom: -3rem;
          opacity: 0;
          animation: rgRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.18));
        }
        @keyframes rgRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .55; }
          90%  { opacity: .55; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .rg-float { animation: rgFloat 5s ease-in-out infinite; }
        .rg-float-2 { animation: rgFloat 6.5s ease-in-out infinite reverse; }
        .rg-float-3 { animation: rgFloat 4.2s ease-in-out infinite; animation-delay: -1.5s; }
        @keyframes rgFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

        .rg-spin { animation: rgSpin 22s linear infinite; }
        .rg-spin-rev { animation: rgSpin 22s linear infinite reverse; }
        .rg-spin-slow { animation: rgSpin 40s linear infinite; }
        @keyframes rgSpin { to { transform: rotate(360deg); } }

        .rg-hero-food { animation: rgBounce 3s ease-in-out infinite; }
        @keyframes rgBounce {
          0%, 100% { transform: translateY(0) scale(1) rotate(-4deg); }
          50% { transform: translateY(-10px) scale(1.06) rotate(4deg); }
        }

        .rg-pulse-ring { animation: rgPulse 2.8s ease-out infinite; }
        .rg-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes rgPulse {
          0% { transform: scale(.7); opacity: .6; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        .rg-tick { animation: rgTick 2s ease-in-out infinite; transform-origin: center; }
        @keyframes rgTick {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-12deg); }
          75% { transform: rotate(12deg); }
        }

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
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.6), transparent);
          transform: skewX(-20deg);
          animation: rgShine 3s ease-in-out infinite;
        }
        .rg-shine:disabled::after { display: none; }
        @keyframes rgShine { 0% { left: -75%; } 55%, 100% { left: 130%; } }

        .rg-card-glow::before {
          content: "";
          position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .55;
          filter: blur(14px);
          animation: rgAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes rgAngle { to { --ang: 360deg; } }

        .rg-dots {
          background-image: radial-gradient(rgba(234,88,12,.2) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
          animation: rgDots 30s linear infinite;
        }
        @keyframes rgDots { to { background-position: 220px 220px; } }

        @media (prefers-reduced-motion: reduce) {
          .rg-up, .rg-pop, .rg-slide-left, .rg-check { opacity: 1; animation: none; transform: none; }
          .rg-gradient-text, .rg-blob, .rg-float, .rg-float-2, .rg-float-3,
          .rg-spin, .rg-spin-rev, .rg-spin-slow, .rg-hero-food, .rg-pulse-ring,
          .rg-tick, .rg-wave, .rg-shine::after, .rg-card-glow::before,
          .rg-dots { animation: none; }
          .rg-rise { display: none; }
        }
      `}</style>

      {/* ============ Background decor ============ */}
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

      {/* Rising food particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="rg-rise"
            style={{
              left: p.left,
              fontSize: p.size,
              "--dur": p.dur,
              "--delay": p.delay,
            }}
          >
            {p.e}
          </span>
        ))}
      </div>

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 px-4 sm:px-6 lg:px-10 py-8">
        {/* ============ LEFT: Showcase (desktop only) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="rg-slide-left flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="rg-float-3 w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="rg-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="rg-up rg-display mt-8 text-6xl font-extrabold leading-[1.03] tracking-tight"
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

            {/* ===== Animated food orbit ===== */}
            <div
              className="rg-pop relative mt-10 h-80 w-full"
              style={{ "--d": "380ms" }}
            >
              <div className="absolute left-[8rem] top-1/2 -translate-y-1/2">
                <div className="rg-pulse-ring absolute -inset-0 w-44 h-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-400" />
                <div className="rg-pulse-ring two absolute -inset-0 w-44 h-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400" />
              </div>

              <div className="absolute left-[8rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72">
                <div className="rg-spin-slow absolute inset-3 rounded-full border-2 border-dashed border-orange-300" />

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-36 h-36 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 shadow-2xl shadow-orange-500/40">
                  <span className="rg-hero-food text-7xl">🍕</span>
                </div>

                <div className="rg-spin absolute inset-0">
                  {ORBIT.map(({ e, a }) => (
                    <div
                      key={e}
                      className="absolute left-1/2 top-1/2 -ml-7 -mt-7"
                      style={{
                        transform: `rotate(${a}deg) translateX(128px) rotate(${-a}deg)`,
                      }}
                    >
                      <div className="rg-spin-rev grid place-items-center w-14 h-14 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 text-3xl">
                        {e}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rg-float absolute right-0 top-4 rotate-[3deg] flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-green-100 text-green-600">
                  <Timer size={20} className="rg-tick" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Sign up in 1 min
                  </p>
                  <p className="text-xs text-[#8a6a52]">Quick & easy</p>
                </div>
              </div>

              <div className="rg-float-2 absolute right-6 bottom-10 -rotate-[3deg] flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-amber-100 text-amber-600">
                  <Star size={20} className="fill-amber-400" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Student favourite
                  </p>
                  <p className="text-xs text-[#8a6a52]">Loved on campus</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div
              className="rg-up mt-4 flex flex-wrap gap-3"
              style={{ "--d": "560ms" }}
            >
              {[
                { icon: Zap, text: "Order in a few taps" },
                { icon: Clock, text: "No long lines" },
                { icon: ShieldCheck, text: "Safe & secure" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="group inline-flex items-center gap-2 bg-white border border-orange-100 rounded-full pl-2 pr-4 py-1.5 text-sm font-semibold text-[#4a2a14] shadow-sm hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/20 hover:border-orange-300 transition-all duration-300"
                >
                  <span className="grid place-items-center w-7 h-7 rounded-full bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-12 transition-all duration-300">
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
            className="rg-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-semibold mb-6 transition cursor-pointer"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back
          </button>

          {/* Mobile logo */}
          <div
            className="rg-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="rg-float-3 w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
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
            className="rg-pop rg-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "150ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-extrabold text-orange-700 mb-2.5">
                <Sparkles size={12} /> Step 1 of 2 · Quick Sign Up
              </div>
              <h2 className="rg-display text-3xl font-extrabold tracking-tight">
                Create account <span className="rg-wave">🍽️</span>
              </h2>
              <p className="text-[#8a6a52] mt-1.5 text-sm">
                Join CampusBite and enjoy delicious food.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                  <Mail
                    size={19}
                    className={`${iconClass} ${
                      showEmailError ? "!text-rose-500" : ""
                    }`}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => setEmailTouched(true)}
                    required
                    autoComplete="email"
                    aria-invalid={showEmailError}
                    className={`${inputClass} pr-4 ${
                      showEmailError
                        ? "!border-rose-400 focus:!border-rose-500 focus:!ring-rose-100"
                        : ""
                    }`}
                  />
                </div>
                {showEmailError && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">
                    Please enter a valid email (e.g. name@example.com)
                  </p>
                )}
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
                      phoneOk ? "text-emerald-600" : "text-[#c4a592]"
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 hover:scale-110 active:scale-90 transition cursor-pointer"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {formData.password && (
                  <div className="rg-check mt-2.5 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i <= passScore ? strengthMeta.bar : "bg-orange-100"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span
                        className={`flex items-center gap-1 ${
                          passOk ? "text-emerald-600" : "text-[#b8998a]"
                        }`}
                      >
                        {passOk ? <Check size={13} /> : <X size={13} />}
                        At least 6 characters
                      </span>
                      <span className={`font-extrabold ${strengthMeta.text}`}>
                        {strengthMeta.label}
                      </span>
                    </div>
                  </div>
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
                        className={`group flex items-center justify-center gap-2 py-3 rounded-2xl border text-sm font-bold transition-all duration-300 active:scale-95 cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30 scale-[1.04]"
                            : "bg-[#fff6ec] border-orange-100 text-[#4a2a14] hover:border-orange-400 hover:-translate-y-1 hover:shadow-md hover:shadow-orange-500/10"
                        }`}
                      >
                        <Icon
                          size={18}
                          className="group-hover:scale-125 group-hover:-rotate-6 transition-transform duration-300"
                        />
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
                  disabled={loading || !formValid}
                  className="rg-shine group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/50 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-bold py-4 rounded-2xl shadow-xl shadow-orange-500/30 transition-all duration-500 cursor-pointer"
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
                        className="group-hover:translate-x-1.5 transition-transform duration-300"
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
                  className="text-orange-600 font-bold ml-1 hover:text-orange-700 hover:underline underline-offset-4 transition"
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
