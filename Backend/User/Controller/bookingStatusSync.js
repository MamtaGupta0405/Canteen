import BookingModel from "../Model/BookingModel.js";

const MIN = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// Fallback / backward-compatible exports (taaki BookingController.js crash na ho)
export const PREPARING_AFTER_MS =
  Number(process.env.PREPARING_AFTER_MIN || 2) * MIN;

export const READY_AFTER_MS = Number(process.env.READY_AFTER_MIN || 10) * MIN;

/**
 * Order ke items ke actual prepTime se total preparation time (in ms) nikalta hai.
 * - Agar booking.estimatedReadyAt pehle se saved hai toh exact wahi use hoga.
 * - Warna products ke prepTime (ya populated productId.prepTime) se calculate hoga.
 */
export const getOrderPrepDurationMs = (booking) => {
  const createdMs = new Date(
    booking.createdAt || booking.bookingDate,
  ).getTime();

  if (booking.estimatedReadyAt) {
    const diff = new Date(booking.estimatedReadyAt).getTime() - createdMs;
    if (diff > 0) return diff;
  }

  const products = booking.products || [];
  if (products.length === 0) {
    return READY_AFTER_MS;
  }

  // Sabse zyada prepTime wala item + extra quantity ke liye chhota buffer
  const maxPrepMin = Math.max(
    ...products.map((p) => Number(p.prepTime ?? p.productId?.prepTime) || 10),
  );

  const totalQty = products.reduce(
    (sum, p) => sum + (Number(p.quantity) || 1),
    0,
  );
  const extraBufferMin = Math.min(Math.max(0, totalQty - 1), 5);

  return (maxPrepMin + extraBufferMin) * MIN;
};

export const syncBookingStatuses = async () => {
  try {
    const now = Date.now();
    const nowDate = new Date(now);
    const deleteCutoff = new Date(now - DAY_MS);

    // Sirf active (confirmed / preparing) orders fetch karo
    const activeOrders = await BookingModel.find({
      bookingStatus: { $in: ["confirmed", "preparing"] },
    })
      .select(
        "_id bookingStatus createdAt bookingDate estimatedReadyAt preparingAt products",
      )
      .populate("products.productId", "prepTime");

    const bulkOps = [];

    for (const order of activeOrders) {
      const createdMs = new Date(
        order.createdAt || order.bookingDate,
      ).getTime();
      const elapsedMs = now - createdMs;

      const totalPrepMs = getOrderPrepDurationMs(order);

      // Preparing kab start hoga: total prep time ka 25% (min 30 sec, max 3 min)
      const preparingDelayMs = Math.min(
        Math.max(totalPrepMs * 0.25, 0.5 * MIN),
        3 * MIN,
      );

      // Case A: Total prep time poora ho gaya -> READY
      if (elapsedMs >= totalPrepMs) {
        bulkOps.push({
          updateOne: {
            filter: { _id: order._id },
            update: {
              $set: {
                bookingStatus: "ready",
                preparingAt: order.preparingAt || nowDate,
                readyAt: nowDate,
                estimatedReadyAt:
                  order.estimatedReadyAt || new Date(createdMs + totalPrepMs),
              },
            },
          },
        });
      }
      // Case B: Preparing delay poora ho gaya aur abhi "confirmed" hai -> PREPARING
      else if (
        order.bookingStatus === "confirmed" &&
        elapsedMs >= preparingDelayMs
      ) {
        bulkOps.push({
          updateOne: {
            filter: { _id: order._id },
            update: {
              $set: {
                bookingStatus: "preparing",
                preparingAt: nowDate,
                estimatedReadyAt:
                  order.estimatedReadyAt || new Date(createdMs + totalPrepMs),
              },
            },
          },
        });
      }
    }

    if (bulkOps.length > 0) {
      await BookingModel.bulkWrite(bulkOps);
    }

    // Completed orders jo 24 hours se zyada purane hain unhe DB se delete karo
    await BookingModel.deleteMany({
      bookingStatus: "completed",
      completedAt: { $ne: null, $lte: deleteCutoff },
    });
  } catch (error) {
    console.log("Sync Booking Statuses Error:", error.message);
  }
};

let timer = null;

export const startBookingStatusScheduler = (intervalMs = 15 * 1000) => {
  if (timer) return;

  syncBookingStatuses();

  // Har 15 second mein check karega taaki short prepTime wale items bhi exact time par update hon
  timer = setInterval(syncBookingStatuses, intervalMs);
  timer.unref?.();
};
