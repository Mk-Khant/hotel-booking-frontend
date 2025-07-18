import axios from "axios";
import type { RegisterDto } from "../model/register.dto";

const HOTEL_MANAGEMENT_API_BACKEND_URL = 'http://localhost:8080/api/auth';

export const login =  (username: string, password: string) =>
    axios.post(HOTEL_MANAGEMENT_API_BACKEND_URL + '/login',
         {"username": username, "password": password})

export const register = (registerDto: RegisterDto) =>
    axios.post(HOTEL_MANAGEMENT_API_BACKEND_URL + '/register', registerDto);

export const setLoggedInUserName = (username: string) => {
    sessionStorage.setItem("username", username);
}

export const getLoggedInUserName = () => {
    return sessionStorage.getItem("username");
}

export const setToken = (token: string) => {
    localStorage.setItem("token", token);
}

export const getToken = () => {
    return localStorage.getItem("token");
}

export const isLoggedIn = () => {
    return getLoggedInUserName() !== null;
}

export const setLoggedInUserRole = (role: string) => {
    sessionStorage.setItem("role", role);
}

export const getLoggedInUserRole = () => {
    return sessionStorage.getItem("role");
}

export const isCustomer = () => {
    return getLoggedInUserRole() === "ROLE_CUSTOMER";
}

export const isAdmin = () => {
    return getLoggedInUserRole() === "ROLE_ADMIN";
}