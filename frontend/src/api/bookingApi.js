import axiosClient from "./axiosClient";
import { getHotelRooms, normaliseHotel } from "./hotelApi";

/**
 * The booking form submits a hotel id, while the backend books a specific room
 * (POST /api/bookings { room, checkIn, checkOut, guests }). We therefore pick
 * suitable rooms of that hotel first and create one booking per requested room.
 */
export const createBooking = async (payload) => {
  const {
    hotelId,
    roomId,
    checkIn,
    checkOut,
    guests = 1,
    rooms = 1,
  } = payload || {};

  let roomIds = [];
  if (roomId) {
    roomIds = [roomId];
  } else {
    const available = (await getHotelRooms(hotelId)).filter((r) => r.isAvailable !== false);
    if (!available.length) {
      throw { status: 404, message: "No rooms are available for this hotel." };
    }
    const perRoomGuests = Math.ceil(Number(guests || 1) / Number(rooms || 1));
    const fitting = available.filter((r) => Number(r.capacity || 1) >= perRoomGuests);
    const pool = (fitting.length ? fitting : available).sort((a, b) => a.price - b.price);
    roomIds = pool.slice(0, Number(rooms) || 1).map((r) => r._id);
    if (!roomIds.length) {
      throw { status: 400, message: "Not enough rooms available for this stay." };
    }
  }

  const created = [];
  for (const room of roomIds) {
    const guestsForRoom = Math.max(1, Math.ceil(Number(guests || 1) / roomIds.length));
    const { data } = await axiosClient.post("/bookings", {
      room,
      checkIn,
      checkOut,
      guests: guestsForRoom,
    });
    created.push(data);
  }
  return created.length === 1 ? created[0] : created;
};

// Tourist booking history: GET /api/bookings/my
export const getBookingHistory = () =>
  axiosClient.get("/bookings/my").then((r) =>
    (r.data || []).map((booking) => ({
      ...booking,
      hotel: booking.hotel ? normaliseHotel(booking.hotel) : booking.hotel,
    }))
  );

export const cancelBooking = (id) =>
  axiosClient.patch(`/bookings/${id}/cancel`).then((r) => r.data);
