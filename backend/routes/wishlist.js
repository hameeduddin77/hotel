const express = require("express");
const Wishlist = require("../models/Wishlist");
const { protect } = require("../middleware/auth");

const router = express.Router();

// GET /api/wishlist
router.get("/", protect, async (req, res) => {
  const items = await Wishlist.find({ user: req.user._id }).populate("hotel");
  res.json(items.filter((i) => i.hotel));
});

// POST /api/wishlist  { hotel }
router.post("/", protect, async (req, res) => {
  try {
    const existing = await Wishlist.findOne({ user: req.user._id, hotel: req.body.hotel });
    if (existing) return res.status(200).json(existing);
    const item = await Wishlist.create({ user: req.user._id, hotel: req.body.hotel });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/wishlist/:hotelId
router.delete("/:hotelId", protect, async (req, res) => {
  await Wishlist.findOneAndDelete({ user: req.user._id, hotel: req.params.hotelId });
  res.json({ message: "Removed from wishlist" });
});

module.exports = router;
