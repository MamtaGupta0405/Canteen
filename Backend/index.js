import dotenv from "dotenv";
dotenv.config(); //loading ke liye use hota hai
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { connectdb } from "./config/db.js";
import UserRouter from "./User/Route/UserRoute.js";
import ProductRouter from "./ProductManagement/Route/ProductRoute.js";
import CartRouter from "./AddToCard/Route/AddToCardRoute.js";
import RazorPayRouter from "./User/Route/RazorPayRoute.js";
import BookingRouter from "./User/Route/BookingRoute.js";
import ManageOrderRouter from "./Canteen/ManageOrder/ManageOrderRoute/ManageOrderRoute.js";
import DashboardRouter from "./Canteen/DashBoard/Route/CanteenDashBoardRoute.js";
import { startBookingStatusScheduler } from "./User/Controller/bookingStatusSync.js";

const app = express();
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://canteen-fronted.vercel.app",
      "https://canteen-fronteds.vercel.app",
    ],
    credentials: true,
  }),
);
app.use(express.json()); //text ko json mai contvert karta hai
app.use(express.urlencoded({ extended: true })); //yaha image
app.get("/", (req, res) => {
  res.send("hello");
});
//  API
app.use("/", UserRouter);
app.use("/", ProductRouter);
app.use("/", CartRouter);
app.use("/", RazorPayRouter);
app.use("/", BookingRouter);
app.use("/", ManageOrderRouter);
app.use("/", DashboardRouter);
const port = process.env.PORT || 3000; //agar env load nhi hu tau

connectdb().then(() => {
  app.listen(5000, () => {
    console.log(`server running: ${port}`);
  });

  startBookingStatusScheduler(); // NEW: DB connect ke baad auto status chalu
});
