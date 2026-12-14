import crypto from "crypto";

import RazorpayModel from "../Model/RazorpayModel.js";
import razorpayInstance from "../../config/razorpay.js";

import BookingModel from "../Model/BookingModel.js";
import AddToCardModel from "../../AddToCard/Model/AddToCardModel.js";
import ProductModel from "../../ProductManagement/Model/ProductModel.js";

// Generate random 4 digit booking token
const generateBookingToken = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

// Generate unique booking token
const generateUniqueBookingToken = async () => {
  let bookingToken;
  let existingToken;

  do {
    bookingToken = generateBookingToken();

    existingToken = await BookingModel.findOne({
      bookingToken,
    });
  } while (existingToken);

  return bookingToken;
};

// CREATE RAZORPAY ORDER
export const createRazorpayOrder = async (req, res) => {
  try {
    const userId = req.id;
    const { productId } = req.body;

    let products = [];

    if (productId) {
      // BUY NOW: Directly fetch selected product
      const product = await ProductModel.findById(productId);

      if (!product || product.isAvailable === false) {
        return res.status(404).json({
          success: false,
          message: "Product not available",
        });
      }

      products = [
        {
          productId: product._id,
          productName: product.productName,
          price: product.price,
          quantity: 1,
          prepTime: product.prepTime ?? 10,
          subtotal: product.price,
        },
      ];
    } else {
      // NORMAL CART CHECKOUT
      const cart = await AddToCardModel.find({
        userId,
      }).populate("productId");

      if (!cart || cart.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Your cart is empty",
        });
      }

      products = cart.map((item) => {
        const product = item.productId;

        if (!product || product.isAvailable === false) {
          throw new Error("One or more products are unavailable");
        }

        return {
          productId: product._id,
          productName: product.productName,
          price: product.price,
          quantity: item.quantity,
          prepTime: product.prepTime ?? 10,
          subtotal: product.price * item.quantity,
        };
      });
    }

    const totalAmount = products.reduce(
      (total, item) => total + item.subtotal,
      0,
    );

    const amount = Math.round(totalAmount * 100);

    if (!Number.isSafeInteger(amount) || amount < 100) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment amount",
      });
    }

    const razorpayOrder = await razorpayInstance.orders.create({
      amount,
      currency: "INR",
      receipt: `CB${Date.now()}`,
    });

    const payment = await RazorpayModel.create({
      userId,
      products,
      razorpayOrderId: razorpayOrder.id,
      amount: totalAmount,
      currency: "INR",
      paymentStatus: "created",
    });

    return res.status(201).json({
      success: true,
      message: "Razorpay order created successfully",
      key: process.env.RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      paymentId: payment._id,
    });
  } catch (error) {
    console.log("Create Razorpay Order Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// VERIFY RAZORPAY PAYMENT AND CREATE BOOKING
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const userId = req.id;

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment details are required",
      });
    }

    // Find payment record
    const payment = await RazorpayModel.findOne({
      userId,
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    // Prevent duplicate booking
    if (payment.paymentStatus === "success" && payment.bookingId) {
      const existingBooking = await BookingModel.findById(payment.bookingId);

      return res.status(200).json({
        success: true,
        message: "Booking already confirmed",
        booking: existingBooking,
      });
    }

    // Verify Razorpay signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(generatedSignature);
    const receivedBuffer = Buffer.from(razorpay_signature);

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      payment.paymentStatus = "failed";
      await payment.save();

      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // Verify payment directly with Razorpay
    const razorpayPayment =
      await razorpayInstance.payments.fetch(razorpay_payment_id);

    if (
      razorpayPayment.order_id !== razorpay_order_id ||
      razorpayPayment.status !== "captured" ||
      razorpayPayment.amount !== Math.round(payment.amount * 100) ||
      razorpayPayment.currency !== payment.currency
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment is not successfully captured",
      });
    }

    // Generate unique 4 digit token
    const bookingToken = await generateUniqueBookingToken();

    // Create booking only after successful payment
    const booking = await BookingModel.create({
      userId,
      products: payment.products,
      totalAmount: payment.amount,
      bookingToken,
      paymentStatus: "paid",
      bookingStatus: "confirmed",
      paymentId: payment._id,
    });

    // Update payment record
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.paymentStatus = "success";
    payment.bookingId = booking._id;

    await payment.save();

    // Clear user's cart
    await AddToCardModel.deleteMany({
      userId,
    });

    return res.status(200).json({
      success: true,
      message: "Payment successful and booking confirmed",

      booking: {
        _id: booking._id,
        bookingToken: booking.bookingToken,
        products: booking.products,
        totalAmount: booking.totalAmount,
        paymentStatus: booking.paymentStatus,
        bookingStatus: booking.bookingStatus,
        bookingDate: booking.bookingDate,
      },
    });
  } catch (error) {
    console.log("Verify Payment Error:", error);

    // Duplicate token error
    if (error.code === 11000 && error.keyPattern?.bookingToken) {
      return res.status(409).json({
        success: false,
        message: "Duplicate booking token. Please retry payment verification.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Payment verification failed",
    });
  }
};
