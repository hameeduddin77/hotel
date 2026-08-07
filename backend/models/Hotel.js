const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    city: { type: String, required: true, trim: true },
    address: { type: String, default: "" },
    image: { type: String, default: "" },
    amenities: [{ type: String }],
    pricePerNight: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hotel", hotelSchema);
