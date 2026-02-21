// ========================= ENDPOINT CONFIGURATION =========================

export default {
  // ========================= AUTH APIS =========================
  login: "/api/auth/login",
  register: "/api/User/Account/RegisterUser",
  assignUser: "/api/User/Account/CreateUserRole",
  refresh: "/api/User/Account/GetAccessToken",
  changePassword: "/api/Admin/Account/UpdateUserPassword",

  // ========================= MENU APIS =========================
  getMenus: "/api/Admin/Role/GetMenuItems",
  updateMenus: "/api/Admin/Role/UpdateMenuItems",

  // ========================= DASHBOARD APIS =========================
  getDashboardData: "/api/Admin/Reports/GetDashboardDisplayData",

  // ========================= USER MANAGEMENT APIS =========================
  getUsers: "/api/User/Account/SearchUsers",
  updateUserPassword: "/api/User/Account/UpdateUserPasswordFromCMS",

  // ========================= ROLE MANAGEMENT APIS =========================
  registerRole: "/api/User/Account/CreateRole",
  getRoles: "/api/User/Account/SearchRoles",

  // ========================= AUTH-CONTROLLER =========================
  getInviteInfo: "/api/auth/employees/invite-info",
  registerFromInvite: "/api/auth/register-from-invite",
  registerTenantAdmin: "/api/auth/tenant-admins",
  registerTenantUser: "/api/auth/tenant-users",
  sendEmployeeInvite: "/api/auth/employees/invite",
  sendInviteToExistingEmployee: (employeeId: number | string) =>
    `/api/auth/employees/${employeeId}/invite`,

  // ========================= COMPANY-CONTROLLER =========================
  createCompany: "/api/companies",
  getCompanyById: (id: number | string) => `/api/companies/${id}`,
  listCompanies: "/api/companies",
  updateCompany: (id: number | string) => `/api/companies/${id}`,

  // ========================= CUTTING-INSERT-CONTROLLER =========================
  createCuttingInsert: "/api/cutting/inserts",
  getCuttingInsertById: (id: number | string) => `/api/cutting/inserts/${id}`,
  searchCuttingInserts: "/api/cutting/inserts",
  updateCuttingInsert: (id: number | string) => `/api/cutting/inserts/${id}`,

  // ========================= CUTTING-INSERT-RADIUS-CONTROLLER =========================
  createCuttingInsertRadius: "/api/cutting/insert-radii",
  getCuttingInsertRadiusById: (id: number | string) =>
    `/api/cutting/insert-radii/${id}`,
  searchCuttingInsertRadii: "/api/cutting/insert-radii",
  updateCuttingInsertRadius: (id: number | string) =>
    `/api/cutting/insert-radii/${id}`,

  // ========================= CUTTING-INSERT-TYPE-CONTROLLER =========================
  createCuttingInsertType: "/api/cutting/insert-types",
  getCuttingInsertTypeById: (id: number | string) =>
    `/api/cutting/insert-types/${id}`,
  searchCuttingInsertTypes: "/api/cutting/insert-types",
  updateCuttingInsertType: (id: number | string) =>
    `/api/cutting/insert-types/${id}`,

  // ========================= CUTTING-INSERT-VENDOR-CONTROLLER =========================
  createCuttingInsertVendor: "/api/cutting/insert-vendors",
  getCuttingInsertVendorById: (id: number | string) =>
    `/api/cutting/insert-vendors/${id}`,
  searchCuttingInsertVendors: "/api/cutting/insert-vendors",
  updateCuttingInsertVendor: (id: number | string) =>
    `/api/cutting/insert-vendors/${id}`,

  // ========================= CUTTING-TOOL-CONTROLLER =========================
  createCuttingTool: "/api/cutting/tools",
  getCuttingToolById: (id: number | string) => `/api/cutting/tools/${id}`,
  searchCuttingTools: "/api/cutting/tools",
  updateCuttingTool: (id: number | string) => `/api/cutting/tools/${id}`,

  // ========================= EMPLOYEE-CONTROLLER =========================
  getEmployeeById: (id: number | string) => `/api/employees/${id}`,
  searchEmployees: "/api/employees",
  updateEmployee: (id: number | string) => `/api/employees/${id}`,

  // ========================= EMPLOYEE-OVERTIME-ENTRY-CONTROLLER =========================
  createEmployeeOvertimeEntry: "/api/employee-overtime-entries",
  getEmployeeOvertimeEntryById: (id: number | string) =>
    `/api/employee-overtime-entries/${id}`,
  searchEmployeeOvertimeEntries: "/api/employee-overtime-entries",
  updateEmployeeOvertimeEntry: (id: number | string) =>
    `/api/employee-overtime-entries/${id}`,

  // ========================= EMPLOYEE-STATUS-CONTROLLER =========================
  createEmployeeStatus: (tenantId: number | string) =>
    `/api/tenants/${tenantId}/employee-statuses`,
  getEmployeeStatusById: (tenantId: number | string, id: number | string) =>
    `/api/tenants/${tenantId}/employee-statuses/${id}`,
  listEmployeeStatuses: (tenantId: number | string) =>
    `/api/tenants/${tenantId}/employee-statuses`,
  updateEmployeeStatus: (tenantId: number | string, id: number | string) =>
    `/api/tenants/${tenantId}/employee-statuses/${id}`,

  // ========================= FINAL-INSPECTION-ENTRY-CONTROLLER =========================
  createFinalInspectionEntry: "/api/final-inspection-entries",
  getFinalInspectionEntryById: (id: number | string) =>
    `/api/final-inspection-entries/${id}`,
  searchFinalInspectionEntries: "/api/final-inspection-entries",
  updateFinalInspectionEntry: (id: number | string) =>
    `/api/final-inspection-entries/${id}`,

  // ========================= FORGING-REJECTION-ENTRY-CONTROLLER =========================
  createForgingRejectionEntry: "/api/forging-rejection-entries",
  getForgingRejectionEntryById: (id: number | string) =>
    `/api/forging-rejection-entries/${id}`,
  searchForgingRejectionEntries: "/api/forging-rejection-entries",
  updateForgingRejectionEntry: (id: number | string) =>
    `/api/forging-rejection-entries/${id}`,

  // ========================= INSERT-PURCHASE-ENTRY-CONTROLLER =========================
  createInsertPurchaseEntry: "/api/insert-purchase-entries",
  getInsertPurchaseEntryById: (id: number | string) =>
    `/api/insert-purchase-entries/${id}`,
  searchInsertPurchaseEntries: "/api/insert-purchase-entries",
  updateInsertPurchaseEntry: (id: number | string) =>
    `/api/insert-purchase-entries/${id}`,

  // ========================= INSERT-USAGE-ENTRY-CONTROLLER =========================
  createInsertUsageEntry: "/api/insert-usage-entries",
  getInsertUsageEntryById: (id: number | string) =>
    `/api/insert-usage-entries/${id}`,
  searchInsertUsageEntries: "/api/insert-usage-entries",
  updateInsertUsageEntry: (id: number | string) =>
    `/api/insert-usage-entries/${id}`,

  // ========================= JOB-CHARGE-ENTRY-CONTROLLER =========================
  createJobChargeEntry: "/api/job-charge-entries",
  getJobChargeEntryById: (id: number | string) =>
    `/api/job-charge-entries/${id}`,
  searchJobChargeEntries: "/api/job-charge-entries",
  updateJobChargeEntry: (id: number | string) =>
    `/api/job-charge-entries/${id}`,

  // ========================= JOB-CONTROLLER =========================
  createJob: "/api/jobs",
  getJobById: (id: number | string) => `/api/jobs/${id}`,
  searchJobs: "/api/jobs",
  updateJob: (id: number | string) => `/api/jobs/${id}`,

  // ========================= JOB-OUTPUT-ENTRY-CONTROLLER =========================
  createJobOutputEntry: "/api/job-output-entries",
  getJobOutputEntryById: (id: number | string) =>
    `/api/job-output-entries/${id}`,
  searchJobOutputEntries: "/api/job-output-entries",
  updateJobOutputEntry: (id: number | string) =>
    `/api/job-output-entries/${id}`,

  // ========================= JOB-SETUP-CONTROLLER =========================
  createJobSetup: "/api/job-setups",
  getJobSetupById: (id: number | string) => `/api/job-setups/${id}`,
  searchJobSetups: "/api/job-setups",
  updateJobSetup: (id: number | string) => `/api/job-setups/${id}`,

  // ========================= JOB-SUB-GROUP-CONTROLLER =========================
  createJobSubGroup: "/api/job-sub-groups",
  getJobSubGroupById: (id: number | string) => `/api/job-sub-groups/${id}`,
  searchJobSubGroups: "/api/job-sub-groups",
  updateJobSubGroup: (id: number | string) => `/api/job-sub-groups/${id}`,

  // ========================= MACHINE-CONTROLLER =========================
  createMachine: "/api/machines",
  getMachineById: (id: number | string) => `/api/machines/${id}`,
  searchMachines: "/api/machines",
  updateMachine: (id: number | string) => `/api/machines/${id}`,

  // ========================= MACHINING-OPERATION-CONTROLLER =========================
  createMachiningOperation: "/api/machining/operations",
  getMachiningOperationById: (id: number | string) =>
    `/api/machining/operations/${id}`,
  searchMachiningOperations: "/api/machining/operations",
  updateMachiningOperation: (id: number | string) =>
    `/api/machining/operations/${id}`,

  // ========================= MACHINING-REWORK-ENTRY-CONTROLLER =========================
  createMachiningReworkEntry: "/api/machining-rework-entries",
  getMachiningReworkEntryById: (id: number | string) =>
    `/api/machining-rework-entries/${id}`,
  searchMachiningReworkEntries: "/api/machining-rework-entries",
  updateMachiningReworkEntry: (id: number | string) =>
    `/api/machining-rework-entries/${id}`,

  // ========================= MACHINING-SUMMARY-ENTRY-CONTROLLER =========================
  createMachiningSummaryEntry: "/api/machining-summary-entries",
  getMachiningSummaryEntryById: (id: number | string) =>
    `/api/machining-summary-entries/${id}`,
  searchMachiningSummaryEntries: "/api/machining-summary-entries",
  updateMachiningSummaryEntry: (id: number | string) =>
    `/api/machining-summary-entries/${id}`,

  // ========================= MENU-ROLE-PERMISSION-CONTROLLER =========================
  createMenuItem: "/api/menu-item",
  getMenuTreeForRole: (tenantId: number | string, roleId: number | string) =>
    `/api/menu-item/tenants/${tenantId}/menu-tree-role/roles/${roleId}`,
  getMyMenuTree: "/api/menu-item/menu-tree",
  updateMenuItem: (id: number | string) => `/api/menu-item/${id}`,
  updateRolePermissions: (tenantId: number | string, roleId: number | string) =>
    `/api/menu-item/tenants/${tenantId}/permissions/roles/${roleId}`,

  // ========================= OIL-USAGE-ENTRY-CONTROLLER =========================
  createOilUsageEntry: "/api/oil-usage-entries",
  getOilUsageEntryById: (id: number | string) => `/api/oil-usage-entries/${id}`,
  searchOilUsageEntries: "/api/oil-usage-entries",
  updateOilUsageEntry: (id: number | string) => `/api/oil-usage-entries/${id}`,

  // ========================= ROLE-CONTROLLER =========================
  createRole: (tenantId: number | string) => `/api/tenants/${tenantId}/roles`,
  getRole: (tenantId: number | string, roleId: number | string) =>
    `/api/tenants/${tenantId}/roles/${roleId}`,
  listRoles: (tenantId: number | string) => `/api/tenants/${tenantId}/roles`,
  updateRole: (tenantId: number | string, roleId: number | string) =>
    `/api/tenants/${tenantId}/roles/${roleId}`,

  // ========================= SHIFT-CONTROLLER =========================
  createShift: "/api/shifts",
  getShiftById: (id: number | string) => `/api/shifts/${id}`,
  searchShifts: "/api/shifts",
  updateShift: (id: number | string) => `/api/shifts/${id}`,

  // ========================= TENANT-CONTROLLER =========================
  createTenant: "/api/tenants",
  getTenantById: (id: number | string) => `/api/tenants/${id}`,
  listTenants: "/api/tenants",
  updateTenant: (id: number | string) => `/api/tenants/${id}`,

  // ========================= TOOLING-OPERATION-CONTROLLER =========================
  createToolingOperation: "/api/tooling/operations",
  getToolingOperationById: (id: number | string) =>
    `/api/tooling/operations/${id}`,
  searchToolingOperations: "/api/tooling/operations",
  updateToolingOperation: (id: number | string) =>
    `/api/tooling/operations/${id}`,

  // ========================= USER-ACCOUNT-CONTROLLER =========================
  getUser: (id: number | string) => `/api/users/${id}`,
  listUsers: "/api/users",
  updateUser: (id: number | string) => `/api/users/${id}`,

  // ========================= USER-ROLE-CONTROLLER =========================
  createUserRole: (tenantId: number | string) =>
    `/api/tenants/${tenantId}/user-roles`,
  listUserRoles: (tenantId: number | string) =>
    `/api/tenants/${tenantId}/user-roles`,
  updateUserRole: (tenantId: number | string, userRoleId: number | string) =>
    `/api/tenants/${tenantId}/user-roles/${userRoleId}`,

  // ========================= PACKING-ENTRY-CONTROLLER =========================
  createPackingEntry: "/api/packing-entries",
  getPackingEntryById: (id: number | string) => `/api/packing-entries/${id}`,
  searchPackingEntries: "/api/packing-entries/search",
  updatePackingEntry: (id: number | string) => `/api/packing-entries/${id}`,

  // ========================= JOB-DISPATCH-CONTROLLER =========================
  createJobDispatch: "/api/job-dispatches",
  getJobDispatchById: (id: number | string) => `/api/job-dispatches/${id}`,
  searchJobDispatches: "/api/job-dispatches",
  updateJobDispatch: (id: number | string) => `/api/job-dispatches/${id}`,
  getAvailableChallans: "/api/job-dispatches/available-challans",

  // Reports
  getShopSummary: "/api/reports/production/shop-summary",
  getHourlyMachinePerformance:
    "/api/reports/production/hourly-machine-performance",
  getMachineTrends: "/api/reports/trends/machine",
  getEmployeeTrends: "/api/reports/trends/employee",
  getOilSummary: "/api/reports/oils/summary",
  getInsertSummary: "/api/reports/inserts/summary",
  getPackingReport: "/api/reports/packing",

  // Production Cost Reports
  getProductionCostProduction: "/api/reports/production-cost/production",
  getProductionCostOilWater: "/api/reports/production-cost/oil-water",
  getProductionCostInsertUsage: "/api/reports/production-cost/insert-usage",
  getProductionCostInsertCostByJob:
    "/api/reports/production-cost/insert-cost-by-job",
};
