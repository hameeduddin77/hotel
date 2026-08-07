import axiosClient from "./axiosClient";

/**
 * The backend (Hotel Booking System API) stores a hotel as:
 *   { _id, name, city, address, image, pricePerNight, rating, amenities, description }
 * The StayPK UI reads `price` and `images[]`, so every hotel is normalised here.
 */
export const normaliseHotel = (hotel) => {
  if (!hotel || typeof hotel !== "object") return hotel;
  const images = Array.isArray(hotel.images) && hotel.images.length
    ? hotel.images
    : [hotel.image].filter(Boolean);
  return {
    ...hotel,
    price: Number(hotel.price ?? hotel.pricePerNight ?? 0),
    pricePerNight: Number(hotel.pricePerNight ?? hotel.price ?? 0),
    images,
    image: hotel.image || images[0] || "",
    amenities: hotel.amenities || [],
    rating: Number(hotel.rating || 0),
  };
};

const normaliseList = (data) => {
  const list = Array.isArray(data) ? data : data?.hotels || data?.data || [];
  return Array.isArray(list) ? list.map(normaliseHotel) : [];
};

// Map StayPK filter names onto the backend query params.
const toQuery = (params = {}) => {
  const query = {};
  if (params.keyword) query.search = params.keyword;
  if (params.search) query.search = params.search;
  if (params.city) query.city = params.city;
  if (params.minPrice) query.minPrice = params.minPrice;
  if (params.maxPrice) query.maxPrice = params.maxPrice;
  if (params.minRating) query.rating = params.minRating;
  return query;
};

export const getAllHotels = (params = {}) =>
  axiosClient.get("/hotels", { params: toQuery(params) }).then((r) => normaliseList(r.data));

// The backend has no dedicated /hotels/search route: the list route accepts the same filters.
export const searchHotels = (params = {}) => getAllHotels(params);

// GET /api/hotels/:id returns { hotel, rooms } — flatten it for the UI.
export const getSingleHotel = (id) =>
  axiosClient.get(`/hotels/${id}`).then((r) => {
    const payload = r.data || {};
    const hotel = payload.hotel || payload;
    return { ...normaliseHotel(hotel), rooms: payload.rooms || [] };
  });

export const getHotelRooms = (hotelId) =>
  axiosClient.get("/rooms", { params: { hotel: hotelId } }).then((r) => r.data || []);

export const getHotelReviews = (hotelId) =>
  axiosClient.get("/reviews", { params: { hotel: hotelId } }).then((r) => r.data || []);
