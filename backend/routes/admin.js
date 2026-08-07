const express = require("express");
const User = require("../models/User");
const Hotel = require("../models/Hotel");
const Room = require("../models/Room");
const Booking = require("../models/Booking");
const Review = require("../models/Review");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();
router.use(protect, authorize("admin"));

// GET /api/admin/users
router.get("/users", async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
});

// PATCH /api/admin/users/:id/block
router.patch("/users/:id/block", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isBlocked: req.body.isBlocked !== false },
    { new: true }
  );
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// DELETE /api/admin/users/:id
router.delete("/users/:id", async (req, res) => {
  if (String(req.params.id) === String(req.user._id)) {
    return res.status(400).json({ message: "You cannot delete your own account" });
  }
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

// GET /api/admin/hotels  (all, including unverified)
router.get("/hotels", async (req, res) => {
  const hotels = await Hotel.find().populate("owner", "name email").sort({ createdAt: -1 });
  res.json(hotels);
});

// GET /api/admin/reports
router.get("/reports", async (req, res) => {
  const [users, tourists, owners, hotels, verified, rooms, bookings, reviews] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "tourist" }),
    User.countDocuments({ role: "owner" }),
    Hotel.countDocuments(),
    Hotel.countDocuments({ isVerified: true }),
    Room.countDocuments(),
    Booking.countDocuments(),
    Review.countDocuments(),
  ]);
  const confirmed = await Booking.find({ status: { $in: ["confirmed", "completed"] } });
  const revenue = confirmed.reduce((s, b) => s + b.totalPrice, 0);
  const byStatus = await Booking.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  res.json({
    users,
    tourists,
    owners,
    hotels,
    verifiedHotels: verified,
    rooms,
    bookings,
    reviews,
    revenue,
    bookingsByStatus: byStatus.reduce((acc, x) => ({ ...acc, [x._id]: x.count }), {}),
  });
});

module.exports = router;
