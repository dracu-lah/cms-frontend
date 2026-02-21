import menuKeys from "./menuKeys";

export const mockMenuApiResponse = {
  message: "Success",
  data: [
    {
      menuKey: menuKeys.DASHBOARD,
      availablePermissions: [
        { id: 11, permissionCode: "create" },
        { id: 22, permissionCode: "update" },
        { id: 33, permissionCode: "delete" },
      ],
      permissions: [
        { id: 11, permissionCode: "create" },
        { id: 22, permissionCode: "update" },
        { id: 33, permissionCode: "delete" },
      ],
    },
    {
      menuKey: menuKeys.ADMIN_SECURITY,
      availablePermissions: [{ id: 444444, permissionCode: "read" }],
      permissions: [{ id: 444444, permissionCode: "read" }],
      submenus: [
        {
          menuKey: menuKeys.USERS,
          availablePermissions: [
            { id: 111, permissionCode: "create" },
            { id: 222, permissionCode: "update" },
            { id: 333, permissionCode: "delete" },
          ],
          permissions: [
            { id: 111, permissionCode: "create" },
            { id: 222, permissionCode: "update" },
            { id: 333, permissionCode: "delete" },
          ],
        },
        {
          menuKey: menuKeys.ROLES,
          availablePermissions: [
            { id: 1111, permissionCode: "create" },
            { id: 2222, permissionCode: "update" },
            { id: 3333, permissionCode: "delete" },
          ],
          permissions: [
            { id: 1111, permissionCode: "create" },
            { id: 2222, permissionCode: "update" },
            { id: 3333, permissionCode: "delete" },
          ],
        },
      ],
    },
  ],
};
