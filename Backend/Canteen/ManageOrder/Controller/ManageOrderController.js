import BookingModel from "../../../User/Model/BookingModel.js";

// GET ALL CONFIRMED BOOKINGS
export const getConfirmedBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.find({
      bookingStatus: "confirmed",
    })
      .populate("userId", "name email contactNumber")
      .populate("products.productId", "productName image category")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Confirmed bookings fetched successfully",
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// COMPLETE BOOKING
export const completeBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await BookingModel.findOne({
      _id: id,
      bookingStatus: "confirmed",
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or already completed",
      });
    }

    booking.bookingStatus = "completed";
    booking.completedAt = new Date();

    await booking.save();

    const deleteAfter = new Date(
      booking.completedAt.getTime() + 24 * 60 * 60 * 1000,
    );

    return res.status(200).json({
      success: true,
      message: "Booking completed successfully",

      booking: {
        _id: booking._id,
        bookingToken: booking.bookingToken,
        bookingStatus: booking.bookingStatus,
        completedAt: booking.completedAt,
        deleteAfter,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET BOOKING BY TOKEN
export const getBookingByToken = async (req, res) => {
  try {
    const { bookingToken } = req.params;

    const booking = await BookingModel.findOne({
      bookingToken,
    })
      .populate("userId", "name email contactNumber")
      .populate("products.productId", "productName image category");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Invalid or expired booking token",
      });
    }

    // Check token expiry after completion
    if (booking.bookingStatus === "completed") {
      const expiryTime = booking.completedAt.getTime() + 24 * 60 * 60 * 1000;

      if (Date.now() >= expiryTime) {
        return res.status(404).json({
          success: false,
          message: "Booking token has expired",
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Booking fetched successfully",
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
