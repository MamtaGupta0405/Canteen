import express from "express";

import {
    completeBooking,
    getConfirmedBookings,
    getBookingByToken
} from "../Controller/ManageOrderController.js";

import isAuthorized from "../../../Middleware/IsAuthorized.js";
import isCanteenOwner from "../../../Middleware/IsCanteenOwner.js";

const ManageOrderRouter = express.Router();

// GET ALL CONFIRMED BOOKINGS
ManageOrderRouter.get(
    "/confirmed",
    isAuthorized,
    isCanteenOwner,
    getConfirmedBookings
);

// COMPLETE BOOKING
ManageOrderRouter.put(
    "/complete/:id",
    isAuthorized,
    isCanteenOwner,
    completeBooking
);

// GET BOOKING BY TOKEN
ManageOrderRouter.get(
    "/token/:bookingToken",
    getBookingByToken
);

export default ManageOrderRouter;