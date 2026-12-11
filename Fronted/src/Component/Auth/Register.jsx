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
            Join CampusBite.
            <br />
            Eat smarter.
          </h1>

          <p className="mt-4 text-orange-50 leading-relaxed">
            Create your account in under a minute and order from your campus
            canteen without the wait.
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

      {/* RIGHT: Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8 bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="w-full max-w-md">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-6 transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>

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
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Create Account 🍽️
              </h2>
              <p className="text-gray-500 mt-1.5 text-sm">
                Join CampusBite and enjoy delicious food.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Full Name
                </label>
                <div className="relative">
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
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Email Address
                </label>
                <div className="relative">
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
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Contact Number
                </label>
                <div className="relative">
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
                    className={`${inputClass} pr-16`}
                  />
                  <span
                    className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold ${
                      phoneOk ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {formData.contactNumber.length}/10
                  </span>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Password
                </label>
                <div className="relative">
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {formData.password && (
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

              {/* Role */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  I am a
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "student", label: "Student" },
                    { value: "staff", label: "Staff" },
                  ].map((r) => {
                    const active = formData.role === r.value;
                    return (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, role: r.value })
                        }
                        className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-bold transition ${
                          active
                            ? "border-orange-500 bg-orange-50 text-orange-600"
                            : "border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-200"
                        }`}
                      >
                        <GraduationCap size={18} />
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-all duration-200 mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            {/* Login */}
            <div className="mt-6 pt-5 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?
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
