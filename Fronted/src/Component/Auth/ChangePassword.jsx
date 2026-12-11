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
} from "lucide-react";
import { useNavigate } from "react-router-dom";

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

  // Password rules
  const rules = useMemo(
    () => [
      { label: "At least 6 characters", ok: newPassword.length >= 6 },
      { label: "One uppercase letter", ok: /[A-Z]/.test(newPassword) },
      { label: "One number", ok: /\d/.test(newPassword) },
      { label: "One special character", ok: /[^A-Za-z0-9]/.test(newPassword) },
    ],
    [newPassword],
  );

  const score = rules.filter((r) => r.ok).length;

  const strength = useMemo(() => {
    if (!newPassword) return { label: "", color: "bg-gray-200", text: "" };
    if (score <= 1)
      return { label: "Weak", color: "bg-red-500", text: "text-red-600" };
    if (score === 2)
      return { label: "Fair", color: "bg-orange-500", text: "text-orange-600" };
    if (score === 3)
      return { label: "Good", color: "bg-yellow-500", text: "text-yellow-600" };
    return { label: "Strong", color: "bg-green-500", text: "text-green-600" };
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
    } catch (error) {
      console.log(error);
    }
  };

  const inputClass =
    "w-full bg-gray-50/80 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-12 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100";

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-100 flex items-center justify-center px-4 py-12">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-48 h-48 bg-orange-200/30 rounded-full blur-2xl" />

      <div className="relative w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-5 transition"
        >
          <span className="w-9 h-9 rounded-full bg-white shadow-md border border-orange-100 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
            <ArrowLeft size={18} />
          </span>
          Go Back
        </button>

        {/* Main Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-orange-200/60 border border-white overflow-hidden">
          {/* Header */}
          <div className="relative bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 px-8 pt-10 pb-14 text-center overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-12 -left-8 w-32 h-32 bg-white/10 rounded-full" />

            <div className="relative w-18 h-18 mx-auto mb-4 w-[72px] h-[72px] bg-white rounded-3xl flex items-center justify-center shadow-xl rotate-3">
              <ShieldCheck size={36} className="text-orange-500 -rotate-3" />
            </div>

            <h1 className="relative text-3xl font-extrabold text-white tracking-tight">
              CampusBite
            </h1>
            <p className="relative text-orange-50 mt-1.5 text-sm font-medium">
              Keep your account safe & secure
            </p>
          </div>

          {/* Form Section */}
          <div className="relative -mt-6 bg-white rounded-t-[2rem] p-7 sm:p-9">
            <div className="mb-7">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Change Password
              </h2>
              <p className="text-gray-500 mt-1.5 text-sm">
                Choose a strong password you don't use anywhere else.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Old Password */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                  >
                    {showOldPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <KeyRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                  >
                    {showNewPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {/* Strength Meter */}
                {newPassword && (
                  <div className="mt-3">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i <= score ? strength.color : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs font-bold mt-1.5 ${strength.text}`}>
                      {strength.label} password
                    </p>
                  </div>
                )}

                {/* Rules Checklist */}
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-3">
                  {rules.map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                        rule.ok ? "text-green-600" : "text-gray-400"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          rule.ok ? "bg-green-100" : "bg-gray-100"
                        }`}
                      >
                        {rule.ok ? <Check size={11} /> : <X size={11} />}
                      </span>
                      {rule.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <KeyRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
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
                          ? "!border-green-400 focus:!ring-green-100"
                          : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600 transition"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {isMismatch && (
                  <p className="text-xs text-red-600 font-semibold mt-2">
                    Passwords do not match.
                  </p>
                )}
                {isMatch && (
                  <p className="text-xs text-green-600 font-semibold mt-2 flex items-center gap-1">
                    <Check size={13} /> Passwords match.
                  </p>
                )}
              </div>

              {/* Same Password Warning */}
              {isSame && (
                <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                  <AlertCircle size={18} className="text-yellow-600 shrink-0" />
                  <p className="text-sm text-yellow-800 font-medium">
                    New password must be different from current password.
                  </p>
                </div>
              )}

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

              {/* Submit Button */}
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
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-200 transition-all duration-200"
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
            </form>

            {/* Footer */}
            <div className="mt-7 pt-5 border-t border-gray-100 flex items-center justify-center gap-2 text-gray-400">
              <ShieldCheck size={15} />
              <p className="text-xs font-medium">
                Your password is encrypted and never shared.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="text-center text-gray-500 text-xs mt-6">
          © {new Date().getFullYear()} CampusBite. All rights reserved.
        </p>
      </div>
    </div>
  );
};
