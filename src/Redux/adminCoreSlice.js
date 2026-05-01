import { createSlice } from "@reduxjs/toolkit";
import { createApiThunkPrivate, createExtraReducersForThunk } from "../_helpers/ApiThunk";
import { ENDPOINTS } from "../_helpers/endpoints";

const initialState = {
  dashboardOverviewData: {},
  adminPaymentsData: {},
  adminPayoutsData: {},
  createAdminPayoutData: {},
  taxReportsData: {},
  createTaxInvoiceData: {},
  deliveryServiceabilityData: {},
  orderEwayBillData: {},
  createOrderEwayBillData: {},
  updateEwayBillStatusData: {},
  rbacModulesData: {},
  createRbacModuleData: {},
  updateRbacModuleData: {},
  deleteRbacModuleData: {},
  rbacPermissionsData: {},
  createRbacPermissionData: {},
  updateRbacPermissionData: {},
  rbacRolesData: {},
  createRbacRoleData: {},
  updateRbacRoleData: {},
  rolePermissionsData: {},
  updateRolePermissionsData: {},
  userPermissionsData: {},
  userEffectivePermissionsData: {},
  userRolesData: {},
  systemHealthData: {},
  systemQueuesData: {},
  pauseQueueData: {},
  resumeQueueData: {},
  deadLetterData: {},
  retryDeadLetterData: {},
  discardDeadLetterData: {},
};

export const getDashboardOverview = createApiThunkPrivate(
  "adminCore/getDashboardOverview",
  ENDPOINTS.dashboard.overview,
  "GET"
);

export const getAdminPayments = createApiThunkPrivate(
  "adminCore/getAdminPayments",
  ENDPOINTS.payments.admin,
  "GET"
);

export const getAdminPayouts = createApiThunkPrivate(
  "adminCore/getAdminPayouts",
  ENDPOINTS.payouts.admin,
  "GET"
);

export const createAdminPayout = createApiThunkPrivate(
  "adminCore/createAdminPayout",
  ENDPOINTS.payouts.admin,
  "POST"
);

export const getTaxReports = createApiThunkPrivate(
  "adminCore/getTaxReports",
  ENDPOINTS.tax.adminReports,
  "GET"
);

export const createTaxInvoice = createApiThunkPrivate(
  "adminCore/createTaxInvoice",
  (payload) => ENDPOINTS.tax.adminInvoice(payload.orderId),
  "POST"
);

export const getDeliveryServiceability = createApiThunkPrivate(
  "adminCore/getDeliveryServiceability",
  ENDPOINTS.delivery.serviceability,
  "GET"
);

export const getOrderEwayBill = createApiThunkPrivate(
  "adminCore/getOrderEwayBill",
  (payload) => ENDPOINTS.delivery.orderEwayBill(payload.orderId),
  "GET"
);

export const createOrderEwayBill = createApiThunkPrivate(
  "adminCore/createOrderEwayBill",
  (payload) => ENDPOINTS.delivery.orderEwayBill(payload.orderId),
  "POST"
);

export const updateEwayBillStatus = createApiThunkPrivate(
  "adminCore/updateEwayBillStatus",
  (payload) => ENDPOINTS.delivery.ewayBillStatus(payload.ewayBillId),
  "PATCH"
);

export const getRbacModules = createApiThunkPrivate("rbac/getModules", ENDPOINTS.rbac.modules, "GET");
export const createRbacModule = createApiThunkPrivate("rbac/createModule", ENDPOINTS.rbac.modules, "POST");
export const updateRbacModule = createApiThunkPrivate("rbac/updateModule", (payload) => ENDPOINTS.rbac.module(payload.moduleId), "PATCH");
export const deleteRbacModule = createApiThunkPrivate("rbac/deleteModule", (payload) => ENDPOINTS.rbac.module(payload.moduleId), "DELETE");
export const getRbacPermissions = createApiThunkPrivate("rbac/getPermissions", ENDPOINTS.rbac.permissions, "GET");
export const createRbacPermission = createApiThunkPrivate("rbac/createPermission", ENDPOINTS.rbac.permissions, "POST");
export const updateRbacPermission = createApiThunkPrivate("rbac/updatePermission", (payload) => ENDPOINTS.rbac.permission(payload.permissionId), "PATCH");
export const getRbacRoles = createApiThunkPrivate("rbac/getRoles", ENDPOINTS.rbac.roles, "GET");
export const createRbacRole = createApiThunkPrivate("rbac/createRole", ENDPOINTS.rbac.roles, "POST");
export const updateRbacRole = createApiThunkPrivate("rbac/updateRole", (payload) => ENDPOINTS.rbac.role(payload.roleId), "PATCH");
export const getRolePermissions = createApiThunkPrivate("rbac/getRolePermissions", (payload) => ENDPOINTS.rbac.rolePermissions(payload.roleId), "GET");
export const updateRolePermissionsBulk = createApiThunkPrivate("rbac/updateRolePermissionsBulk", (payload) => ENDPOINTS.rbac.rolePermissionsBulk(payload.roleId), "POST");
export const getUserPermissions = createApiThunkPrivate("rbac/getUserPermissions", (payload) => ENDPOINTS.rbac.userPermissions(payload.userId), "GET");
export const getUserEffectivePermissions = createApiThunkPrivate("rbac/getUserEffectivePermissions", (payload) => ENDPOINTS.rbac.userEffectivePermissions(payload.userId), "GET");
export const getUserRoles = createApiThunkPrivate("rbac/getUserRoles", (payload) => ENDPOINTS.rbac.userRoles(payload.userId), "GET");

export const getSystemHealth = createApiThunkPrivate("system/getHealth", ENDPOINTS.system.health, "GET");
export const getSystemQueues = createApiThunkPrivate("system/getQueues", ENDPOINTS.system.queues, "GET");
export const pauseSystemQueue = createApiThunkPrivate("system/pauseQueue", (payload) => ENDPOINTS.system.pauseQueue(payload.queueName), "POST");
export const resumeSystemQueue = createApiThunkPrivate("system/resumeQueue", (payload) => ENDPOINTS.system.resumeQueue(payload.queueName), "POST");
export const getDeadLetterEvents = createApiThunkPrivate("system/getDeadLetterEvents", ENDPOINTS.system.deadLetter, "GET");
export const retryDeadLetterEvent = createApiThunkPrivate("system/retryDeadLetterEvent", (payload) => ENDPOINTS.system.retryDeadLetter(payload.eventId), "POST");
export const discardDeadLetterEvent = createApiThunkPrivate("system/discardDeadLetterEvent", (payload) => ENDPOINTS.system.discardDeadLetter(payload.eventId), "POST");

const adminCoreSlice = createSlice({
  name: "adminCore",
  initialState,
  extraReducers: (builder) => {
    createExtraReducersForThunk(builder, getDashboardOverview, "dashboardOverviewData");
    createExtraReducersForThunk(builder, getAdminPayments, "adminPaymentsData");
    createExtraReducersForThunk(builder, getAdminPayouts, "adminPayoutsData");
    createExtraReducersForThunk(builder, createAdminPayout, "createAdminPayoutData");
    createExtraReducersForThunk(builder, getTaxReports, "taxReportsData");
    createExtraReducersForThunk(builder, createTaxInvoice, "createTaxInvoiceData");
    createExtraReducersForThunk(builder, getDeliveryServiceability, "deliveryServiceabilityData");
    createExtraReducersForThunk(builder, getOrderEwayBill, "orderEwayBillData");
    createExtraReducersForThunk(builder, createOrderEwayBill, "createOrderEwayBillData");
    createExtraReducersForThunk(builder, updateEwayBillStatus, "updateEwayBillStatusData");
    createExtraReducersForThunk(builder, getRbacModules, "rbacModulesData");
    createExtraReducersForThunk(builder, createRbacModule, "createRbacModuleData");
    createExtraReducersForThunk(builder, updateRbacModule, "updateRbacModuleData");
    createExtraReducersForThunk(builder, deleteRbacModule, "deleteRbacModuleData");
    createExtraReducersForThunk(builder, getRbacPermissions, "rbacPermissionsData");
    createExtraReducersForThunk(builder, createRbacPermission, "createRbacPermissionData");
    createExtraReducersForThunk(builder, updateRbacPermission, "updateRbacPermissionData");
    createExtraReducersForThunk(builder, getRbacRoles, "rbacRolesData");
    createExtraReducersForThunk(builder, createRbacRole, "createRbacRoleData");
    createExtraReducersForThunk(builder, updateRbacRole, "updateRbacRoleData");
    createExtraReducersForThunk(builder, getRolePermissions, "rolePermissionsData");
    createExtraReducersForThunk(builder, updateRolePermissionsBulk, "updateRolePermissionsData");
    createExtraReducersForThunk(builder, getUserPermissions, "userPermissionsData");
    createExtraReducersForThunk(builder, getUserEffectivePermissions, "userEffectivePermissionsData");
    createExtraReducersForThunk(builder, getUserRoles, "userRolesData");
    createExtraReducersForThunk(builder, getSystemHealth, "systemHealthData");
    createExtraReducersForThunk(builder, getSystemQueues, "systemQueuesData");
    createExtraReducersForThunk(builder, pauseSystemQueue, "pauseQueueData");
    createExtraReducersForThunk(builder, resumeSystemQueue, "resumeQueueData");
    createExtraReducersForThunk(builder, getDeadLetterEvents, "deadLetterData");
    createExtraReducersForThunk(builder, retryDeadLetterEvent, "retryDeadLetterData");
    createExtraReducersForThunk(builder, discardDeadLetterEvent, "discardDeadLetterData");
  },
});

export default adminCoreSlice.reducer;
