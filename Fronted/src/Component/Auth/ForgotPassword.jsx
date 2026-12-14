import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { forgotPasswordThunk } from "../../Store/User/UserApi";
import {
  Utensils,
  Mail,
  ArrowLeft,
  Send,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
  KeyRound,
  Clock,
  Sparkles,
  MailCheck,
  Check,
  Zap,
  LockOpen,
} from "lucide-react";

const PARTICLES = [
  { e: "🍔", left: "6%", dur: "16s", delay: "0s", size: "1.95rem" },
  { e: "🍕", left: "19%", dur: "20s", delay: "-6s", size: "1.65rem" },
  { e: "🍟", left: "33%", dur: "17s", delay: "-3s", size: "1.85rem" },
  { e: "☕", left: "48%", dur: "22s", delay: "-10s", size: "1.75rem" },
  { e: "🍩", left: "64%", dur: "18s", delay: "-8s", size: "1.95rem" },
  { e: "🥪", left: "79%", dur: "21s", delay: "-2s", size: "1.75rem" },
  { e: "🍰", left: "92%", dur: "19s", delay: "-5s", size: "1.65rem" },
];

const ORBIT_BADGES = [
  { icon: MailCheck, a: 0, bg: "bg-orange-100 text-orange-600" },
  { icon: ShieldCheck, a: 90, bg: "bg-emerald-100 text-emerald-600" },
  { icon: Clock, a: 180, bg: "bg-amber-100 text-amber-600" },
  { icon: LockOpen, a: 270, bg: "bg-rose-100 text-rose-600" },
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, message } = useSelector((state) => state.userReducer);

  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);

  const isEmailValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  const showEmailError =
    emailTouched && email.trim().length > 0 && !isEmailValid;

  const steps = useMemo(
    () => [
      {
        num: "01",
        title: "Enter Email",
        sub: isEmailValid ? "Looks good!" : "Registered ID",
        done: isEmailValid,
        active: !isEmailValid,
      },
      {
        num: "02",
        title: "Verify OTP",
        sub: "2-min code",
        done: false,
        active: isEmailValid,
      },
      {
        num: "03",
        title: "Reset Pass",
        sub: "Back to food",
        done: false,
        active: false,
      },
    ],
    [isEmailValid],
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailTouched(true);

    if (!isEmailValid) {
      return;
    }

    try {
      await dispatch(forgotPasswordThunk({ email: email.trim() })).unwrap();

      navigate("/resetPassword", {
        state: { email: email.trim() },
      });
    } catch (err) {
      console.log(err);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 pr-24 text-sm font-semibold text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-orange-500/10";

  return (
    <div className="fp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .fp-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .fp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .fp-up { opacity: 0; animation: fpUp .75s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes fpUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

        .fp-pop { opacity: 0; animation: fpPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes fpPop { from { opacity: 0; transform: scale(.88) translateY(22px); } to { opacity: 1; transform: none; } }

        .fp-slide { opacity: 0; animation: fpSlide .85s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes fpSlide { from { opacity: 0; transform: translateX(-34px); } to { opacity: 1; transform: none; } }

        .fp-badge-pop { animation: fpBadgePop .35s cubic-bezier(.34,1.56,.64,1) both; }
        @keyframes fpBadgePop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }

        .fp-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: fpGradient 5s linear infinite;
        }
        @keyframes fpGradient { to { background-position: 250% 0; } }

        .fp-blob { animation: fpBlob 14s ease-in-out infinite; }
        @keyframes fpBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(38px,-28px) scale(1.12); }
          66% { transform: translate(-28px,24px) scale(.92); }
        }

        .fp-rise {
          position: absolute; bottom: -3rem; opacity: 0;
          animation: fpRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.16));
        }
        @keyframes fpRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .52; }
          90%  { opacity: .52; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .fp-float { animation: fpFloat 4.6s ease-in-out infinite; }
        .fp-float-2 { animation: fpFloat 5.8s ease-in-out infinite reverse; }
        @keyframes fpFloat { 0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-13px) rotate(var(--r, 0deg)); } }

        .fp-spin { animation: fpSpin 24s linear infinite; }
        .fp-spin-rev { animation: fpSpin 24s linear infinite reverse; }
        .fp-spin-slow { animation: fpSpin 38s linear infinite; }
        @keyframes fpSpin { to { transform: rotate(360deg); } }

        .fp-key-wiggle { animation: fpKeyWiggle 3.2s ease-in-out infinite; }
        @keyframes fpKeyWiggle {
          0%, 100% { transform: rotate(-6deg) scale(1); }
          50%      { transform: rotate(8deg) scale(1.07); }
        }

        .fp-pulse-ring { animation: fpPulse 2.8s ease-out infinite; }
        .fp-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes fpPulse {
          0% { transform: scale(.72); opacity: .65; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        .fp-shine { position: relative; overflow: hidden; }
        .fp-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 48%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.58), transparent);
          transform: skewX(-20deg);
          animation: fpShine 3.1s ease-in-out infinite;
        }
        .fp-shine:disabled::after { display: none; }
        @keyframes fpShine { 0% { left: -75%; } 55%, 100% { left: 135%; } }

        .fp-card-glow::before {
          content: ""; position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .55; filter: blur(15px);
          animation: fpAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes fpAngle { to { --ang: 360deg; } }

        .fp-dots {
          background-image: radial-gradient(rgba(234,88,12,.19) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
          animation: fpDots 30s linear infinite;
        }
        @keyframes fpDots { to { background-position: 220px 220px; } }

        @media (prefers-reduced-motion: reduce) {
          .fp-up, .fp-pop, .fp-slide, .fp-badge-pop { opacity: 1; animation: none; transform: none; }
          .fp-gradient-text, .fp-blob, .fp-float, .fp-float-2, .fp-spin, .fp-spin-rev, .fp-spin-slow, .fp-key-wiggle, .fp-pulse-ring, .fp-shine::after, .fp-card-glow::before, .fp-dots { animation: none; }
          .fp-rise { display: none; }
        }
      `}</style>

      {/* Ambient Background Decor */}
      <div className="fp-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
      <div className="fp-blob pointer-events-none absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/35 blur-3xl" />
      <div
        className="fp-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/35 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="fp-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/25 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      {/* Rising Food Particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="fp-rise"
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
        {/* ============ LEFT: Orbiting Recovery Showcase (Desktop) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="fp-slide flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="fp-float w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="fp-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="fp-up fp-display mt-8 text-6xl font-extrabold leading-[1.03] tracking-tight"
              style={{ "--d": "110ms" }}
            >
              Locked out?
              <span className="block fp-gradient-text pb-1">
                Back in seconds.
              </span>
            </h1>

            <p
              className="fp-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "220ms" }}
            >
              We'll dispatch a 6-digit verification code straight to your campus
              inbox so you can reset your password and grab your meal.
            </p>

            {/* Orbiting Recovery Hub */}
            <div
              className="fp-pop relative mt-10 h-80 w-full"
              style={{ "--d": "340ms" }}
            >
              <div className="absolute left-[8.5rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72">
                <div className="fp-pulse-ring absolute inset-12 rounded-full border-2 border-orange-400" />
                <div className="fp-pulse-ring two absolute inset-12 rounded-full border-2 border-amber-400" />
                <div className="fp-spin-slow absolute inset-3 rounded-full border-2 border-dashed border-orange-300" />

                {/* Center Key Core */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-34 h-34 rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-2xl shadow-orange-500/40">
                  <KeyRound
                    size={58}
                    strokeWidth={2.2}
                    className="fp-key-wiggle"
                  />
                </div>

                {/* Orbiting Security Icons */}
                <div className="fp-spin absolute inset-0">
                  {ORBIT_BADGES.map(({ icon: Icon, a, bg }) => (
                    <div
                      key={a}
                      className="absolute left-1/2 top-1/2 -ml-6 -mt-6"
                      style={{
                        transform: `rotate(${a}deg) translateX(124px) rotate(${-a}deg)`,
                      }}
                    >
                      <div
                        className={`fp-spin-rev grid place-items-center w-12 h-12 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-900/10 ${bg}`}
                      >
                        <Icon size={21} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Info Chips */}
              <div
                className="fp-float absolute right-0 top-4 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                  <MailCheck size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Instant 6-Digit OTP
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Delivered to your inbox
                  </p>
                </div>
              </div>

              <div
                className="fp-float-2 absolute right-6 bottom-8 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "-2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-amber-100 text-amber-600">
                  <Zap size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    2-Minute Fast Reset
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Zero hassle, back to orders
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ RIGHT: Form Card ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <Link
            to="/login"
            style={{ "--d": "0ms" }}
            className="fp-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-bold mb-6 transition"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 shadow-xs group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Back to Login
          </Link>

          {/* Mobile Logo */}
          <div
            className="fp-up lg:hidden flex items-center gap-3 mb-6"
            style={{ "--d": "80ms" }}
          >
            <div className="fp-float w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="fp-display text-xl font-extrabold leading-none">
                Campus<span className="text-orange-500">Bite</span>
              </p>
              <p className="text-xs text-[#8a6a52] font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Main Card */}
          <div
            className="fp-pop fp-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "130ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500" />

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="fp-pulse-ring absolute inset-0 rounded-2xl bg-orange-300/60" />
                <div className="fp-float relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-400/35 flex items-center justify-center">
                  <KeyRound size={29} className="fp-key-wiggle" />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-extrabold text-orange-700 mb-2">
                <Sparkles size={12} /> Account Recovery
              </div>

              <h2 className="fp-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2b1608]">
                Forgot Password?
              </h2>

              <p className="text-[#8a6a52] mt-2 text-xs sm:text-sm leading-relaxed">
                Enter your registered email address and we'll send a 6-digit OTP
                to reset your password.
              </p>
            </div>

            {/* Interactive 3-Step Visual Flow */}
            <div
              className="fp-up grid grid-cols-3 gap-2 mb-6"
              style={{ "--d": "220ms" }}
            >
              {steps.map((s) => (
                <div
                  key={s.num}
                  className={`rounded-2xl border p-2.5 text-center transition-all duration-300 ${
                    s.done
                      ? "border-emerald-300 bg-emerald-50/80 shadow-2xs"
                      : s.active
                        ? "border-orange-300 bg-orange-50/90 shadow-2xs scale-[1.02]"
                        : "border-orange-100 bg-[#fffaf5]"
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold transition-colors ${
                      s.done
                        ? "bg-emerald-500 text-white"
                        : s.active
                          ? "bg-orange-500 text-white"
                          : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {s.done ? <Check size={10} /> : s.num}
                  </span>
                  <p className="text-xs font-extrabold text-[#2b1608] mt-1">
                    {s.title}
                  </p>
                  <p
                    className={`text-[10px] font-semibold ${
                      s.done ? "text-emerald-600" : "text-[#8a6a52]"
                    }`}
                  >
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="fp-up" style={{ "--d": "300ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  Registered Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={18}
                    className={`absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:scale-110 transition-all duration-300 ${
                      showEmailError
                        ? "text-rose-500"
                        : "text-[#c4a592] group-focus-within:text-orange-500"
                    }`}
                  />

                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setEmailTouched(true)}
                    required
                    autoComplete="email"
                    aria-invalid={showEmailError}
                    className={`${inputClass} ${
                      showEmailError
                        ? "!border-rose-400 focus:!border-rose-500 focus:!ring-rose-100"
                        : ""
                    }`}
                  />

                  {isEmailValid && (
                    <span className="fp-badge-pop absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700">
                      <Check size={12} /> Ready
                    </span>
                  )}
                </div>

                {showEmailError && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">
                    Please enter a valid email address (e.g. name@example.com)
                  </p>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="fp-badge-pop flex items-start gap-2 bg-red-50 border border-red-200 rounded-2xl p-3">
                  <AlertCircle
                    size={18}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-red-700 font-semibold">
                    {error}
                  </p>
                </div>
              )}

              {/* Success Message */}
              {message && (
                <div className="fp-badge-pop flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-emerald-700 font-semibold">
                    {message}
                  </p>
                </div>
              )}

              {/* Send OTP Button */}
              <div className="fp-up pt-1" style={{ "--d": "380ms" }}>
                <button
                  type="submit"
                  disabled={loading || !isEmailValid}
                  className="fp-shine group w-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/45 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all duration-500 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      <Send
                        size={18}
                        className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300"
                      />
                      Send Verification OTP
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Info Pills */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 bg-[#fffaf5] border border-orange-100 rounded-2xl px-3 py-2.5">
                <Clock size={15} className="text-orange-600 shrink-0" />
                <p className="text-xs font-bold text-[#4a2a14]">
                  Valid for 2 min
                </p>
              </div>
              <div className="flex items-center gap-2 bg-[#fffaf5] border border-orange-100 rounded-2xl px-3 py-2.5">
                <ShieldCheck size={15} className="text-orange-600 shrink-0" />
                <p className="text-xs font-bold text-[#4a2a14]">
                  Secure & private
                </p>
              </div>
            </div>

            {/* Bottom */}
            <div className="mt-6 pt-5 border-t border-dashed border-orange-200 text-center">
              <p className="text-xs sm:text-sm text-[#8a6a52]">
                Remembered your password?{" "}
                <Link
                  to="/login"
                  className="text-orange-600 font-extrabold hover:text-orange-700 hover:underline underline-offset-2 transition"
                >
                  Back to Login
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
