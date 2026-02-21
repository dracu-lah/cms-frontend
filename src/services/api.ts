/* eslint-disable no-useless-catch */
import * as Types from "./types";
import { mockMenuApiResponse } from "@/utils/constants/mockMenuApiResponse";
import * as MockData from "@/utils/constants/mockData";

// ========================= AUTH API =========================

export const LoginUserAPI = async (
  _params: Types.LoginPayload,
): Promise<Types.LoginApiResponse> => {
  return MockData.mockLoginResponse;
};

export const GetMyMenuAPI = async (): Promise<Types.MenuApiResponse> => {
  return mockMenuApiResponse;
};

// ========================= ROLE API =========================

export const GetRoleAPI = async (
  _roleId: number,
): Promise<Types.RoleResponse> => {
  return MockData.mockRoleResponse;
};

export const ListRolesAPI = async (_params: {
  search?: string;
  page?: number;
  size?: number;
}): Promise<Types.RolePageResponse> => {
  return MockData.mockRolePageResponse;
};

export const CreateRoleAPI = async (
  _params: Types.RolePayload,
): Promise<Types.RoleResponse> => {
  return MockData.mockRoleResponse;
};

export const UpdateRoleAPI = async (
  _roleId: number,
  _params: Types.RolePayload,
): Promise<Types.RoleResponse> => {
  return MockData.mockRoleResponse;
};

// ========================= ROLE PERMISSIONS API =========================

export const GetMenuForRoleAPI = async (
  _roleId: number,
): Promise<Types.MenuItemNodeListResponse> => {
  return MockData.mockMenuTreeForRoleResponse;
};

export const UpdateRolePermissionsAPI = async (
  _roleId: number,
  _params: Types.UpdatePermissionsPayload,
): Promise<{ success: boolean; message: string }> => {
  return { success: true, message: "Permissions updated" };
};
