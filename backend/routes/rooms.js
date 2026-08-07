const express = require("express");
const Room = require("../models/Room");
const Hotel = require("../models/Hotel");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// GET /api/rooms?hotel=<id>
router.get("/", async (req, res) => {
  const filter = req.query.hotel ? { hotel: req.query.hotel } : {};
  const rooms = await Room.find(filter).populate("hotel", "name city");
  res.json(rooms);
});

const ownsHotel = async (user, hotelId) => {
  const hotel = await Hotel.findById(hotelId);
  if (!hotel) return null;
  if (user.role === "admin" || String(hotel.owner) === String(user._id)) return hotel;
  return false;
};

// POST /api/rooms
router.post("/", protect, authorize("owner", "admin"), async (req, res) => {
  const hotel = await ownsHotel(req.user, req.body.hotel);
  if (hotel === null) return res.status(404).json({ message: "Hotel not found" });
  if (hotel === false) return res.status(403).json({ message: "Not your hotel" });
  const room = await Room.create(req.body);
  res.status(201).json(room);
});

// PUT /api/rooms/:id
router.put("/:id", protect, authorize("owner", "admin"), async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });
  const hotel = await ownsHotel(req.user, room.hotel);
  if (!hotel) return res.status(403).json({ message: "Not your hotel" });
  Object.assign(room, req.body);
  await room.save();
  res.json(room);
});

// DELETE /api/rooms/:id
router.delete("/:id", protect, authorize("owner", "admin"), async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });
  const hotel = await ownsHotel(req.user, room.hotel);
  if (!hotel) return res.status(403).json({ message: "Not your hotel" });
  await room.deleteOne();
  res.json({ message: "Room deleted" });
});

module.exports = router;
