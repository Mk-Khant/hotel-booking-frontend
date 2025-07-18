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

const ROOM_BACKEND_URL = "http://localhost:8080/api/rooms";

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