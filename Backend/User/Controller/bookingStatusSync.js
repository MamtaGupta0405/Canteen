import BookingModel from "../Model/BookingModel.js";

const MIN = 60 * 1000;

export const PREPARING_AFTER_MS =
  Number(process.env.PREPARING_AFTER_MIN || 2) * MIN;

export const READY_AFTER_MS = Number(process.env.READY_AFTER_MIN || 10) * MIN;

export const syncBookingStatuses = async () => {
  try {
    const now = Date.now();
    const readyCutoff = new Date(now - READY_AFTER_MS);
    const preparingCutoff = new Date(now - PREPARING_AFTER_MS);

    // 1. Confirmed -> Preparing (jinhe 2 min ho gaye hain)
    await BookingModel.updateMany(
      {
        bookingStatus: "confirmed",
        createdAt: { $lte: preparingCutoff },
      },
      {
        $set: {
          bookingStatus: "preparing",
          preparingAt: new Date(now),
        },
      },
    );

    // 2. Confirmed / Preparing -> Ready (jinhe 10 min ho gaye hain)
    await BookingModel.updateMany(
      {
        bookingStatus: { $in: ["confirmed", "preparing"] },
        createdAt: { $lte: readyCutoff },
      },
      {
        $set: {
          bookingStatus: "ready",
          readyAt: new Date(now),
        },
      },
    );
  } catch (error) {
    console.log("Sync Booking Statuses Error:", error.message);
  }
};

let timer = null;

export const startBookingStatusScheduler = (intervalMs = 30 * 1000) => {
  if (timer) return;

  syncBookingStatuses();

  timer = setInterval(syncBookingStatuses, intervalMs);
  timer.unref?.();
};
