import React from "react";
import { SlideProfile } from "./SlideProfile";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

const styles = `
  @keyframes authSweep {
    0%   { transform: translateX(-140%) skewX(-22deg); }
    100% { transform: translateX(340%) skewX(-22deg); }
  }
  .auth-shine::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 38%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
    transform: translateX(-140%) skewX(-22deg);
    pointer-events: none;
  }
  .auth-shine:hover::after {
    animation: authSweep 0.8s ease;
  }
`;

export const Auth = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const isLoggedIn = Boolean(isAuthorized && user);

  return (
    <div className="flex items-center shrink-0">
      <style>{styles}</style>

      {isLoggedIn ? (
        <SlideProfile />
      ) : (
        <div className="flex items-center gap-1 sm:gap-2.5 p-0.5 sm:p-0 rounded-full bg-orange-50/95 sm:bg-transparent border border-orange-200/80 sm:border-transparent">
          {/* Login Button */}
          <Link
            to="/login"
            className="group inline-flex items-center justify-center gap-1.5 px-2 py-1 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-sm font-bold text-gray-700 hover:text-orange-600 hover:bg-white sm:bg-white/95 sm:border sm:border-orange-200/80 sm:hover:border-orange-400 sm:hover:shadow-md sm:hover:shadow-orange-100/70 active:scale-95 transition-all duration-300 whitespace-nowrap"
          >
            <LogIn
              size={16}
              className="hidden sm:block text-orange-500 group-hover:translate-x-0.5 transition-transform duration-300"
            />
            <span>Login</span>
          </Link>

          {/* Register Button */}
          <Link
            to="/register"
            className="auth-shine group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-2.5 py-1 sm:px-5 sm:py-2 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white text-[11px] sm:text-sm font-extrabold shadow-xs shadow-orange-300/60 hover:shadow-lg hover:shadow-orange-400/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 whitespace-nowrap"
          >
            <UserPlus
              size={16}
              className="hidden sm:block group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300"
            />
            <span>Register</span>
          </Link>
        </div>
      )}
    </div>
  );
};
