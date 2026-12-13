import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { otpVerifyThunk } from "../../Store/User/UserApi";
import { toast } from "react-hot-toast";
import {
  ShieldCheck,
  Mail,
  ArrowRight,
  Utensils,
  ArrowLeft,
  Loader2,
  Clock,
  Sparkles,
  CheckCircle2,
  MailCheck,
  Zap,
} from "lucide-react";

const PARTICLES = [
  { e: "🍔", left: "7%", dur: "16s", delay: "0s", size: "1.9rem" },
  { e: "🍕", left: "21%", dur: "20s", delay: "-6s", size: "1.6rem" },
  { e: "🍟", left: "36%", dur: "17s", delay: "-3s", size: "1.8rem" },
  { e: "☕", left: "52%", dur: "22s", delay: "-10s", size: "1.7rem" },
  { e: "🍩", left: "68%", dur: "18s", delay: "-8s", size: "1.9rem" },
  { e: "🥪", left: "83%", dur: "21s", delay: "-2s", size: "1.7rem" },
  { e: "🥤", left: "93%", dur: "19s", delay: "-5s", size: "1.6rem" },
];

export const OtpVerify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const inputsRef = useRef([]);

  const otp = digits.join("");
  const filledCount = digits.filter(Boolean).length;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
    secondsLeft % 60,
  ).padStart(2, "0")}`;

  const focusInput = (i) => inputsRef.current[i]?.focus();

  const handleChange = (i, value) => {
    const v = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 5) focusInput(i + 1);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      focusInput(i - 1);
    }
    if (e.key === "ArrowLeft" && i > 0) focusInput(i - 1);
    if (e.key === "ArrowRight" && i < 5) focusInput(i + 1);
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((d, idx) => (next[idx] = d));
    setDigits(next);
    focusInput(Math.min(pasted.length, 5));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email not found. Please register again.");
      return;
    }

    if (otp.length !== 6) {
      return toast.error("Please enter 6 digit OTP");
    }

    try {
      setLoading(true);

      const response = await dispatch(otpVerifyThunk({ email, otp })).unwrap();

      toast.success(response.message || "OTP verified successfully!");

      navigate("/login");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "OTP verification failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .otp-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .otp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .otp-up { opacity: 0; animation: otpUp .75s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes otpUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        .otp-pop { opacity: 0; animation: otpPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes otpPop { from { opacity: 0; transform: scale(.9) translateY(20px); } to { opacity: 1; transform: none; } }

        .otp-slide { opacity: 0; animation: otpSlide .85s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes otpSlide { from { opacity: 0; transform: translateX(-32px); } to { opacity: 1; transform: none; } }

        .otp-digit-pop { animation: otpDigitPop .26s cubic-bezier(.34,1.56,.64,1); }
        @keyframes otpDigitPop {
          0%   { transform: scale(.86); }
          60%  { transform: scale(1.08); }
          100% { transform: scale(1); }
        }

        .otp-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: otpGradient 5s linear infinite;
        }
        @keyframes otpGradient { to { background-position: 250% 0; } }

        .otp-blob { animation: otpBlob 14s ease-in-out infinite; }
        @keyframes otpBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(36px,-26px) scale(1.1); }
          66% { transform: translate(-26px,22px) scale(.93); }
        }

        .otp-rise {
          position: absolute; bottom: -3rem; opacity: 0;
          animation: otpRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.15));
        }
        @keyframes otpRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .5; }
          90%  { opacity: .5; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .otp-float { animation: otpFloat 4.6s ease-in-out infinite; }
        .otp-float-2 { animation: otpFloat 5.8s ease-in-out infinite reverse; }
        @keyframes otpFloat { 0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-12px) rotate(var(--r, 0deg)); } }

        .otp-spin-slow { animation: otpSpin 32s linear infinite; }
        @keyframes otpSpin { to { transform: rotate(360deg); } }

        .otp-pulse-ring { animation: otpPulse 2.8s ease-out infinite; }
        .otp-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes otpPulse {
          0% { transform: scale(.75); opacity: .65; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        .otp-shine { position: relative; overflow: hidden; }
        .otp-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 48%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: otpShine 3.2s ease-in-out infinite;
        }
        .otp-shine:disabled::after { display: none; }
        @keyframes otpShine { 0% { left: -75%; } 55%, 100% { left: 135%; } }

        .otp-card-glow::before {
          content: ""; position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .5; filter: blur(14px);
          animation: otpAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes otpAngle { to { --ang: 360deg; } }

        .otp-dots {
          background-image: radial-gradient(rgba(234,88,12,.18) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .otp-up, .otp-pop, .otp-slide { opacity: 1; animation: none; transform: none; }
          .otp-gradient-text, .otp-blob, .otp-float, .otp-float-2, .otp-spin-slow, .otp-pulse-ring, .otp-shine::after, .otp-card-glow::before, .otp-digit-pop { animation: none; }
          .otp-rise { display: none; }
        }
      `}</style>

      {/* Ambient Background Decor */}
      <div className="otp-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="otp-blob pointer-events-none absolute -top-24 -left-24 w-[25rem] h-[25rem] rounded-full bg-orange-300/35 blur-3xl" />
      <div
        className="otp-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/35 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />

      {/* Rising Food Particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="otp-rise"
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
        {/* ============ LEFT: Animated Verification Showcase (Desktop) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="otp-slide flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="otp-float w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="otp-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="otp-up otp-display mt-8 text-6xl font-extrabold leading-[1.04] tracking-tight"
              style={{ "--d": "110ms" }}
            >
              Almost there!
              <span className="block otp-gradient-text pb-1">
                Verify & feast.
              </span>
            </h1>

            <p
              className="otp-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "220ms" }}
            >
              One quick 6-digit verification code to confirm your campus email
              and unlock instant canteen ordering.
            </p>

            {/* Animated Shield Hub */}
            <div
              className="otp-pop relative mt-9 h-68 w-full"
              style={{ "--d": "330ms" }}
            >
              <div className="absolute left-[8.5rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 grid place-items-center">
                <div className="otp-pulse-ring absolute w-38 h-38 rounded-full border-2 border-orange-400" />
                <div className="otp-pulse-ring two absolute w-38 h-38 rounded-full border-2 border-amber-400" />
                <div className="otp-spin-slow absolute inset-2 rounded-full border-2 border-dashed border-orange-300" />

                <div className="otp-float relative grid place-items-center w-30 h-30 rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-2xl shadow-orange-500/40">
                  <ShieldCheck size={56} strokeWidth={2.2} />
                </div>
              </div>

              {/* Floating Chips */}
              <div
                className="otp-float absolute right-2 top-4 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600">
                  <MailCheck size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Verified Campus ID
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Safe & spam-free orders
                  </p>
                </div>
              </div>

              <div
                className="otp-float-2 absolute right-6 bottom-5 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "-2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                  <Zap size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Ready in 10 Seconds
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Zero queue, hot pickup
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Steps Pill Row */}
            <div
              className="otp-up mt-4 flex flex-wrap gap-2.5"
              style={{ "--d": "460ms" }}
            >
              {[
                { label: "1. Details Saved", done: true },
                { label: "2. Verify OTP", active: true },
                { label: "3. Order Food", done: false },
              ].map((step) => (
                <span
                  key={step.label}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition ${
                    step.active
                      ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-400/30"
                      : step.done
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-white text-[#8a6a52] border-orange-100"
                  }`}
                >
                  {step.done && <CheckCircle2 size={13} />}
                  {step.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ============ RIGHT: OTP Card ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <Link
            to="/login"
            style={{ "--d": "0ms" }}
            className="otp-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-bold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 shadow-xs group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back to Login
          </Link>

          {/* Mobile Logo */}
          <div
            className="otp-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="otp-float w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="otp-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="otp-pop otp-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "130ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500" />

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="otp-pulse-ring absolute inset-0 rounded-2xl bg-orange-300/60" />
                <div className="otp-float relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-400/35 flex items-center justify-center">
                  <ShieldCheck size={30} />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-extrabold text-orange-700 mb-2">
                <Sparkles size={12} /> Step 2 of 2 · Email Check
              </div>

              <h2 className="otp-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2b1608]">
                Verify Your Email
              </h2>
              <p className="text-[#8a6a52] mt-1.5 text-xs sm:text-sm leading-relaxed">
                Enter the 6-digit verification code sent to your inbox.
              </p>
            </div>

            {/* Email Display Pill */}
            <div
              className="otp-up flex items-center gap-3 bg-[#fff6ec] border border-orange-200/80 p-3.5 rounded-2xl mb-6"
              style={{ "--d": "210ms" }}
            >
              <div className="w-10 h-10 shrink-0 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-xl flex items-center justify-center shadow-sm">
                <Mail size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-[#8a6a52] font-extrabold uppercase tracking-wider">
                  Code sent to
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-[#2b1608] break-all">
                  {email || "Email not found"}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="otp-up" style={{ "--d": "290ms" }}>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#6b4a35]">
                    Enter 6-Digit OTP
                  </label>
                  <span className="text-[11px] font-extrabold text-orange-600">
                    {filledCount}/6 digits
                  </span>
                </div>

                {/* OTP Boxes */}
                <div className="flex justify-between gap-1.5 sm:gap-2.5">
                  {digits.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputsRef.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      autoComplete={i === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={d}
                      onChange={(e) => handleChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      onPaste={handlePaste}
                      onFocus={(e) => e.target.select()}
                      className={`w-11 h-14 sm:w-12 sm:h-15 text-center text-2xl font-extrabold text-[#2b1608] rounded-2xl border-2 outline-none transition-all duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-1 ${
                        d
                          ? "otp-digit-pop bg-[#fff6ec] border-orange-400 shadow-sm shadow-orange-200"
                          : "bg-[#fffaf5] border-orange-100 hover:border-orange-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Live Timer Badge */}
                <div className="mt-4 flex items-center justify-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold border ${
                      secondsLeft > 0
                        ? "bg-orange-50 border-orange-200 text-orange-700"
                        : "bg-red-50 border-red-200 text-red-600"
                    }`}
                  >
                    <Clock size={13} />
                    {secondsLeft > 0
                      ? `Expires in ${formattedTime}`
                      : "Code expired — please register again"}
                  </span>
                </div>
              </div>

              {/* Verify Button */}
              <div className="otp-up pt-1" style={{ "--d": "370ms" }}>
                <button
                  type="submit"
                  disabled={!email || otp.length !== 6 || loading}
                  className="otp-shine w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/45 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-orange-500/30 transition-all duration-500 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Verifying OTP...
                    </>
                  ) : (
                    <>
                      Verify & Continue
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-7 pt-5 border-t border-dashed border-orange-200 text-center">
              <p className="text-xs sm:text-sm text-[#8a6a52]">
                Already verified your email?{" "}
                <Link
                  to="/login"
                  className="text-orange-600 font-extrabold hover:text-orange-700 hover:underline underline-offset-2 transition"
                >
                  Login Now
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
