import api from "./api";

// Create booking
export const createBooking = async (
  bookingData
) => {
  const response = await api.post(
    "/bookings",
    {
      ...bookingData,

      reference:
        "PWANI-" +
        Math.floor(
          100000 + Math.random() * 900000
        ),

      createdAt: new Date().toISOString(),

      status: "confirmed",
    }
  );

  return response.data;
};

// Get all bookings
export const getBookings = async () => {
  const response = await api.get(
    "/bookings"
  );

  return response.data;
};

// Get single booking
export const getBookingById = async (id) => {
  const response = await api.get(
    `/bookings/${id}`
  );

  return response.data;
};

// Delete booking
export const deleteBooking = async (id) => {
  const response = await api.delete(
    `/bookings/${id}`
  );

  return response.data;
};