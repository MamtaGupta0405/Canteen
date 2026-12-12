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
  Utensils,
} from "lucide-react";

import { logoutThunk } from "../../Store/User/UserApi";

export const MyProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const styles = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

      .mp-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
      .mp-display { font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif; }

      .mp-up { opacity: 0; animation: mpUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
      @keyframes mpUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

      .mp-pop { opacity: 0; animation: mpPop .7s cubic-bezier(.3,1.3,.5,1) forwards; animation-delay: var(--d, 0ms); }
      @keyframes mpPop { from { opacity: 0; transform: scale(.92) translateY(20px); } to { opacity: 1; transform: none; } }

      .mp-blob { animation: mpBlob 14s ease-in-out infinite; }
      @keyframes mpBlob {
        0%, 100% { transform: translate(0,0) scale(1); }
        33% { transform: translate(30px,-24px) scale(1.1); }
        66% { transform: translate(-24px,22px) scale(.94); }
      }

      .mp-float { animation: mpFloat 5s ease-in-out infinite; }
      @keyframes mpFloat { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-8px) rotate(-3deg); } }

      .mp-gradient-text {
        background: linear-gradient(90deg, #ea580c, #f59e0b, #e11d48, #ea580c);
        background-size: 250% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: mpGradient 6s linear infinite;
      }
      @keyframes mpGradient { to { background-position: 250% 0; } }

      .mp-ring { animation: mpRing 2.8s ease-out infinite; }
      @keyframes mpRing { 0% { transform: scale(.95); opacity: .6; } 100% { transform: scale(1.4); opacity: 0; } }

      .mp-dots {
        background-image: radial-gradient(rgba(234,88,12,.2) 1.2px, transparent 1.2px);
        background-size: 22px 22px;
      }

      @media (prefers-reduced-motion: reduce) {
        .mp-up, .mp-pop { opacity: 1; animation: none; transform: none; }
        .mp-blob, .mp-float, .mp-gradient-text, .mp-ring { animation: none; }
      }
    `}</style>
  );

  const background = (
    <>
      <div className="mp-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mp-blob pointer-events-none absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-orange-300/40 blur-3xl" />
      <div
        className="mp-blob pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-amber-300/40 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="mp-blob pointer-events-none absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-rose-300/30 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />
    </>
  );

  // ---------- Login required ----------
  if (!isAuthorized || !user) {
    return (
      <div className="mp-body relative min-h-[80vh] overflow-hidden bg-[#fffaf5] text-[#2b1608] flex items-center justify-center px-4 py-10">
        {styles}
        {background}

        <div className="mp-pop relative z-10 bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-[32px] shadow-2xl shadow-orange-900/10 border border-orange-100 text-center max-w-md w-full">
          <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

          <div className="relative w-20 h-20 mx-auto mb-5">
            <div className="mp-ring absolute inset-0 rounded-full border-2 border-orange-300" />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
              <User size={36} className="text-orange-600" />
            </div>
          </div>

          <h2 className="mp-display text-3xl font-extrabold">Login Required</h2>

          <p className="text-[#8a6a52] mt-2 text-sm">
            Please login to view your profile.
          </p>

          <Link
            to="/login"
            className="mt-7 flex items-center justify-center w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:-translate-y-0.5 active:scale-[0.98] text-white font-bold py-3.5 rounded-2xl shadow-xl shadow-orange-500/30 transition-all"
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
    <div className="mp-body relative min-h-screen overflow-hidden bg-[#fffaf5] text-[#2b1608] py-8 px-4">
      {styles}
      {background}

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ "--d": "0ms" }}
          className="mp-up group inline-flex items-center gap-2 text-[#6b4a35] hover:text-orange-600 font-semibold mb-6 transition"
        >
          <span className="grid place-items-center w-10 h-10 rounded-full bg-white border border-orange-100 shadow-sm group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:-translate-x-0.5 transition-all">
            <ArrowLeft size={18} />
          </span>
          Back
        </button>

        {/* Profile header card */}
        <div
          style={{ "--d": "100ms" }}
          className="mp-pop relative bg-white/90 backdrop-blur-xl rounded-[32px] border border-orange-100 shadow-2xl shadow-orange-900/10 overflow-hidden"
        >
          <div className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

          <div className="relative px-6 sm:px-10 pt-10 pb-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left overflow-hidden">
            <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-orange-200/50 blur-3xl" />

            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="mp-ring absolute inset-0 rounded-[28px] border-2 border-orange-300" />
              <div className="mp-float relative w-28 h-28 rounded-[28px] bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-xl shadow-orange-500/30 ring-4 ring-orange-100">
                <span className="mp-display text-5xl font-extrabold">
                  {firstLetter}
                </span>
              </div>
            </div>

            <div className="relative min-w-0 flex-1">
              <p className="text-xs font-bold tracking-wider uppercase text-orange-600">
                My Profile
              </p>
              <h1 className="mp-display mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight break-words">
                <span className="mp-gradient-text">{name || "User"}</span>
              </h1>
              <p className="text-[#8a6a52] text-sm sm:text-base mt-1 break-all">
                {email}
              </p>

              <span className="inline-flex items-center gap-1.5 mt-4 bg-orange-100 text-orange-700 px-3.5 py-1.5 rounded-full text-xs font-bold capitalize">
                <BadgeCheck size={15} />
                {role || "Student"}
              </span>
            </div>
          </div>
        </div>

        {/* Details card */}
        <div
          style={{ "--d": "250ms" }}
          className="mp-up mt-5 bg-white rounded-[28px] border border-orange-100 shadow-xl shadow-orange-900/5 p-5 sm:p-8"
        >
          <h2 className="mp-display text-xl font-extrabold mb-4">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {details.map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                style={{ "--d": `${350 + i * 80}ms` }}
                className="mp-up group flex items-center gap-4 p-4 rounded-2xl bg-[#fff6ec] border border-orange-100 hover:bg-white hover:border-orange-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-900/10 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-white text-orange-600 border border-orange-100 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:rotate-6 transition-all duration-300">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#8a6a52] font-bold uppercase tracking-wide">
                    {label}
                  </p>
                  <p className="text-[15px] font-bold mt-0.5 break-all">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions card */}
        <div
          style={{ "--d": "700ms" }}
          className="mp-up mt-5 bg-white rounded-[28px] border border-orange-100 shadow-xl shadow-orange-900/5 p-5 sm:p-8 space-y-3"
        >
          <h2 className="mp-display text-xl font-extrabold mb-1">
            Account & Security
          </h2>

          <Link
            to="/changePassword"
            className="group flex items-center gap-4 p-4 rounded-2xl bg-[#fff6ec] border border-orange-100 hover:bg-white hover:border-orange-300 hover:shadow-lg hover:shadow-orange-900/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-white text-orange-600 border border-orange-100 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:rotate-6 transition-all duration-300">
              <KeyRound size={20} />
            </div>
            <div className="flex-1">
              <p className="font-bold">Change Password</p>
              <p className="text-sm text-[#8a6a52]">Keep your account secure</p>
            </div>
            <ChevronRight
              size={20}
              className="text-orange-300 group-hover:text-orange-500 group-hover:translate-x-1 transition"
            />
          </Link>

          <button
            onClick={() => dispatch(logoutThunk())}
            className="group w-full flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:shadow-red-500/25 active:scale-[0.98] font-bold py-3.5 rounded-2xl transition-all duration-200"
          >
            <LogOut
              size={18}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            Logout
          </button>
        </div>

        <p className="flex items-center justify-center gap-2 text-center text-[#8a6a52] text-xs mt-8">
          <Utensils size={13} className="text-orange-500" />©{" "}
          {new Date().getFullYear()} CampusBite. All rights reserved.
        </p>
      </div>
    </div>
  );
};
