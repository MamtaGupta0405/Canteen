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

        prepTime: {
          type: Number,
          default: 10, // minutes (Product model ke prepTime se aayega)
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

    // Order ke items ke hisaab se estimated ready timestamp
    estimatedReadyAt: {
      type: Date,
      default: null,
    },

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

// Fast status sync index
BookingSchema.index({ bookingStatus: 1, createdAt: 1 });

// TTL Index: Order complete hone ke 24 hours (86400 sec) baad MongoDB automatically delete kar dega
BookingSchema.index(
  { completedAt: 1 },
  {
    expireAfterSeconds: 86400, // 24 * 60 * 60
    partialFilterExpression: {
      bookingStatus: "completed",
      completedAt: { $type: "date" },
    },
  },
);

// Pre-save hook: estimatedReadyAt & completedAt automatic set karega
BookingSchema.pre("save", function (next) {
  // 1. Agar naya order hai aur estimatedReadyAt set nahi hai, toh products ke prepTime se calculate karo
  if (
    !this.estimatedReadyAt &&
    Array.isArray(this.products) &&
    this.products.length > 0
  ) {
    const maxPrep = Math.max(
      ...this.products.map((p) => Number(p.prepTime) || 10),
    );
    const totalQty = this.products.reduce(
      (sum, p) => sum + (Number(p.quantity) || 1),
      0,
    );
    // Extra items ke liye thoda buffer (max +5 min)
    const extraBuffer = Math.min(Math.max(0, totalQty - 1), 5);
    const totalPrepMinutes = maxPrep + extraBuffer;

    const baseTime = this.createdAt ? this.createdAt.getTime() : Date.now();
    this.estimatedReadyAt = new Date(baseTime + totalPrepMinutes * 60 * 1000);
  }

  // 2. Agar status completed hai toh completedAt guarantee set ho
  if (this.bookingStatus === "completed" && !this.completedAt) {
    this.completedAt = new Date();
  }

  next();
});

// Pre-update hook: updateOne / findOneAndUpdate / updateMany par bhi completedAt set rahe
BookingSchema.pre(
  ["findOneAndUpdate", "updateOne", "updateMany"],
  function (next) {
    const update = this.getUpdate() || {};
    const nextStatus = update.bookingStatus || update.$set?.bookingStatus;

    if (nextStatus === "completed") {
      const hasCompletedAt = update.completedAt || update.$set?.completedAt;
      if (!hasCompletedAt) {
        this.set({ completedAt: new Date() });
      }
    }
    next();
  },
);

const BookingModel = mongoose.model("Booking", BookingSchema);

// Ensure TTL index MongoDB mein sync rahe
BookingModel.syncIndexes().catch((err) =>
  console.error("Booking TTL Index Sync Error:", err.message),
);

export default BookingModel;
