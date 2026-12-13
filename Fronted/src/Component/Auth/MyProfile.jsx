import React, { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  User,
  Mail,
  Phone,
  CalendarDays,
  LogOut,
  KeyRound,
  ChevronRight,
  BadgeCheck,
  ArrowLeft,
  Utensils,
  Sparkles,
  Copy,
  Check,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  X,
  Loader2,
} from "lucide-react";

import { logoutThunk, changePasswordThunk } from "../../Store/User/UserApi";

/* ============ KINETIC SHOWCASE ANIMATIONS ============ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .mp-body    { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
  .mp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

  @keyframes mpReveal {
    0%   { opacity: 0; transform: translateY(28px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes mpScaleIn {
    0%   { opacity: 0; transform: scale(.86); }
    70%  { opacity: 1; transform: scale(1.03); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes mpModalIn {
    0%   { opacity: 0; transform: scale(.9) translateY(22px); }
    70%  { opacity: 1; transform: scale(1.015) translateY(-2px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes mpFadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes mpSpinSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes mpFloat {
    0%, 100% { transform: translateY(0px); }
    50%      { transform: translateY(-9px); }
  }
  @keyframes mpBlob {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(45px, -30px) scale(1.14); }
    66%      { transform: translate(-30px, 35px) scale(.92); }
  }
  @keyframes mpGradient {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes mpSweep {
    0%   { transform: translateX(-140%) skewX(-22deg); }
    100% { transform: translateX(350%) skewX(-22deg); }
  }
  @keyframes mpPulse {
    0%   { transform: scale(0.95); opacity: 0.75; }
    100% { transform: scale(2.4); opacity: 0; }
  }

  .mp-reveal    { opacity: 0; animation: mpReveal .7s cubic-bezier(.22, 1, .36, 1) forwards; animation-delay: var(--d, 0ms); }
  .mp-scale-in  { opacity: 0; animation: mpScaleIn .75s cubic-bezier(.22, 1, .36, 1) forwards; animation-delay: var(--d, 0ms); }
  .mp-modal-in  { animation: mpModalIn .36s cubic-bezier(.16, 1, .3, 1) forwards; }
  .mp-fade-in   { animation: mpFadeIn .22s ease forwards; }
  .mp-spin-slow { animation: mpSpinSlow 14s linear infinite; }
  .mp-float     { animation: mpFloat 3.8s ease-in-out infinite; }
  .mp-blob      { animation: mpBlob 15s ease-in-out infinite; }
  .mp-pulse     { animation: mpPulse 2s ease-out infinite; }
  .mp-grad-bg   { background-size: 200% 200%; animation: mpGradient 6s ease infinite; }

  .mp-gradient-text {
    background: linear-gradient(90deg, #ea580c, #ef4444, #f59e0b, #ea580c);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: mpGradient 5s linear infinite;
  }

  .mp-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-140%) skewX(-22deg);
    pointer-events: none;
  }
  .mp-shine:hover::after { animation: mpSweep .85s ease; }

  .mp-dots {
    background-image: radial-gradient(rgba(234, 88, 12, 0.16) 1.2px, transparent 1.2px);
    background-size: 26px 26px;
    mask-image: radial-gradient(ellipse at top, black 30%, transparent 80%);
    -webkit-mask-image: radial-gradient(ellipse at top, black 30%, transparent 80%);
  }

  .mp-banner-dots {
    background-image: radial-gradient(rgba(255, 255, 255, 0.25) 1.2px, transparent 1.2px);
    background-size: 16px 16px;
  }
`;

export const MyProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [copiedField, setCopiedField] = useState(null);

  // Modal & Change Password States
  const [isChangePassOpen, setIsChangePassOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { user, isAuthorized, loading } = useSelector(
    (state) => state.userReducer,
  );

  // Escape key & body scroll lock when modal is open
  useEffect(() => {
    if (!isChangePassOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !loading) {
        setIsChangePassOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isChangePassOpen, loading]);

  const openModal = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setIsChangePassOpen(true);
  };

  const closeModal = () => {
    if (loading) return;
    setIsChangePassOpen(false);
  };

  const rules = useMemo(
    () => [
      { label: "6+ chars", ok: newPassword.length >= 6 },
      { label: "A-Z", ok: /[A-Z]/.test(newPassword) },
      { label: "0-9", ok: /\d/.test(newPassword) },
      { label: "@#$", ok: /[^A-Za-z0-9]/.test(newPassword) },
    ],
    [newPassword],
  );

  const score = rules.filter((r) => r.ok).length;

  const strength = useMemo(() => {
    if (!newPassword) return { label: "", color: "bg-orange-100", text: "" };
    if (score <= 1)
      return { label: "Weak", color: "bg-red-500", text: "text-red-600" };
    if (score === 2)
      return { label: "Fair", color: "bg-orange-500", text: "text-orange-600" };
    if (score === 3)
      return { label: "Good", color: "bg-amber-500", text: "text-amber-600" };
    return {
      label: "Strong",
      color: "bg-emerald-500",
      text: "text-emerald-600",
    };
  }, [newPassword, score]);

  const isSame = Boolean(
    oldPassword && newPassword && oldPassword === newPassword,
  );
  const isMismatch = Boolean(
    confirmPassword && newPassword !== confirmPassword,
  );
  const isMatch = Boolean(confirmPassword && newPassword === confirmPassword);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

    if (oldPassword === newPassword) {
      toast.error("New password must be different from current password");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const res = await dispatch(
        changePasswordThunk({
          oldPassword,
          newPassword,
        }),
      ).unwrap();

      toast.success(res?.message || "Password updated successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setIsChangePassOpen(false);
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Failed to update password",
      );
    }
  };

  const handleCopy = (label, text) => {
    if (!text || text === "Not available") return;
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`${label} copied!`);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const background = (
    <>
      <div className="mp-dots pointer-events-none absolute inset-0" />
      <div className="mp-blob pointer-events-none absolute -top-28 -left-24 w-[30rem] h-[30rem] rounded-full bg-orange-300/30 blur-3xl" />
      <div
        className="mp-blob pointer-events-none absolute top-1/3 -right-28 w-[28rem] h-[28rem] rounded-full bg-amber-300/30 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="mp-blob pointer-events-none absolute -bottom-32 left-1/3 w-[26rem] h-[26rem] rounded-full bg-rose-300/25 blur-3xl"
        style={{ animationDelay: "-10s" }}
      />
    </>
  );

  /* ================= LOGIN REQUIRED STATE ================= */
  if (!isAuthorized || !user) {
    return (
      <div className="mp-body relative min-h-[85vh] overflow-hidden bg-[#fffaf5] text-gray-900 flex flex-col items-center justify-center px-4 py-12 text-center">
        <style>{styles}</style>
        {background}

        <div className="relative z-10 max-w-md w-full">
          <div
            style={{ "--d": "0ms" }}
            className="mp-scale-in relative w-24 h-24 mx-auto mb-6"
          >
            <div className="mp-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-orange-400" />
            <div className="mp-float absolute inset-2 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center shadow-2xl shadow-orange-400/40">
              <Lock size={34} />
            </div>
          </div>

          <h2
            style={{ "--d": "100ms" }}
            className="mp-reveal mp-display text-4xl font-extrabold text-gray-900"
          >
            Login Required
          </h2>

          <p
            style={{ "--d": "180ms" }}
            className="mp-reveal text-gray-500 mt-2.5 text-base"
          >
            Please sign in to view your CampusBite profile and manage your
            account.
          </p>

          <div style={{ "--d": "260ms" }} className="mp-reveal mt-8">
            <Link
              to="/login"
              className="mp-shine relative overflow-hidden inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white font-extrabold text-sm shadow-xl shadow-orange-400/35 hover:-translate-y-1 active:scale-95 transition-all duration-300"
            >
              Go to Login
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { name, email, contactNumber, role, createdAt } = user;
  const firstLetter = name?.charAt(0)?.toUpperCase() || "U";

  const memberSince = createdAt
    ? new Date(createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const details = [
    {
      icon: User,
      label: "Full Name",
      value: name || "Not available",
      color: "from-orange-500 to-red-500",
      copyable: false,
    },
    {
      icon: Mail,
      label: "Email Address",
      value: email || "Not available",
      color: "from-sky-500 to-indigo-600",
      copyable: true,
    },
    {
      icon: Phone,
      label: "Contact Number",
      value: contactNumber || "Not available",
      color: "from-emerald-500 to-teal-600",
      copyable: true,
    },
    {
      icon: CalendarDays,
      label: "Member Since",
      value: memberSince,
      color: "from-amber-500 to-orange-600",
      copyable: false,
    },
  ];

  const modalInputClass =
    "w-full bg-[#fff8f1] border border-orange-200/80 rounded-2xl py-3 pl-11 pr-11 text-sm font-semibold text-[#2b1608] placeholder:text-[#b8998a] outline-none transition-all duration-200 hover:border-orange-300 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15";

  const modalIconClass =
    "absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c4a592] group-focus-within:text-orange-500 group-focus-within:scale-110 transition-all duration-200 pointer-events-none";

  return (
    <div className="mp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-gray-900">
      <style>{styles}</style>
      {background}

      {/* ================= FULL-BLEED OPEN HERO HEADER ================= */}
      <header className="relative z-10 border-b border-orange-200/60 bg-gradient-to-b from-orange-100/70 via-amber-50/40 to-transparent pt-7 pb-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Top Navigation Strip */}
          <div
            style={{ "--d": "0ms" }}
            className="mp-reveal flex items-center justify-between mb-10"
          >
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group inline-flex items-center gap-2.5 text-gray-700 hover:text-orange-600 font-extrabold text-sm transition-colors cursor-pointer"
            >
              <span className="grid place-items-center w-10 h-10 rounded-full bg-white/90 border border-orange-200/80 shadow-sm group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white group-hover:border-transparent group-hover:-translate-x-1 transition-all duration-300">
                <ArrowLeft size={17} />
              </span>
              Back
            </button>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur border border-orange-200/70 text-xs font-extrabold text-gray-700">
              <span className="relative flex w-2 h-2">
                <span className="mp-pulse absolute inline-flex w-full h-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              Active Account
            </div>
          </div>

          {/* Open Floating Hero Identity */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-7 text-center sm:text-left">
            {/* Orbiting Avatar */}
            <div
              style={{ "--d": "80ms" }}
              className="mp-scale-in relative shrink-0"
            >
              <div className="mp-spin-slow absolute -inset-2.5 rounded-full border-2 border-dashed border-orange-400/80" />
              <div className="mp-float relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-amber-500 mp-grad-bg text-white flex items-center justify-center shadow-2xl shadow-orange-400/40 ring-4 ring-white">
                <span className="mp-display text-5xl sm:text-6xl font-extrabold">
                  {firstLetter}
                </span>
              </div>
            </div>

            {/* Name & Role */}
            <div className="flex-1 min-w-0">
              <div
                style={{ "--d": "140ms" }}
                className="mp-reveal inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-1"
              >
                <Sparkles size={13} />
                CampusBite Profile
              </div>

              <h1
                style={{ "--d": "200ms" }}
                className="mp-reveal mp-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words"
              >
                <span className="mp-gradient-text">{name || "User"}</span>
              </h1>

              <div
                style={{ "--d": "260ms" }}
                className="mp-reveal mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3"
              >
                <span className="text-sm sm:text-base font-medium text-gray-600 break-all">
                  {email}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-extrabold capitalize shadow-md shadow-orange-300/50">
                  <BadgeCheck size={14} />
                  {role || "Student"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================= OPEN FLOWING DETAILS & ACTIONS ================= */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-12">
        {/* SECTION 1: OPEN INTERACTIVE ROWS */}
        <section>
          <div
            style={{ "--d": "300ms" }}
            className="mp-reveal flex items-center justify-between mb-4"
          >
            <h2 className="mp-display text-xl sm:text-2xl font-extrabold text-gray-900">
              Personal Details
            </h2>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Account Info
            </span>
          </div>

          <div className="divide-y divide-orange-200/60 border-y border-orange-200/60">
            {details.map(({ icon: Icon, label, value, color, copyable }, i) => {
              const isCopied = copiedField === label;
              return (
                <div
                  key={label}
                  style={{ "--d": `${360 + i * 75}ms` }}
                  className="mp-reveal group relative flex items-center justify-between gap-4 py-5 px-3 sm:px-4 hover:bg-white/75 hover:translate-x-2 rounded-2xl transition-all duration-300"
                >
                  <div
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 shrink-0 rounded-full bg-gradient-to-br ${color} text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}
                    >
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">
                        {label}
                      </p>
                      <p className="text-base sm:text-lg font-extrabold text-gray-900 mt-0.5 break-all">
                        {value}
                      </p>
                    </div>
                  </div>

                  {copyable && value !== "Not available" && (
                    <button
                      type="button"
                      onClick={() => handleCopy(label, value)}
                      title={`Copy ${label}`}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-orange-200/80 text-xs font-bold text-gray-600 hover:text-orange-600 hover:border-orange-400 shadow-2xs transition-all cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} className="text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: OPEN ACTION PILLS */}
        <section style={{ "--d": "650ms" }} className="mp-reveal">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={20} className="text-orange-500" />
            <h2 className="mp-display text-xl sm:text-2xl font-extrabold text-gray-900">
              Account & Security
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={openModal}
              className="mp-shine group relative overflow-hidden flex-1 flex items-center justify-between gap-4 px-6 py-4 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white shadow-xl shadow-orange-400/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-400/40 active:scale-[0.98] transition-all duration-300 cursor-pointer text-left"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <KeyRound size={19} />
                </span>
                <div>
                  <p className="font-extrabold text-sm sm:text-base">
                    Change Password
                  </p>
                  <p className="text-xs text-orange-100">
                    Update your login security
                  </p>
                </div>
              </div>

              <ChevronRight
                size={20}
                className="group-hover:translate-x-1.5 transition-transform"
              />
            </button>

            <button
              type="button"
              onClick={() => dispatch(logoutThunk())}
              className="group flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white border-2 border-red-200 text-red-600 hover:bg-red-500 hover:text-white hover:border-red-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-400/25 active:scale-[0.98] font-extrabold text-sm transition-all duration-300 cursor-pointer"
            >
              <LogOut
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Logout
            </button>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="flex items-center justify-center gap-2 text-center text-gray-400 font-semibold text-xs pt-6">
          <Utensils size={14} className="text-orange-500" />
          <span>
            © {new Date().getFullYear()} CampusBite. All rights reserved.
          </span>
        </footer>
      </main>

      {/* ================= SIGNATURE CAMPUSBITE PASSWORD POPUP ================= */}
      {isChangePassOpen && (
        <div
          onClick={closeModal}
          className="mp-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#1f0f05]/55 backdrop-blur-md p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-password-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mp-modal-in relative w-full max-w-[440px] rounded-[30px] bg-white border border-orange-100 shadow-[0_25px_70px_-15px_rgba(234,88,12,0.32)] overflow-hidden text-[#2b1608] my-auto"
          >
            {/* Vibrant Gradient Hero Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 mp-grad-bg px-6 pt-6 pb-11 text-white">
              <div className="mp-banner-dots pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/15 blur-xl" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase">
                  <Sparkles size={12} /> Security Vault
                </span>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  aria-label="Close popup"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white hover:bg-white hover:text-orange-600 hover:rotate-90 transition-all duration-300 cursor-pointer disabled:opacity-50"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Floating Shield Badge overlapping Banner */}
            <div className="relative z-10 -mt-7 px-6 flex items-end justify-between">
              <div className="mp-float grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xl shadow-orange-500/35 ring-4 ring-white">
                <ShieldCheck size={28} strokeWidth={2.2} />
              </div>

              <span className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3 py-1 text-[11px] font-bold text-[#7c4a27]">
                <Lock size={11} className="text-orange-500" /> Encrypted Update
              </span>
            </div>

            {/* Title */}
            <div className="px-6 pt-3 pb-1">
              <h3
                id="change-password-modal-title"
                className="mp-display text-2xl font-extrabold tracking-tight text-[#2b1608]"
              >
                Update Your Password
              </h3>
              <p className="text-xs text-[#8a6a52] mt-0.5">
                Keep your CampusBite orders & pickup tokens protected.
              </p>
            </div>

            {/* Form Body */}
            <form
              onSubmit={handlePasswordSubmit}
              className="p-6 pt-4 space-y-4"
            >
              {/* Current Password */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6b4a35] mb-1.5">
                  Current Password
                </label>
                <div className="group relative">
                  <Lock size={16} className={modalIconClass} />
                  <input
                    type={showOldPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    required
                    className={modalInputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    aria-label="Toggle current password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-xl text-[#b8998a] hover:text-orange-600 hover:bg-orange-100/60 transition cursor-pointer"
                  >
                    {showOldPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#6b4a35]">
                    New Password
                  </label>
                  {newPassword && (
                    <span
                      className={`text-[11px] font-extrabold ${strength.text}`}
                    >
                      {strength.label}
                    </span>
                  )}
                </div>

                <div className="group relative">
                  <KeyRound size={16} className={modalIconClass} />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className={`${modalInputClass} ${
                      isSame ? "!border-amber-400 focus:!ring-amber-500/15" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    aria-label="Toggle new password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-xl text-[#b8998a] hover:text-orange-600 hover:bg-orange-100/60 transition cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Strength Bar + Sleek Inline Chips */}
                {newPassword && (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i <= score ? strength.color : "bg-orange-100"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {rules.map((r) => (
                        <span
                          key={r.label}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition-all duration-200 ${
                            r.ok
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-orange-50 text-[#9a765c]"
                          }`}
                        >
                          {r.ok && <Check size={10} strokeWidth={3} />}
                          {r.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {isSame && (
                  <p className="text-[11px] text-amber-600 font-bold mt-1.5">
                    Must be different from your current password
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6b4a35] mb-1.5">
                  Confirm New Password
                </label>
                <div className="group relative">
                  <ShieldCheck size={16} className={modalIconClass} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className={`${modalInputClass} ${
                      isMismatch
                        ? "!border-red-400 focus:!ring-red-500/15"
                        : isMatch
                          ? "!border-emerald-400 focus:!ring-emerald-500/15"
                          : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-xl text-[#b8998a] hover:text-orange-600 hover:bg-orange-100/60 transition cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>

                {isMismatch && (
                  <p className="text-[11px] text-red-600 font-bold mt-1.5">
                    Passwords do not match
                  </p>
                )}
                {isMatch && (
                  <p className="text-[11px] text-emerald-600 font-bold mt-1.5 flex items-center gap-1">
                    <Check size={12} strokeWidth={3} /> Passwords match
                    perfectly
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="flex-1 py-3.5 rounded-2xl border border-orange-200 bg-[#fffaf5] text-[#6b4a35] hover:bg-orange-100/70 font-extrabold text-sm transition cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    loading ||
                    !oldPassword ||
                    !newPassword ||
                    !confirmPassword ||
                    newPassword.length < 6 ||
                    isSame ||
                    isMismatch
                  }
                  className="mp-shine relative overflow-hidden flex-[1.5] py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white font-extrabold text-sm shadow-xl shadow-orange-500/30 hover:shadow-orange-500/45 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <KeyRound size={16} />
                      Update Password
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
