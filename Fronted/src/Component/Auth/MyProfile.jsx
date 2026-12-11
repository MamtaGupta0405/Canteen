import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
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
} from "lucide-react";

import { logoutThunk } from "../../Store/User/UserApi";

export const MyProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  if (!isAuthorized || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-orange-50 px-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-orange-100 text-center max-w-md w-full">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
            <User size={32} className="text-orange-600" />
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            Login Required
          </h2>

          <p className="text-gray-600 mt-2">
            Please login to view your profile.
          </p>

          <Link
            to="/login"
            className="mt-6 flex items-center justify-center w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition"
          >
            Go to Login
          </Link>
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
    { icon: User, label: "Full Name", value: name || "Not available" },
    { icon: Mail, label: "Email Address", value: email || "Not available" },
    {
      icon: Phone,
      label: "Contact Number",
      value: contactNumber || "Not available",
    },
    { icon: CalendarDays, label: "Member Since", value: memberSince },
  ];

  return (
    <div className="min-h-screen bg-orange-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 text-gray-700 hover:text-orange-600 font-semibold mb-5 transition"
        >
          <span className="w-10 h-10 rounded-full bg-white shadow-md border border-orange-100 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
            <ArrowLeft size={20} />
          </span>
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden">
          {/* Header */}
          <div className="relative bg-gradient-to-br from-orange-500 to-amber-500 px-6 sm:px-8 py-8 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full" />
            <div className="absolute -bottom-14 -left-8 w-36 h-36 bg-white/10 rounded-full" />

            <div className="relative flex flex-col sm:flex-row items-center sm:items-center gap-5 text-center sm:text-left">
              <div className="w-24 h-24 shrink-0 rounded-3xl bg-white text-orange-600 flex items-center justify-center text-4xl font-extrabold shadow-lg">
                {firstLetter}
              </div>

              <div className="min-w-0 flex-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white break-words">
                  {name || "User"}
                </h1>
                <p className="text-orange-50 text-sm sm:text-base mt-1 break-all">
                  {email}
                </p>

                <span className="inline-flex items-center gap-1.5 mt-3 bg-white text-orange-600 px-3.5 py-1.5 rounded-full text-xs font-bold capitalize">
                  <BadgeCheck size={15} />
                  {role || "Student"}
                </span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 sm:p-8">
            <h2 className="text-lg font-extrabold text-gray-900 mb-4">
              Personal Information
            </h2>

            <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 bg-white"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                      {label}
                    </p>
                    <p className="text-base text-gray-900 font-bold mt-0.5 break-all">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-3">
              <Link
                to="/changePassword"
                className="group flex items-center gap-4 p-4 rounded-2xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <KeyRound size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">Change Password</p>
                  <p className="text-sm text-gray-500">
                    Keep your account secure
                  </p>
                </div>
                <ChevronRight
                  size={20}
                  className="text-gray-400 group-hover:text-orange-500 transition"
                />
              </Link>

              <button
                onClick={() => dispatch(logoutThunk())}
                className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-500 text-red-600 hover:text-white border border-red-200 font-bold py-3.5 rounded-2xl transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-500 text-xs mt-6">
          © {new Date().getFullYear()} CampusBite. All rights reserved.
        </p>
      </div>
    </div>
  );
};
