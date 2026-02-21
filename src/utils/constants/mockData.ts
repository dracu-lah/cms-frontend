import { mockMenuApiResponse } from "./mockMenuApiResponse";

export const mockLoginResponse = {
  success: true,
  message: "Login Successful",
  data: {
    accessToken: "mock-access-token",
    refreshToken: "refresh-token",
    username: "Nevil",
    role: "Chumma Guy",
    roleId: 12,
    tenantId: 1,
  },
};

export const mockRoleResponse = {
  success: true,
  message: "Success",
  data: {
    id: 1,
    code: "ADMIN",
    name: "Administrator",
    active: true,
  },
};

export const mockRolePageResponse = {
  success: true,
  message: "Success",
  data: {
    content: [
      { id: 1, code: "ADMIN", name: "Administrator", active: true },
      { id: 2, code: "USER", name: "Standard User", active: true },
    ],
    totalPages: 1,
    totalElements: 2,
    size: 10,
    number: 0,
  },
};

export const mockMenuTreeForRoleResponse = {
  success: true,
  message: "Success",
  data: mockMenuApiResponse.data,
};
