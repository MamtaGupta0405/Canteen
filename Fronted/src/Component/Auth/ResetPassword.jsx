import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { resetPasswordThunk } from "../../Store/User/UserApi";

import {
  Lock,
  Eye,
  EyeOff,
  Mail,
  ShieldCheck,
  Utensils,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Clock,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, message } = useSelector((state) => state.userReducer);

  const [email, setEmail] = useState(location.state?.email || "");
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const inputsRef = useRef([]);

  const otp = digits.join("");
  const passOk = newPassword.length >= 6;

  const focusInput = (i) => inputsRef.current[i]?.focus();

  const handleDigitChange = (i, value) => {
    const v = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 5) focusInput(i + 1);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) focusInput(i - 1);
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

    if (!/^\d{6}$/.test(otp)) {
      return;
    }

    if (newPassword.length < 6) {
      return;
    }

    try {
      await dispatch(
        resetPasswordThunk({
          email,
          otp,
          newPassword,
        }),
      ).unwrap();

      setDigits(["", "", "", "", "", ""]);
      setNewPassword("");

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const inputClass =
    "w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-12 text-gray-900 text-sm placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none";

  return (
    <div className="min-h-screen flex bg-white">
      {/* LEFT: Hero (desktop only) */}
      <div className="hidden lg:flex relative w-5/12 overflow-hidden bg-gradient-to-br from-orange-500 to-amber-500 items-center justify-center p-12">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full" />
        <div className="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] bg-white/10 rounded-full" />

        <div className="relative z-10 max-w-sm text-white">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <Utensils size={26} className="text-orange-500" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              CampusBite
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight">
            Almost done.
            <br />
            Set a new password.
          </h1>

          <p className="mt-4 text-orange-50 leading-relaxed">
            Enter the code we emailed you, choose a new password, and you'll be
            back to ordering in no time.
          </p>
        </div>
      </div>

      {/* RIGHT: Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8 bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-6 transition"
          >
            <ArrowLeft size={18} />
            Back to Login
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-6">
            <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-200">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900 leading-none">
                CampusBite
              </p>
              <p className="text-xs text-orange-600 font-semibold mt-1">
                Fresh Food, Happy Campus!
              </p>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-orange-100 border border-orange-100 p-7 sm:p-9">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-4">
                <ShieldCheck size={32} className="text-orange-600" />
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900">
                Reset Password
              </h2>
              <p className="text-gray-500 mt-1.5 text-sm">
                Verify your OTP and create a new password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={19} className={iconClass} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              {/* OTP boxes */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">
                  Verification OTP
                </label>

                <div className="flex justify-center gap-2 sm:gap-3">
                  {digits.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputsRef.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      autoComplete={i === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={d}
                      onChange={(e) => handleDigitChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      onPaste={handlePaste}
                      onFocus={(e) => e.target.select()}
                      className={`w-11 h-14 sm:w-12 sm:h-14 text-center text-2xl font-extrabold text-gray-900 rounded-xl border-2 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 ${
                        d
                          ? "bg-orange-50 border-orange-300"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    />
                  ))}
                </div>

                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 mt-3">
                  <Clock size={13} className="text-orange-500" />
                  Code is valid for 2 minutes
                </p>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <Lock size={19} className={iconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {newPassword && (
                  <p
                    className={`flex items-center gap-1.5 text-xs font-semibold mt-2 ${
                      passOk ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {passOk ? <Check size={13} /> : <X size={13} />}
                    At least 6 characters
                  </p>
                )}
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
                  <AlertCircle
                    size={19}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Success */}
              {message && (
                <div className="flex items-start gap-2 bg-green-50 border border-green-200 rounded-xl p-3">
                  <CheckCircle2
                    size={19}
                    className="text-green-600 shrink-0 mt-0.5"
                  />
                  <p className="text-sm text-green-700 font-medium">
                    {message}
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  loading || otp.length !== 6 || !passOk || !email.trim()
                }
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-all duration-200"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Resetting Password...
                  </>
                ) : (
                  <>
                    Reset Password
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            {/* Back to Login */}
            <div className="mt-6 pt-5 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Remember your password?
                <Link
                  to="/login"
                  className="text-orange-600 font-bold ml-1 hover:text-orange-700 hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            © {new Date().getFullYear()} CampusBite. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
