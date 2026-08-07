const express = require("express");
const Notification = require("../models/Notification");
const { protect } = require("../middleware/auth");

const router = express.Router();

// GET /api/notifications
router.get("/", protect, async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
});

// PATCH /api/notifications/read-all  (must stay above "/:id/read")
router.patch("/read-all", protect, async (req, res) => {
  await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
});

// PATCH /api/notifications/:id/read
router.patch("/:id/read", protect, async (req, res) => {
  const item = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );
  if (!item) return res.status(404).json({ message: "Notification not found" });
  res.json(item);
});

// DELETE /api/notifications  (clear all)
router.delete("/", protect, async (req, res) => {
  await Notification.deleteMany({ user: req.user._id });
  res.json({ message: "Notifications cleared" });
});

// DELETE /api/notifications/:id
router.delete("/:id", protect, async (req, res) => {
  const item = await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!item) return res.status(404).json({ message: "Notification not found" });
  res.json({ message: "Notification deleted" });
});

module.exports = router;
