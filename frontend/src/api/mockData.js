/**
 * Demo data used ONLY as a fallback when the backend API is unreachable,
 * so the UI can be reviewed before the server is running.
 * Delete this file once the real API is live.
 */
export const MOCK_HOTELS = [
  {
    _id: "h1",
    name: "Serena Skardu Retreat",
    city: "Skardu",
    address: "Shangrila Road, Skardu",
    price: 18500,
    rating: 4.8,
    reviews: 412,
    amenities: ["Free WiFi", "Mountain View", "Breakfast", "Parking", "Heating"],
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=1200&q=80",
    ],
    description:
      "A calm mountain retreat overlooking the Indus valley, with hand-carved wooden interiors and locally sourced breakfast.",
  },
  {
    _id: "h2",
    name: "Hunza Valley Lodge",
    city: "Hunza",
    address: "Karimabad, Hunza",
    price: 12500,
    rating: 4.6,
    reviews: 289,
    amenities: ["Free WiFi", "Restaurant", "Terrace", "Airport Shuttle"],
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
    ],
    description:
      "Terraced rooms facing Rakaposhi, five minutes from Baltit Fort and the Karimabad bazaar.",
  },
  {
    _id: "h3",
    name: "Lahore Heritage House",
    city: "Lahore",
    address: "Gulberg III, Lahore",
    price: 9800,
    rating: 4.4,
    reviews: 631,
    amenities: ["Pool", "Gym", "Free WiFi", "Breakfast", "Airport Shuttle"],
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80",
    ],
    description:
      "A restored haveli-style boutique hotel with a courtyard cafe, minutes from the Walled City.",
  },
  {
    _id: "h4",
    name: "Karachi Seafront Suites",
    city: "Karachi",
    address: "Clifton Block 4, Karachi",
    price: 14200,
    rating: 4.5,
    reviews: 517,
    amenities: ["Sea View", "Pool", "Gym", "Free WiFi", "Parking"],
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=80",
    ],
    description:
      "Bright suites on the Arabian Sea with rooftop dining and a 24-hour business lounge.",
  },
  {
    _id: "h5",
    name: "Islamabad Margalla Inn",
    city: "Islamabad",
    address: "F-7 Markaz, Islamabad",
    price: 11000,
    rating: 4.3,
    reviews: 204,
    amenities: ["Free WiFi", "Breakfast", "Parking", "Restaurant"],
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    ],
    description:
      "Quiet rooms at the foot of the Margalla Hills, walking distance to trail 5.",
  },
  {
    _id: "h6",
    name: "Swat Riverside Cottages",
    city: "Swat",
    address: "Bahrain, Swat Valley",
    price: 8600,
    rating: 4.2,
    reviews: 158,
    amenities: ["River View", "Breakfast", "Parking", "Heating"],
    images: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80",
    ],
    description:
      "Wooden cottages beside the Swat river, with bonfire evenings and trout dinners.",
  },
];
