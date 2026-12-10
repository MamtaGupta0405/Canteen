import BookingModel from "../Model/BookingModel.js";

// Get My Bookings
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.find({
      userId: req.id,
    })
      .populate("products.productId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      bookings,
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
      booking,
    });

  } catch (error) {
    console.log("Get Booking By Token Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to find booking",
    });
  }
};