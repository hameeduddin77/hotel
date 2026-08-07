const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel", required: true },
    roomNumber: { type: String, required: true },
    type: { type: String, enum: ["Single", "Double", "Deluxe", "Suite"], default: "Single" },
    price: { type: Number, required: true, min: 0 },
    capacity: { type: Number, default: 2, min: 1 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
