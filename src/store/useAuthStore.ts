import { create } from "zustand";
import api from "@/configs/axios";
import {
  decryptFromStorage,
  encryptForStorage,
} from "@/utils/functions/cryptoUtils";
import { AuthState, UserData } from "@/types";

/**
 * Zustand store for authentication.
 */
const useAuthStore = create<AuthState>((set) => ({
  /** JWT access token */
  accessToken: localStorage.getItem("accessToken"),

  /** JWT refresh token */
  refreshToken: localStorage.getItem("refreshToken") || null,

  /** User data (decrypted) */
  data: (() => {
    const storedData = localStorage.getItem("data");
    if (storedData) {
      // decryptFromStorage already returns the parsed JSON
      return decryptFromStorage(storedData) as UserData;
    }
    return null;
  })(),

  /**
   * Sets authentication tokens and user data (encrypted).
   * @param payload - The auth data.
   */
  setToken: ({ accessToken, refreshToken, data = {} }) => {
    // Update axios headers
    api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;

    // Store tokens in localStorage
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    } else {
      localStorage.removeItem("refreshToken");
    }

    // Encrypt and store user data
    const encryptedData = encryptForStorage(data);
    if (encryptedData) {
      localStorage.setItem("data", encryptedData);
    }

    // Update state
    set({
      accessToken,
      refreshToken: refreshToken || null,
      data: data as UserData,
    });
  },

  /**
   * Clears authentication tokens and user data.
   */
  clearToken: () => {
    // Remove from localStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("data");

    // Clear axios headers
    delete api.defaults.headers.common["Authorization"];

    // Update state
    set({
      accessToken: null,
      refreshToken: null,
      data: null,
    });
  },
}));

export default useAuthStore;
