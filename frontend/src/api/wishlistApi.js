import axiosClient from "./axiosClient";
import { normaliseHotel } from "./hotelApi";

// Backend returns wishlist docs: { _id, user, hotel: {...populated hotel} }
export const getWishlist = () =>
  axiosClient.get("/wishlist").then((r) =>
    (r.data || []).map((item) => ({
      ...item,
      hotel: normaliseHotel(item.hotel),
    }))
  );

// Backend expects { hotel: <id> }
export const addToWishlist = (hotelId) =>
  axiosClient.post("/wishlist", { hotel: hotelId }).then((r) => r.data);

export const removeFromWishlist = (hotelId) =>
  axiosClient.delete(`/wishlist/${hotelId}`).then((r) => r.data);
