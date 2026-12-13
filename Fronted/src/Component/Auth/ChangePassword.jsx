import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changePasswordThunk } from "../../Store/User/UserApi";
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Check,
  X,
  Loader2,
  Utensils,
  Sparkles,
  Fingerprint,
  LockKeyhole,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const PARTICLES = [
  { e: "🍔", left: "7%", dur: "16s", delay: "0s", size: "1.9rem" },
  { e: "🍕", left: "21%", dur: "20s", delay: "-6s", size: "1.6rem" },
  { e: "🍟", left: "36%", dur: "17s", delay: "-3s", size: "1.8rem" },
  { e: "☕", left: "52%", dur: "22s", delay: "-10s", size: "1.7rem" },
  { e: "🍩", left: "68%", dur: "18s", delay: "-8s", size: "1.9rem" },
  { e: "🥪", left: "83%", dur: "21s", delay: "-2s", size: "1.7rem" },
  { e: "🥤", left: "93%", dur: "19s", delay: "-5s", size: "1.6rem" },
];

export const ChangePassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, message } = useSelector((state) => state.userReducer);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const rules = useMemo(
    () => [
      { label: "6+ characters", ok: newPassword.length >= 6 },
      { label: "Uppercase (A-Z)", ok: /[A-Z]/.test(newPassword) },
      { label: "Number (0-9)", ok: /\d/.test(newPassword) },
      { label: "Symbol (@#$!)", ok: /[^A-Za-z0-9]/.test(newPassword) },
    ],
    [newPassword],
  );

  const score = rules.filter((r) => r.ok).length;

  const strength = useMemo(() => {
    if (!newPassword) return { label: "", color: "bg-orange-100", text: "" };
    if (score <= 1)
      return { label: "Weak", color: "bg-red-500", text: "text-red-600" };
    if (score === 2)
      return {
        label: "Fair",
        color: "bg-orange-500",
        text: "text-orange-600",
      };
    if (score === 3)
      return { label: "Good", color: "bg-amber-500", text: "text-amber-600" };
    return {
      label: "Strong",
      color: "bg-emerald-500",
      text: "text-emerald-600",
    };
  }, [newPassword, score]);

  const isSame = oldPassword && newPassword && oldPassword === newPassword;
  const isMismatch = confirmPassword && newPassword !== confirmPassword;
  const isMatch = confirmPassword && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (oldPassword === newPassword) return;
    if (newPassword !== confirmPassword) return;

    try {
      await dispatch(
        changePasswordThunk({
          oldPassword,
          newPassword,
        }),
      ).unwrap();

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.log(err);
    }
  };

  const inputClass =
    "w-full bg-[#fff6ec] border border-orange-100 rounded-2xl py-3.5 pl-12 pr-12 text-sm font-semibold text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all duration-300 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-orange-500/10";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-300";

  return (
    <div className="cp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .cp-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .cp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

        .cp-up { opacity: 0; animation: cpUp .75s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes cpUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        .cp-pop { opacity: 0; animation: cpPop .8s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes cpPop { from { opacity: 0; transform: scale(.9) translateY(20px); } to { opacity: 1; transform: none; } }

        .cp-slide { opacity: 0; animation: cpSlide .85s cubic-bezier(.16,1,.3,1) forwards; animation-delay: var(--d, 0ms); }
        @keyframes cpSlide { from { opacity: 0; transform: translateX(-32px); } to { opacity: 1; transform: none; } }

        .cp-gradient-text {
          background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: cpGradient 5s linear infinite;
        }
        @keyframes cpGradient { to { background-position: 250% 0; } }

        .cp-blob { animation: cpBlob 14s ease-in-out infinite; }
        @keyframes cpBlob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(36px,-26px) scale(1.1); }
          66% { transform: translate(-26px,22px) scale(.93); }
        }

        .cp-rise {
          position: absolute; bottom: -3rem; opacity: 0;
          animation: cpRise var(--dur, 18s) linear infinite;
          animation-delay: var(--delay, 0s);
          filter: drop-shadow(0 6px 8px rgba(120,53,15,.15));
        }
        @keyframes cpRise {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .5; }
          90%  { opacity: .5; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .cp-float { animation: cpFloat 4.6s ease-in-out infinite; }
        .cp-float-2 { animation: cpFloat 5.8s ease-in-out infinite reverse; }
        @keyframes cpFloat { 0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-12px) rotate(var(--r, 0deg)); } }

        .cp-spin-slow { animation: cpSpin 32s linear infinite; }
        @keyframes cpSpin { to { transform: rotate(360deg); } }

        .cp-pulse-ring { animation: cpPulse 2.8s ease-out infinite; }
        .cp-pulse-ring.two { animation-delay: 1.4s; }
        @keyframes cpPulse {
          0% { transform: scale(.75); opacity: .65; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        .cp-shine { position: relative; overflow: hidden; }
        .cp-shine::after {
          content: ""; position: absolute; top: 0; left: -75%;
          width: 48%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,.55), transparent);
          transform: skewX(-20deg);
          animation: cpShine 3.2s ease-in-out infinite;
        }
        .cp-shine:disabled::after { display: none; }
        @keyframes cpShine { 0% { left: -75%; } 55%, 100% { left: 135%; } }

        .cp-card-glow::before {
          content: ""; position: absolute; inset: -2px; z-index: -1;
          border-radius: 34px;
          background: conic-gradient(from var(--ang, 0deg), #f97316, #fbbf24, #fb7185, #f97316);
          opacity: .5; filter: blur(14px);
          animation: cpAngle 6s linear infinite;
        }
        @property --ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes cpAngle { to { --ang: 360deg; } }

        .cp-dots {
          background-image: radial-gradient(rgba(234,88,12,.18) 1.2px, transparent 1.2px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .cp-up, .cp-pop, .cp-slide { opacity: 1; animation: none; transform: none; }
          .cp-gradient-text, .cp-blob, .cp-float, .cp-float-2, .cp-spin-slow, .cp-pulse-ring, .cp-shine::after, .cp-card-glow::before { animation: none; }
          .cp-rise { display: none; }
        }
      `}</style>

      {/* Ambient Background Decor */}
      <div className="cp-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="cp-blob pointer-events-none absolute -top-24 -left-24 w-[25rem] h-[25rem] rounded-full bg-orange-300/35 blur-3xl" />
      <div
        className="cp-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/35 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />

      {/* Rising Food Particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.e}
            className="cp-rise"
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
        {/* ============ LEFT: Animated Security Showcase (Desktop) ============ */}
        <div className="hidden lg:block">
          <div className="max-w-xl">
            <div
              className="cp-slide flex items-center gap-3"
              style={{ "--d": "0ms" }}
            >
              <div className="cp-float w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="cp-display text-2xl font-extrabold tracking-tight">
                Campus<span className="text-orange-500">Bite</span>
              </span>
            </div>

            <h1
              className="cp-up cp-display mt-8 text-6xl font-extrabold leading-[1.04] tracking-tight"
              style={{ "--d": "110ms" }}
            >
              Keep your account
              <span className="block cp-gradient-text pb-1">
                locked & fresh.
              </span>
            </h1>

            <p
              className="cp-up mt-5 max-w-md text-[#6b4a35] text-lg leading-relaxed"
              style={{ "--d": "220ms" }}
            >
              Update your password regularly to protect your CampusBite orders,
              wallet transactions, and pickup tokens.
            </p>

            {/* Animated Shield Hub */}
            <div
              className="cp-pop relative mt-10 h-72 w-full"
              style={{ "--d": "340ms" }}
            >
              <div className="absolute left-[8.5rem] top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 grid place-items-center">
                <div className="cp-pulse-ring absolute w-40 h-40 rounded-full border-2 border-orange-400" />
                <div className="cp-pulse-ring two absolute w-40 h-40 rounded-full border-2 border-amber-400" />
                <div className="cp-spin-slow absolute inset-2 rounded-full border-2 border-dashed border-orange-300" />

                <div className="cp-float relative grid place-items-center w-32 h-32 rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-white shadow-2xl shadow-orange-500/40">
                  <ShieldCheck size={62} strokeWidth={2.2} />
                </div>
              </div>

              {/* Floating Security Badges */}
              <div
                className="cp-float absolute right-2 top-5 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600">
                  <Fingerprint size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Bcrypt Encrypted
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Zero plain-text storage
                  </p>
                </div>
              </div>

              <div
                className="cp-float-2 absolute right-6 bottom-6 flex items-center gap-3 bg-white rounded-2xl border border-orange-100 shadow-2xl shadow-orange-900/10 px-4 py-3"
                style={{ "--r": "-2.5deg" }}
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-orange-100 text-orange-600">
                  <LockKeyhole size={20} />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-tight">
                    Instant Protection
                  </p>
                  <p className="text-xs text-[#8a6a52]">
                    Safe pickup tokens & orders
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ RIGHT: Form Card ============ */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{ "--d": "0ms" }}
            className="cp-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-bold mb-6 transition cursor-pointer"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white border border-orange-100 shadow-xs group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-1 transition-all">
              <ArrowLeft size={17} />
            </span>
            Go Back
          </button>

          {/* Main Card */}
          <div
            className="cp-pop cp-card-glow relative z-0 bg-white/95 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 p-7 sm:p-9"
            style={{ "--d": "120ms" }}
          >
            <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500" />

            <div className="flex items-start justify-between gap-3 mb-7">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-extrabold text-orange-700 mb-2.5">
                  <Sparkles size={12} /> Security Center
                </div>
                <h2 className="cp-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2b1608]">
                  Change Password
                </h2>
                <p className="text-[#8a6a52] mt-1.5 text-xs sm:text-sm">
                  Create a fresh, strong password for your account.
                </p>
              </div>

              <div className="cp-float grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-400/30">
                <ShieldCheck size={24} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Old Password */}
              <div className="cp-up" style={{ "--d": "220ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  Current Password
                </label>
                <div className="group relative">
                  <Lock size={18} className={iconClass} />
                  <input
                    type={showOldPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    required
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    aria-label="Toggle current password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 transition cursor-pointer"
                  >
                    {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="cp-up" style={{ "--d": "300ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  New Password
                </label>
                <div className="group relative">
                  <KeyRound size={18} className={iconClass} />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    aria-label="Toggle new password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 transition cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Animated Strength Bar */}
                {newPassword && (
                  <div className="mt-3 rounded-2xl bg-[#fffaf5] border border-orange-100 p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-[#8a6a52]">
                        Password Strength
                      </span>
                      <span
                        className={`text-xs font-extrabold ${strength.text}`}
                      >
                        {strength.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i <= score
                              ? `${strength.color} scale-y-110`
                              : "bg-orange-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Rules Pills */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {rules.map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-all duration-300 ${
                        rule.ok
                          ? "border-emerald-200 bg-emerald-50/70 text-emerald-700"
                          : "border-orange-100/80 bg-[#fffaf5] text-[#9a765c]"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          rule.ok
                            ? "bg-emerald-500 text-white scale-110"
                            : "bg-orange-100 text-[#9a765c]"
                        }`}
                      >
                        {rule.ok ? <Check size={10} /> : <X size={10} />}
                      </span>
                      <span className="truncate">{rule.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confirm Password */}
              <div className="cp-up" style={{ "--d": "380ms" }}>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#6b4a35] mb-2">
                  Confirm New Password
                </label>
                <div className="group relative">
                  <KeyRound size={18} className={iconClass} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className={`${inputClass} ${
                      isMismatch
                        ? "!border-red-400 focus:!ring-red-100"
                        : isMatch
                          ? "!border-emerald-400 focus:!ring-emerald-100"
                          : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full text-[#c4a592] hover:text-orange-600 hover:bg-orange-50 transition cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {isMismatch && (
                  <p className="text-xs text-red-600 font-bold mt-2">
                    Passwords do not match.
                  </p>
                )}
                {isMatch && (
                  <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                    <Check size={13} /> Passwords match perfectly.
                  </p>
                )}
              </div>

              {/* Same Password Warning */}
              {isSame && (
                <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-2xl p-3">
                  <AlertCircle size={18} className="text-amber-600 shrink-0" />
                  <p className="text-xs sm:text-sm text-amber-800 font-semibold">
                    New password must be different from your current password.
                  </p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-2xl p-3">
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
                <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-emerald-700 font-semibold">
                    {message}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="cp-up pt-1" style={{ "--d": "450ms" }}>
                <button
                  type="submit"
                  disabled={
                    loading ||
                    !oldPassword ||
                    !newPassword ||
                    !confirmPassword ||
                    newPassword.length < 6 ||
                    oldPassword === newPassword ||
                    newPassword !== confirmPassword
                  }
                  className="cp-shine w-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 bg-[length:200%_100%] hover:bg-right hover:-translate-y-1 hover:shadow-orange-500/45 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all duration-500 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Updating Password...
                    </>
                  ) : (
                    <>
                      <Lock size={19} />
                      Update Password
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-dashed border-orange-200 flex items-center justify-center gap-2 text-[#9a765c]">
              <ShieldCheck size={15} className="text-orange-500" />
              <p className="text-xs font-semibold">
                Your password is encrypted and never shared.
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
