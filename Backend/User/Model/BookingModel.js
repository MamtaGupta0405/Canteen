import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        productName: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        subtotal: {
          type: Number,
          required: true,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    bookingToken: {
      type: String,
      required: true,
      unique: true,
      minlength: 4,
      maxlength: 4,
      match: /^[0-9]{4}$/,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "refunded"],
      default: "paid",
    },

    bookingStatus: {
      type: String,
      enum: ["confirmed", "preparing", "ready", "completed", "cancelled"],
      default: "confirmed",
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Razorpay",
      required: true,
      unique: true,
    },

    bookingDate: {
      type: Date,
      default: Date.now,
    },

    // NEW: auto status ke time
    preparingAt: {
      type: Date,
      default: null,
    },

    readyAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

// NEW: sync query fast rakhne ke liye
BookingSchema.index({ bookingStatus: 1, createdAt: 1 });

// Delete completed booking after 24 hours
BookingSchema.index(
  { completedAt: 1 },
  {
    expireAfterSeconds: 86400,
    partialFilterExpression: {
      bookingStatus: "completed",
    },
  },
);

const BookingModel = mongoose.model("Booking", BookingSchema);

export default BookingModel;
