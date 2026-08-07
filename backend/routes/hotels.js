const express = require("express");
const Hotel = require("../models/Hotel");
const Room = require("../models/Room");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// GET /api/hotels  (search + filters)
router.get("/", async (req, res) => {
  try {
    const { search, city, minPrice, maxPrice, rating, mine } = req.query;
    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (city) filter.city = { $regex: city, $options: "i" };
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = Number(maxPrice);
    }
    if (rating) filter.rating = { $gte: Number(rating) };
    if (mine !== "true") filter.isVerified = true;
    const hotels = await Hotel.find(filter).populate("owner", "name email").sort({ createdAt: -1 });
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/hotels/owner/my
router.get("/owner/my", protect, authorize("owner", "admin"), async (req, res) => {
  const hotels = await Hotel.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(hotels);
});

// GET /api/hotels/:id
router.get("/:id", async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate("owner", "name email");
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });
    const rooms = await Room.find({ hotel: hotel._id });
    res.json({ hotel, rooms });
  } catch (err) {
    res.status(400).json({ message: "Invalid hotel id" });
  }
});

// POST /api/hotels
router.post("/", protect, authorize("owner", "admin"), async (req, res) => {
  try {
    const hotel = await Hotel.create({
      ...req.body,
      owner: req.user._id,
      isVerified: req.user.role === "admin",
    });
    res.status(201).json(hotel);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/hotels/:id
router.put("/:id", protect, authorize("owner", "admin"), async (req, res) => {
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) return res.status(404).json({ message: "Hotel not found" });
  if (req.user.role !== "admin" && String(hotel.owner) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your hotel" });
  }
  Object.assign(hotel, req.body);
  await hotel.save();
  res.json(hotel);
});

// DELETE /api/hotels/:id
router.delete("/:id", protect, authorize("owner", "admin"), async (req, res) => {
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) return res.status(404).json({ message: "Hotel not found" });
  if (req.user.role !== "admin" && String(hotel.owner) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your hotel" });
  }
  await Room.deleteMany({ hotel: hotel._id });
  await hotel.deleteOne();
  res.json({ message: "Hotel deleted" });
});

// PATCH /api/hotels/:id/verify  (admin)
router.patch("/:id/verify", protect, authorize("admin"), async (req, res) => {
  const hotel = await Hotel.findByIdAndUpdate(
    req.params.id,
    { isVerified: req.body.isVerified !== false },
    { new: true }
  );
  if (!hotel) return res.status(404).json({ message: "Hotel not found" });
  res.json(hotel);
});

module.exports = router;
