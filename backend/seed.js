require("dotenv").config();
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const User = require("./models/User");
const Hotel = require("./models/Hotel");
const Room = require("./models/Room");

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Hotel.deleteMany({}), Room.deleteMany({})]);

  const admin = await User.create({ name: "Admin", email: "admin@hotel.com", password: "123456", role: "admin" });
  const owner = await User.create({ name: "Hotel Owner", email: "owner@hotel.com", password: "123456", role: "owner" });
  await User.create({ name: "Tourist", email: "tourist@hotel.com", password: "123456", role: "tourist" });

  const data = [
    { name: "Pearl Continental", city: "Lahore", pricePerNight: 12000, rating: 4.6 },
    { name: "Serena Hotel", city: "Islamabad", pricePerNight: 18000, rating: 4.8 },
    { name: "Movenpick", city: "Karachi", pricePerNight: 15000, rating: 4.3 },
    { name: "Hunza Valley Inn", city: "Hunza", pricePerNight: 7000, rating: 4.5 },
  ];

  for (const d of data) {
    const hotel = await Hotel.create({
      ...d,
      owner: owner._id,
      isVerified: true,
      address: `${d.city} Main Boulevard`,
      description: `${d.name} offers comfortable rooms, great service and a prime location in ${d.city}.`,
      image: `https://picsum.photos/seed/${encodeURIComponent(d.name)}/800/500`,
      amenities: ["Free WiFi", "Parking", "Breakfast", "Air Conditioning"],
    });
    await Room.insertMany([
      { hotel: hotel._id, roomNumber: "101", type: "Single", price: d.pricePerNight, capacity: 1 },
      { hotel: hotel._id, roomNumber: "102", type: "Double", price: d.pricePerNight * 1.4, capacity: 2 },
      { hotel: hotel._id, roomNumber: "201", type: "Deluxe", price: d.pricePerNight * 1.8, capacity: 3 },
    ]);
  }

  console.log("Seed complete. Admin:", admin.email, "| Owner:", owner.email, "| Password: 123456");
  await mongoose.connection.close();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
