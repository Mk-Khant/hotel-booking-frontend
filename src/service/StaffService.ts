import { API_URL } from "../config";
import axios from "axios";
import type { StaffDto } from "../model/staff.dto";

const STAFF_URL = `${API_URL}/api/admin/staff`;

// The Bearer token is added by the axios interceptor in AuthService.ts
export const getStaffApiCall = () => axios.get<StaffDto[]>(STAFF_URL);

export const createStaffApiCall = (data: {
  username: string;
  password: string;
  email: string;
  phoneNumber: string;
}) => axios.post<StaffDto>(STAFF_URL, data);

export const setStaffEnabledApiCall = (id: number, value: boolean) =>
  axios.put<StaffDto>(`${STAFF_URL}/${id}/enabled`, null, { params: { value } });
