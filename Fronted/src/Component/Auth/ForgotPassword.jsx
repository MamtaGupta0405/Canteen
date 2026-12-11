import React, { useState } from "react";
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
} from "lucide-react";

export const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, message } = useSelector((state) => state.userReducer);

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(forgotPasswordThunk({ email })).unwrap();

      navigate("/resetPassword", {
        state: { email },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-100 flex items-center justify-center px-4 py-12">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-48 h-48 bg-orange-200/30 rounded-full blur-2xl" />

      <div className="relative w-full max-w-md">
        {/* Back Button */}
        <Link
          to="/login"
          className="group inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-5 transition"
        >
          <span className="w-9 h-9 rounded-full bg-white shadow-md border border-orange-100 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
            <ArrowLeft size={18} />
          </span>
          Back to Login
        </Link>

        {/* Main Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-orange-200/60 border border-white overflow-hidden">
          {/* Header */}
          <div className="relative bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 px-8 pt-10 pb-14 text-center overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-12 -left-8 w-32 h-32 bg-white/10 rounded-full" />

            <div className="relative w-[72px] h-[72px] mx-auto mb-4 bg-white rounded-3xl flex items-center justify-center shadow-xl rotate-3">
              <Utensils size={34} className="text-orange-500 -rotate-3" />
            </div>

            <h1 className="relative text-3xl font-extrabold text-white tracking-tight">
              CampusBite
            </h1>
            <p className="relative text-orange-50 mt-1.5 text-sm font-medium">
              Fresh Food, Happy Campus!
            </p>
          </div>

          {/* Form Content */}
          <div className="relative -mt-6 bg-white rounded-t-[2rem] p-7 sm:p-9">
            <div className="text-center mb-7">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-2xl bg-orange-200/60 animate-ping opacity-40" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 flex items-center justify-center">
                  <KeyRound size={30} className="text-orange-600" />
                </div>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900">
                Forgot Password?
              </h2>

              <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                Don't worry! Enter your registered email address and we'll send
                you an OTP to reset your password.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-50/80 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
                  <AlertCircle
                    size={19}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Success Message */}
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

              {/* Send OTP Button */}
              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-200 transition-all duration-200"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <Send size={19} />
                    Send OTP
                  </>
                )}
              </button>
            </form>

            {/* Info Row */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 bg-orange-50/70 border border-orange-100 rounded-xl px-3 py-2.5">
                <Clock size={16} className="text-orange-600 shrink-0" />
                <p className="text-xs font-semibold text-gray-700">
                  OTP valid for 2 min
                </p>
              </div>
              <div className="flex items-center gap-2 bg-orange-50/70 border border-orange-100 rounded-xl px-3 py-2.5">
                <ShieldCheck size={16} className="text-orange-600 shrink-0" />
                <p className="text-xs font-semibold text-gray-700">
                  Secure & private
                </p>
              </div>
            </div>

            {/* Bottom */}
            <div className="mt-7 pt-5 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">Remember your password?</p>

              <Link
                to="/login"
                className="inline-block mt-1.5 text-orange-600 font-bold hover:text-orange-700 transition"
              >
                Back to Login
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-6">
          © {new Date().getFullYear()} CampusBite. All rights reserved.
        </p>
      </div>
    </div>
  );
};
