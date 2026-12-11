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
    "w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-12 text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  return (
    <div className="min-h-screen flex bg-white">
      {/* ============ LEFT: Hero (desktop only) ============ */}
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
            Skip the queue.
            <br />
            Eat fresh.
          </h1>

          <p className="mt-4 text-orange-50 leading-relaxed">
            Order from your campus canteen in seconds and pick it up hot, right
            when it's ready.
          </p>

          <div className="mt-8 space-y-3">
            {[
              { icon: Zap, text: "Order in just a few taps" },
              { icon: Clock, text: "No more long lines" },
              { icon: ShieldCheck, text: "Safe & secure" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Icon size={18} />
                </span>
                <span className="font-semibold text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ RIGHT: Form ============ */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8 bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-6 transition"
          >
            <ArrowLeft size={18} />
            Back to Home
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
            <div className="mb-7">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Welcome Back! 👋
              </h2>
              <p className="text-gray-500 mt-1.5 text-sm">
                Login to your account and enjoy your favourite food.
              </p>
            </div>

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
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold text-gray-800">
                    Password
                  </label>
                  <Link
                    to="/forgotPassword"
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 transition"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={
                  loading || !formData.email.trim() || !formData.password
                }
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-200 transition-all duration-200"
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
            </form>

            {/* Register */}
            <div className="mt-7 pt-6 border-t border-gray-100">
              <p className="text-center text-gray-500 text-sm">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="mt-3 w-full flex items-center justify-center gap-2 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-bold py-3 rounded-xl transition-all duration-200"
              >
                <UserPlus size={19} />
                Create New Account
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