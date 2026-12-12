import BookingModel from "../Model/BookingModel.js";
import { READY_AFTER_MS,syncBookingStatuses } from "./bookingStatusSync.js";
// syncBookingStatuses
// Har booking mein estimated ready time jodta hai
const withEta = (booking) => {
  const obj = booking.toObject ? booking.toObject() : booking;

  return {
    ...obj,
    estimatedReadyAt: new Date(
      new Date(obj.createdAt).getTime() + READY_AFTER_MS,
    ),
  };
};

// Get My Bookings
export const getMyBookings = async (req, res) => {
  try {
    // Pehle status time ke hisaab se update karo
    await syncBookingStatuses();

    const bookings = await BookingModel.find({
      userId: req.id,
    })
      .populate("products.productId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      bookings: bookings.map(withEta),
    });
  } catch (error) {
    console.log("Get My Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings",
    });
  }
};

// Get Booking By Token
export const getBookingByToken = async (req, res) => {
  try {
    const { token } = req.params;

    await syncBookingStatuses();

    const booking = await BookingModel.findOne({
      bookingToken: token,
      paymentStatus: "paid",
    }).populate("products.productId");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      booking: withEta(booking),
    });
  } catch (error) {
    console.log("Get Booking By Token Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to find booking",
    });
  }
};
