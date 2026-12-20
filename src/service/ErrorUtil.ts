import axios from "axios";

// Backend က ပြန်ပို့တဲ့ { message } ကို ယူပြီး မရှိရင် fallback စာကို သုံးမယ်
// Reads the backend's { message } and falls back to a default text
export const getErrorMessage = (err: unknown, fallback: string): string => {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message ?? fallback;
  }
  return fallback;
};
