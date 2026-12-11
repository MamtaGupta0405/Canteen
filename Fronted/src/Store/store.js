import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./User/UserSlice";
import ProductReducer from "./Product/ProductSlice";
import CardReducer from "./AddToCard/CardSlice";
import RazorpayReducer from "./RazorPay/RazorPaySlice";
import BookingReducer from "./Booking/BookingSlice";
import ManageOrderReducer from "./CanteenOwner/ManageOrder/ManageOrderSlice";
import CanteenDashBoardReducer from "./CanteenOwner/CanteenDashboard/CanteenDashboardSlice";

export const store = configureStore({
  reducer: { userReducer,ProductReducer,CardReducer,RazorpayReducer,BookingReducer,ManageOrderReducer,CanteenDashBoardReducer},
});
