// Backend address. Local development uses http://localhost:8080.
// For a deployed site set VITE_API_URL (for example https://hotel-api.onrender.com) before the build.
export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:8080";
