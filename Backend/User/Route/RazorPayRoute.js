import express from "express";

import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../Controller/RazorPayController.js";

import isAuthorized from "../../Middleware/IsAuthorized.js";

const RazorPayRouter = express.Router();

// Create Razorpay Order
RazorPayRouter.post("/create-order", isAuthorized, createRazorpayOrder);

// Verify Payment and Confirm Booking
RazorPayRouter.post("/verify-payment", isAuthorized, verifyRazorpayPayment);

export default RazorPayRouter;
