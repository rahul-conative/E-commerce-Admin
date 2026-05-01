import { createSlice } from "@reduxjs/toolkit";
import { createApiThunkPrivate, createExtraReducersForThunk } from "../_helpers/ApiThunk";
import { ENDPOINTS } from "../_helpers/endpoints";

const initialState = {
  listSubAdminsData: {},
  createSubAdminData: {},
  updateSubAdminModulesData: {},
};

export const listSellerSubAdmins = createApiThunkPrivate(
  "sellerSubAdmins/listSellerSubAdmins",
  ENDPOINTS.adminAccess.subAdmins,
  "GET"
);

export const createSellerSubAdmin = createApiThunkPrivate(
  "sellerSubAdmins/createSellerSubAdmin",
  ENDPOINTS.adminAccess.subAdmins,
  "POST"
);

export const updateSellerSubAdminModules = createApiThunkPrivate(
  "sellerSubAdmins/updateSellerSubAdminModules",
  (payload) => ENDPOINTS.adminAccess.subAdminModules(payload?.userId || payload?.id || payload?._id),
  "PATCH"
);

const sellerSubAdminsSlice = createSlice({
  name: "sellerSubAdmins",
  initialState,
  extraReducers: (builder) => {
    createExtraReducersForThunk(builder, listSellerSubAdmins, "listSubAdminsData");
    createExtraReducersForThunk(builder, createSellerSubAdmin, "createSubAdminData");
    createExtraReducersForThunk(
      builder,
      updateSellerSubAdminModules,
      "updateSubAdminModulesData"
    );
  },
});

export default sellerSubAdminsSlice.reducer;
