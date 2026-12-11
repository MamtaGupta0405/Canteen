
import express from "express";

import { getMonthlyDashboardStats,getDailyDashboardStats } from "../Controller/CanteenDashBoardRoute.js";
// getDailyDashboardStats
import isAuthorized from "../../../Middleware/IsAuthorized.js";
import isCanteenOwner from "../../../Middleware/IsCanteenOwner.js";

const DashboardRouter = express.Router();

DashboardRouter.get(
    "/daily",
    isAuthorized,
    isCanteenOwner,
    getDailyDashboardStats
);

DashboardRouter.get(
    "/monthly",
    isAuthorized,
    isCanteenOwner,
    getMonthlyDashboardStats
);

export default DashboardRouter;
