const express = require("express");
const cors = require("cors");

const slotsRoutes = require("./routes/slots.routes");
const couponRoutes = require("./routes/coupon.routes");
const bookingRoutes = require("./routes/booking.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/slots", slotsRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/booking", bookingRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Luxe Screens API is running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});