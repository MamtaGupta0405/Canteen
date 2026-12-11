import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  LogOut,
  Utensils,
} from "lucide-react";

import { logoutUser } from "../../Store/User/UserSlice";

export const MyProfile = () => {
  const dispatch = useDispatch();

  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  if (!isAuthorized || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-orange-50 px-4">
        <div className="bg-white p-8 rounded-3xl shadow-lg text-center max-w-md w-full">
          <User size={50} className="mx-auto text-orange-500 mb-4" />

          <h2 className="text-2xl font-bold text-gray-800">Login Required</h2>

          <p className="text-gray-500 mt-2">
            Please login to view your profile.
          </p>
        </div>
      </div>
    );
  }

  const { name, email, contactNumber, role, createdAt } = user;

  const firstLetter = name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* PAGE HEADING */}
        <div className="mb-8">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
            CampusBite Account
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your personal information and account details.
          </p>
        </div>

        {/* PROFILE HEADER */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-400 rounded-3xl p-7 md:p-10 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* PROFILE AVATAR */}
            <div className="w-28 h-28 rounded-full bg-white text-orange-500 flex items-center justify-center text-5xl font-extrabold shadow-lg border-4 border-orange-200">
              {firstLetter}
            </div>

            {/* USER INFO */}
            <div className="text-center md:text-left flex-1">
              <h2 className="text-3xl font-extrabold">{name || "User"}</h2>

              <p className="text-orange-50 mt-2">{email}</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold capitalize">
                  <User size={15} className="inline mr-2" />
                  {role || "Student"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PROFILE DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* PERSONAL INFORMATION */}
          <div className="md:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-md border border-orange-100">
            <div className="flex items-center gap-3 mb-7">
              <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                <User size={22} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  Personal Information
                </h3>

                <p className="text-sm text-gray-400">Your account details</p>
              </div>
            </div>

            <div className="space-y-5">
              {/* NAME */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50">
                <div className="bg-white p-3 rounded-xl text-orange-500">
                  <User size={20} />
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase">
                    Full Name
                  </p>

                  <p className="text-gray-800 font-bold mt-1">
                    {name || "Not available"}
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50">
                <div className="bg-white p-3 rounded-xl text-orange-500">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400 font-semibold uppercase">
                    Email Address
                  </p>

                  <p className="text-gray-800 font-bold mt-1 break-all">
                    {email || "Not available"}
                  </p>
                </div>
              </div>

              {/* CONTACT */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50">
                <div className="bg-white p-3 rounded-xl text-orange-500">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase">
                    Contact Number
                  </p>

                  <p className="text-gray-800 font-bold mt-1">
                    {contactNumber || "Not available"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ACCOUNT INFORMATION */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                <GraduationCap size={22} />
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                Account Information
              </h3>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-400">Account Role</p>

                <p className="font-bold text-gray-800 capitalize mt-1">
                  {role || "Student"}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm text-gray-400">Member Since</p>

                <p className="font-bold text-gray-800 mt-1">
                  {createdAt
                    ? new Date(createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })
                    : "Not available"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-8 bg-gray-900 rounded-3xl p-7 text-white flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="bg-orange-500 p-4 rounded-2xl">
              <Utensils size={28} />
            </div>

            <div>
              <h3 className="text-xl font-bold">Welcome to CampusBite!</h3>

              <p className="text-gray-400 text-sm mt-1">
                Enjoy delicious food from your college canteen.
              </p>
            </div>
          </div>

          <button
            onClick={() => dispatch(logoutUser())}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl font-bold transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
