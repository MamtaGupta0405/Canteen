import BookingModel from "../../../User/Model/BookingModel.js";
import sendEmail from "../../../config/nodemailer.js";
import { syncBookingStatuses } from "../../../User/Controller/bookingStatusSync.js";

const ACTIVE_STATUSES = ["confirmed", "preparing", "ready"];

// GET ALL ACTIVE BOOKINGS (confirmed + preparing + ready)
export const getConfirmedBookings = async (req, res) => {
  try {
    await syncBookingStatuses();

    const bookings = await BookingModel.find({
      bookingStatus: { $in: ACTIVE_STATUSES },
    })
      .populate("userId", "name email contactNumber")
      .populate("products.productId", "productName image category")
      .sort({ createdAt: 1 }); // purana order pehle (kitchen queue)

    return res.status(200).json({
      success: true,
      message: "Active bookings fetched successfully",
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.log("Get Active Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// COMPLETE BOOKING (manual) + SEND EMAIL
export const completeBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await BookingModel.findOne({
      _id: id,
      bookingStatus: { $in: ACTIVE_STATUSES },
    }).populate("userId", "name email contactNumber");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found, already completed or cancelled",
      });
    }

    // Update booking status
    booking.bookingStatus = "completed";
    booking.completedAt = new Date();

    await booking.save();

    // Calculate deletion time
    const deleteAfter = new Date(
      booking.completedAt.getTime() + 24 * 60 * 60 * 1000,
    );

    // Send email to student/staff
    let emailSent = false;

    if (booking.userId?.email) {
      const userName = booking.userId.name || "Customer";

      const subject = "CampusBite - Your Order is Completed";

      const productDetails = booking.products
        .map(
          (item) =>
            `${item.productName} x ${item.quantity} = Rs. ${item.subtotal}`,
        )
        .join("\n");

      const emailMessage = `
Hello ${userName},

Good news! Your CampusBite order has been completed successfully.

Booking Details:

Booking Token: ${booking.bookingToken}

Products:
${productDetails}

Total Amount: Rs. ${booking.totalAmount}

Order Status: Completed

Thank you for ordering from CampusBite.

Enjoy your meal!

CampusBite Team
      `;

      emailSent = await sendEmail(booking.userId.email, subject, emailMessage);
    }

    return res.status(200).json({
      success: true,
      message: "Booking completed successfully",
      emailSent,
      booking: {
        _id: booking._id,
        bookingToken: booking.bookingToken,
        bookingStatus: booking.bookingStatus,
        completedAt: booking.completedAt,
        deleteAfter,
      },
    });
  } catch (error) {
    console.log("Complete Booking Error:", error);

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

    await syncBookingStatuses();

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
      if (!booking.completedAt) {
        return res.status(404).json({
          success: false,
          message: "Booking completion date not found",
        });
      }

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
    console.log("Get Booking By Token Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
