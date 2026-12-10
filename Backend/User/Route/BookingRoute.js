import express from "express";

import {
  getMyBookings,
  getBookingByToken,
} from "../Controller/BookingController.js";

import isAuthorized from "../../Middleware/IsAuthorized.js";

const BookingRouter = express.Router();

// Get logged-in user's bookings
BookingRouter.get("/my-bookings", isAuthorized, getMyBookings);

// Get booking details using token
BookingRouter.get("/token/:token", getBookingByToken);

export default BookingRouter;
