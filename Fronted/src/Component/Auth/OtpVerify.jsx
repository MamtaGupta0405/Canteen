import React, { useState, useRef } from "react";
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
} from "lucide-react";

export const OtpVerify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);

  const otp = digits.join("");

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
      toast.error(error || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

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
            Almost there!
            <br />
            Verify and start ordering.
          </h1>

          <p className="mt-4 text-orange-50 leading-relaxed">
            One quick step to confirm your email, and your campus canteen is
            just a few taps away.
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
                Verify Your Email
              </h2>
              <p className="text-gray-500 mt-1.5 text-sm leading-relaxed">
                We've sent a 6-digit code to your email. Enter it below to
                continue.
              </p>
            </div>

            {/* Email Display */}
            <div className="flex items-center gap-3 bg-orange-50 border border-orange-100 p-3.5 rounded-xl mb-6">
              <div className="w-9 h-9 shrink-0 bg-white rounded-lg flex items-center justify-center">
                <Mail size={18} className="text-orange-600" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wide">
                  Code sent to
                </p>
                <p className="text-sm font-bold text-gray-800 break-all">
                  {email || "Email not found"}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3 text-center">
                  Enter 6-Digit OTP
                </label>

                {/* OTP boxes */}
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
                      onChange={(e) => handleChange(i, e.target.value)}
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

                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 mt-4">
                  <Clock size={13} className="text-orange-500" />
                  Code is valid for 2 minutes
                </p>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={!email || otp.length !== 6 || loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-all duration-200"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify OTP
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-7 pt-6 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Already verified your email?
              </p>
              <Link
                to="/login"
                className="inline-block mt-1.5 text-orange-600 font-bold hover:text-orange-700 transition"
              >
                Login Now
              </Link>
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
