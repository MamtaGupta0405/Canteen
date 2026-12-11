import { createBrowserRouter } from "react-router-dom";

import { Register } from "../Component/Auth/Register";
import { Login } from "../Component/Auth/Login";
import { OtpVerify } from "../Component/Auth/OtpVerify";
import { ForgotPassword } from "../Component/Auth/ForgotPassword";
import { ResetPassword } from "../Component/Auth/ResetPassword";
import { ChangePassword } from "../Component/Auth/ChangePassword";
import { Home } from "../Component/Home";
import { MyProfile } from "../Component/Auth/MyProfile";
import { Like } from "../Component/Like/Like";
import { Search } from "../Component/Search/Search";

const Authrouter = [
  { path: "/", element: <Home /> },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/otpVerify",
    element: <OtpVerify />,
  },
  {
    path: "/forgotPassword",
    element: <ForgotPassword />,
  },
  {
    path: "/resetPassword",
    element: <ResetPassword />,
  },
  {
    path: "/changePassword",
    element: <ChangePassword />,
  },
  {
    path:"/profile",
    element:<MyProfile/>
  },
  {
    path:"/favorites",
    element:<Like/>
  },{
    path:"/search",
    element:<Search/>
  }
];

export default Authrouter;
