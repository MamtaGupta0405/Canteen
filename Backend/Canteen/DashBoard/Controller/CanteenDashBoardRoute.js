import BookingModel from "../../../User/Model/BookingModel.js";

// ======================================
// DAILY STATS - LAST 24 HOURS
// ======================================

export const getDailyDashboardStats = async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 24 * 60 * 60 * 1000);

    const dailyStats = await BookingModel.aggregate([
      {
        $match: {
          bookingStatus: "completed",
          paymentStatus: "paid",
          completedAt: {
            $ne: null,
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d %H:00",
              date: "$completedAt",
              timezone: "Asia/Kolkata",
            },
          },
          totalOrders: { $sum: 1 },
          totalSales: { $sum: "$totalAmount" },
        },
      },
      {
        $sort: { _id: 1 },
      },
      {
        $project: {
          _id: 0,
          label: "$_id",
          totalOrders: 1,
          totalSales: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      message: "Daily stats fetched successfully",
      data: dailyStats,
      startDate,
      endDate,
    });
  } catch (error) {
    console.log("Daily Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// MONTHLY STATS - LAST 30 DAYS
// ======================================

export const getMonthlyDashboardStats = async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000);

    const monthlyStats = await BookingModel.aggregate([
      {
        $match: {
          bookingStatus: "completed",
          paymentStatus: "paid",
          completedAt: {
            $ne: null,
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$completedAt",
              timezone: "Asia/Kolkata",
            },
          },
          totalOrders: { $sum: 1 },
          totalSales: { $sum: "$totalAmount" },
        },
      },
      {
        $sort: { _id: 1 },
      },
      {
        $project: {
          _id: 0,
          label: "$_id",
          totalOrders: 1,
          totalSales: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      message: "Monthly stats fetched successfully",
      data: monthlyStats,
      startDate,
      endDate,
    });
  } catch (error) {
    console.log("Monthly Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
