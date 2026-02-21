// Define user data interface - adjust based on your actual user data structure
export interface UserData {
  userId: number;
  employeeId: number;
  username: string;
  [key: string]: any;
}

// Define authentication state interface
export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  data: UserData | null;

  setToken: (payload: {
    accessToken: string;
    refreshToken: string;
    data?: UserData;
  }) => void;

  clearToken: () => void;
}
