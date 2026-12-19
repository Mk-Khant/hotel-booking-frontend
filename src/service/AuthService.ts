import axios from "axios";
import type { RegisterDto } from "../model/register.dto";

const AUTH_URL = "http://localhost:8080/api/auth";

// Backend ရဲ့ LoginResponse နဲ့ ကိုက်တယ် / matches the backend LoginResponse
export interface LoginResponse {
  token: string;
  tokenType: string;
  username: string;
  roles: string[];
}

export const login = (username: string, password: string) =>
  axios.post<LoginResponse>(`${AUTH_URL}/login`, { username, password });

export const register = (registerDto: RegisterDto) =>
  axios.post(`${AUTH_URL}/register`, registerDto);

const TOKEN_KEY = "token";
const USERNAME_KEY = "username";
const ROLES_KEY = "roles";

// Login အောင်ရင် token, username, roles သိမ်းမယ်။ Password ကို လုံးဝ မသိမ်းဘူး။
// Save token, username and roles after login. The password is never stored.
export const saveLogin = (data: LoginResponse) => {
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USERNAME_KEY, data.username);
  localStorage.setItem(ROLES_KEY, JSON.stringify(data.roles));
};

export const clearLogin = () => {
  localStorage.clear();
  sessionStorage.clear(); // အရင် version က သိမ်းထားတာတွေ ရှင်းဖို့ / clears leftovers from the old version
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getLoggedInUserName = () => localStorage.getItem(USERNAME_KEY);

export const getRoles = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(ROLES_KEY) ?? "[]");
  } catch {
    return [];
  }
};

// token အသစ်က "eyJ" နဲ့စတယ်။ အရင် "Basic ..." token ဟောင်းကို login မဝင်ထားဘူးလို့ သတ်မှတ်တယ်
// A real JWT starts with "eyJ"; an old leftover "Basic ..." token counts as logged out
export const isLoggedIn = () => {
  const token = getToken();
  return token !== null && !token.startsWith("Basic ");
};

export const hasRole = (role: string) => getRoles().includes(role);

export const isAdmin = () => hasRole("ROLE_ADMIN");
export const isReceptionist = () => hasRole("ROLE_RECEPTIONIST");
export const isGuest = () => hasRole("ROLE_GUEST");

// အရင် version ရဲ့ "Basic ..." token (password ပါတာ) ကျန်နေရင် app စတာနဲ့ ဖျက်မယ်
// Remove a leftover old "Basic ..." token (it contains the password) as soon as the app loads
if (getToken()?.startsWith("Basic ")) {
  clearLogin();
}

// Request တိုင်းမှာ token ပါရင် Bearer header ထည့်ပေးတယ်
// Adds the Bearer header to every request when we have a token
axios.interceptors.request.use((config) => {
  if (isLoggedIn()) {
    config.headers.Authorization = `Bearer ${getToken()}`;
  }
  return config;
});

// Token သက်တမ်းကုန်ရင် (401) logout လုပ်ပြီး login စာမျက်နှာကို ပို့မယ်
// On 401 (expired or invalid token) log out and go to the login page.
// 403 (role မလုံလောက်) ကိုတော့ logout မလုပ်ဘူး / 403 does not log out.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error.config?.url ?? "";
    if (error.response?.status === 401 && getToken() && !url.includes("/api/auth/")) {
      clearLogin();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
