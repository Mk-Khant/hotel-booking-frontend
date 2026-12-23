import { API_URL } from "../config";
import axios from "axios";

const ROOM_BACKEND_URL = `${API_URL}/api/rooms`;

export const createRoomApiCall = (roomDto: FormData) =>
    axios.post(ROOM_BACKEND_URL, roomDto, { headers: { "Content-Type": "multipart/form-data" } });

export const getAllRoomsApiCall = () => axios.get(ROOM_BACKEND_URL);

export const getRoomByIdApiCall = (roomId: string) =>
    axios.get(`${ROOM_BACKEND_URL}/${roomId}`);

export const updateRoomApiCall = (roomId: string, data: FormData) => {
    return axios.put(`${ROOM_BACKEND_URL}/${roomId}`, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

export const deleteRoomApiCall = (roomId: string) =>
    axios.delete(`${ROOM_BACKEND_URL}/${roomId}`);

export const searchRoomsByNameApiCall = (roomName: string) =>
    axios.get(`${ROOM_BACKEND_URL}/search?roomName=${encodeURIComponent(roomName)}`);

// checkIn / checkOut = yyyy-MM-dd
export const getAvailableRoomsApiCall = (checkIn: string, checkOut: string, roomName?: string, guests?: number) =>
    axios.get(`${ROOM_BACKEND_URL}/available`, {
        params: { checkIn, checkOut, ...(roomName ? { roomName } : {}), ...(guests ? { guests } : {}) },
    });
