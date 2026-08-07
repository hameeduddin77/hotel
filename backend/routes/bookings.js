const express = require("express");
const Booking = require("../models/Booking");
const Room = require("../models/Room");
const Hotel = require("../models/Hotel");
const Notification = require("../models/Notification");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

const nights = (a, b) => Math.max(1, Math.ceil((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24)));

// POST /api/bookings  (tourist books a room)
router.post("/", protect, async (req, res) => {
  try {
    const { room: roomId, checkIn, checkOut, guests } = req.body;
    if (!roomId || !checkIn || !checkOut) {
      return res.status(400).json({ message: "Room, check-in and check-out are required" });
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      return res.status(400).json({ message: "Check-out must be after check-in" });
    }
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: "Room not found" });

    const clash = await Booking.findOne({
      room: room._id,
      status: { $in: ["pending", "confirmed"] },
      checkIn: { $lt: new Date(checkOut) },
      checkOut: { $gt: new Date(checkIn) },
    });
    if (clash) return res.status(400).json({ message: "Room already booked for these dates" });

    const hotel = await Hotel.findById(room.hotel);
    const booking = await Booking.create({
      tourist: req.user._id,
      hotel: room.hotel,
      room: room._id,
      checkIn,
      checkOut,
      guests: guests || 1,
      totalPrice: room.price * nights(checkIn, checkOut),
    });

    await Notification.create({
      user: req.user._id,
      title: "Booking requested",
      message: `Your booking at ${hotel ? hotel.name : "the hotel"} is pending confirmation.`,
    });
    if (hotel) {
      await Notification.create({
        user: hotel.owner,
        title: "New booking request",
        message: `${req.user.name} requested a booking at ${hotel.name}.`,
      });
    }
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/bookings/my  (tourist history)
router.get("/my", protect, async (req, res) => {
  const bookings = await Booking.find({ tourist: req.user._id })
    .populate("hotel", "name city image")
    .populate("room", "roomNumber type price")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

// GET /api/bookings/owner  (bookings for owner's hotels)
router.get("/owner", protect, authorize("owner", "admin"), async (req, res) => {
  const hotels = await Hotel.find({ owner: req.user._id }).select("_id");
  const bookings = await Booking.find({ hotel: { $in: hotels.map((h) => h._id) } })
    .populate("hotel", "name city")
    .populate("room", "roomNumber type price")
    .populate("tourist", "name email")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

// GET /api/bookings  (admin: all)
router.get("/", protect, authorize("admin"), async (req, res) => {
  const bookings = await Booking.find()
    .populate("hotel", "name city")
    .populate("room", "roomNumber type")
    .populate("tourist", "name email")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

// PATCH /api/bookings/:id/status  (owner/admin accept-reject)
router.patch("/:id/status", protect, authorize("owner", "admin"), async (req, res) => {
  const { status } = req.body;
  const allowed = ["pending", "confirmed", "rejected", "cancelled", "completed"];
  if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });

  const booking = await Booking.findById(req.params.id).populate("hotel", "name owner");
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (req.user.role !== "admin" && String(booking.hotel.owner) !== String(req.user._id)) {
    return res.status(403).json({ message: "Not your hotel booking" });
  }
  booking.status = status;
  await booking.save();
  await Notification.create({
    user: booking.tourist,
    title: "Booking " + status,
    message: `Your booking at ${booking.hotel.name} is now ${status}.`,
  });
  res.json(booking);
});

// PATCH /api/bookings/:id/cancel  (tourist)
router.patch("/:id/cancel", protect, async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (String(booking.tourist) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not your booking" });
  }
  booking.status = "cancelled";
  await booking.save();
  res.json(booking);
});

module.exports = router;
