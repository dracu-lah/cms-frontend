/**
 * Simple encryption utility for localStorage
 * NOTE: This offers only basic obfuscation against casual users
 * It is NOT secure against determined attackers
 */

/**
 * Creates a consistent key from a passphrase
 * @param passphrase - Secret phrase to derive key from
 * @returns Derived key
 */
const createKey = (passphrase: string): string => {
  // Simple hash function to create a consistent key
  let hash = 0;
  for (let i = 0; i < passphrase.length; i++) {
    const char = passphrase.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString(36);
};

// App-specific passphrase - change this to your own secret
const PASSPHRASE = "your-app-secret-phrase-change-this";
const SECRET_KEY = createKey(PASSPHRASE);

/**
 * Encrypts data for localStorage
 * @param data - Data to encrypt
 * @returns Encrypted string or null if encryption fails
 */
export const encryptForStorage = (data: unknown): string | null => {
  try {
    // Convert data to string if it's not already
    const dataString = typeof data === "string" ? data : JSON.stringify(data);

    // Simple XOR encryption with the key
    let encrypted = "";
    for (let i = 0; i < dataString.length; i++) {
      const charCode =
        dataString.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length);
      encrypted += String.fromCharCode(charCode);
    }

    // Convert to base64 for safe storage
    return btoa(encrypted);
  } catch (error) {
    console.error("Encryption failed:", error);
    return null;
  }
};

/**
 * Decrypts data from localStorage
 * @param encryptedData - Encrypted string from localStorage
 * @param parseJson - Whether to parse the result as JSON
 * @returns Decrypted data or null if decryption fails
 */
export const decryptFromStorage = <T = any>(
  encryptedData: string | null,
  parseJson: boolean = true,
): T | string | null => {
  if (!encryptedData) return null;

  try {
    // Decode from base64
    const encrypted = atob(encryptedData);

    // XOR decrypt with the same key
    let decrypted = "";
    for (let i = 0; i < encrypted.length; i++) {
      const charCode =
        encrypted.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length);
      decrypted += String.fromCharCode(charCode);
    }

    // Parse JSON if requested
    return parseJson ? (JSON.parse(decrypted) as T) : decrypted;
  } catch (error) {
    console.error("Decryption failed:", error);
    return null;
  }
};

/**
 * Type-safe helper to store and retrieve encrypted data
 */
export class SecureStorage {
  /**
   * Stores encrypted data in localStorage
   * @param key - Storage key
   * @param data - Data to store
   * @returns true if successful, false otherwise
   */
  static setItem<T>(key: string, data: T): boolean {
    const encrypted = encryptForStorage(data);
    if (encrypted) {
      localStorage.setItem(key, encrypted);
      return true;
    }
    return false;
  }

  /**
   * Retrieves and decrypts data from localStorage
   * @param key - Storage key
   * @param parseJson - Whether to parse as JSON
   * @returns Decrypted data or null
   */
  static getItem<T = any>(
    key: string,
    parseJson: boolean = true,
  ): T | string | null {
    const encrypted = localStorage.getItem(key);
    return decryptFromStorage<T>(encrypted, parseJson);
  }

  /**
   * Removes an item from secure storage
   * @param key - Storage key
   */
  static removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  /**
   * Clears all secure storage
   */
  static clear(): void {
    localStorage.clear();
  }
}

// Usage examples:
//
// // Store typed data
// interface UserData {
//   name: string;
//   level: number;
// }
//
// const userData: UserData = { name: "User", level: 5 };
// SecureStorage.setItem<UserData>('userData', userData);
//
// // Retrieve typed data
// const decryptedData = SecureStorage.getItem<UserData>('userData');
// console.log(decryptedData); // { name: "User", level: 5 }
//
// // Store string (non-JSON)
// SecureStorage.setItem<string>('token', 'abc123', false);
// const token = SecureStorage.getItem<string>('token', false);
//
// // Using helper functions directly
// const encrypted = encryptForStorage({ test: 123 });
// const decrypted = decryptFromStorage<{ test: number }>(encrypted);
