const express = require("express");
const Review = require("../models/Review");
const Hotel = require("../models/Hotel");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

const refreshRating = async (hotelId) => {
  const reviews = await Review.find({ hotel: hotelId });
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  await Hotel.findByIdAndUpdate(hotelId, { rating: Math.round(avg * 10) / 10 });
};

// GET /api/reviews?hotel=<id>
router.get("/", async (req, res) => {
  const filter = req.query.hotel ? { hotel: req.query.hotel } : {};
  const reviews = await Review.find(filter)
    .populate("user", "name")
    .populate("hotel", "name")
    .sort({ createdAt: -1 });
  res.json(reviews);
});

// POST /api/reviews
router.post("/", protect, async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, user: req.user._id });
    await refreshRating(review.hotel);
    res.status(201).json(await review.populate("user", "name"));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/reviews/:id
router.delete("/:id", protect, async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: "Review not found" });
  if (String(review.user) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not your review" });
  }
  const hotelId = review.hotel;
  await review.deleteOne();
  await refreshRating(hotelId);
  res.json({ message: "Review deleted" });
});

module.exports = router;
