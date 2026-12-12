import React from "react";
import { SlideProfile } from "./SlideProfile";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

export const Auth = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const isLoggedIn = Boolean(isAuthorized && user);

  return (
    <div className="flex items-center gap-1 sm:gap-3 shrink-0">
      {isLoggedIn ? (
        <SlideProfile />
      ) : (
        <>
          {/* Login */}
          <Link
            to="/login"
            className="flex items-center gap-2 px-2 py-2 sm:px-4 text-[13px] sm:text-base text-gray-700 font-semibold hover:text-orange-500 transition whitespace-nowrap"
          >
            <LogIn size={18} className="hidden sm:block" />
            Login
          </Link>

          {/* Register */}
          <Link
            to="/register"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 sm:px-5 rounded-full text-[13px] sm:text-base font-semibold transition whitespace-nowrap"
          >
            <UserPlus size={18} className="hidden sm:block" />
            Register
          </Link>
        </>
      )}
    </div>
  );
};
