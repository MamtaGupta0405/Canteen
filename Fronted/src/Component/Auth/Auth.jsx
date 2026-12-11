import React from "react";
import { SlideProfile } from "./SlideProfile";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

export const Auth = () => {
  const { user, isAuthorized } = useSelector((state) => state.userReducer);

  const isLoggedIn = Boolean(isAuthorized && user);

  return (
    <div className="flex items-center gap-3 shrink-0">
      {isLoggedIn ? (
        <SlideProfile />
      ) : (
        <>
          {/* Login */}
          <Link
            to="/login"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 font-semibold hover:text-orange-500 transition whitespace-nowrap"
          >
            <LogIn size={18} />
            Login
          </Link>

          {/* Register */}
          <Link
            to="/register"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold transition whitespace-nowrap"
          >
            <UserPlus size={18} />
            Register
          </Link>
        </>
      )}
    </div>
  );
};
