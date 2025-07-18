import axios from "axios";
import { getToken } from "./AuthService";

axios.interceptors.request.use(
  function (config) {
    config.headers.Authorization = getToken();
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

const BOOKING_BACKEND_URL = "http://localhost:8080/api/bookings";

export const createBookingApiCall = (formData: FormData) =>
  axios.post(BOOKING_BACKEND_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getAllBookingsApiCall = () => axios.get(BOOKING_BACKEND_URL);

export const updateBookingStatusApiCall = (bookingId: string, status: string) =>
  axios.put(`${BOOKING_BACKEND_URL}/${bookingId}/status?status=${status}`, null, {
    headers: { "Content-Type": "application/json" },
  });

export const deleteBookingApiCall = (bookingId: string) =>
  axios.delete(`${BOOKING_BACKEND_URL}/${bookingId}`);