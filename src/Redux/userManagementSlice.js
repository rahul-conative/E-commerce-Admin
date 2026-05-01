import { createSlice } from '@reduxjs/toolkit';
import { createExtraReducersForThunk, createApiThunkPrivate } from '../_helpers/ApiThunk';
import { ENDPOINTS } from '../_helpers/endpoints';

const initialState = {
    getListData: {},
    enableDisableData: {},
    updatePasswordData: {},
    createData: {},
    updateData: {}, getAllModulePermissionData: {}, updateModulePermissionData: {},
    updatePasswordSellerData:{},
    changePasswordData:{},
    getUserListData:{},
    enableDisableUserData:{},
    updatePasswordUserData:{},
    getUserAddressListData:{},
    getListCategoryData:{},getAllUserListData:{},reviewSellerKycData:{}
    
}

export const getList = createApiThunkPrivate('getList', ENDPOINTS.adminAccess.subAdmins, 'GET', true)
export const enableDisable = createApiThunkPrivate('enableDisable', (payload) => ENDPOINTS.adminAccess.subAdminModules(payload?._id || payload?.userId || payload?.id), 'PATCH')
export const updatePassword = createApiThunkPrivate('updatePassword', '/admin-users/updatePassword', 'PUT')
export const create = createApiThunkPrivate('create', ENDPOINTS.adminAccess.subAdmins)
export const update = createApiThunkPrivate('update', (payload) => ENDPOINTS.adminAccess.subAdminModules(payload?._id || payload?.userId || payload?.id), 'PATCH')
export const getAllModulePermission = createApiThunkPrivate('getAllModulePermission', ENDPOINTS.rbac.modules, 'GET', true)
export const updateModulePermission = createApiThunkPrivate('updateModulePermission', (payload) => ENDPOINTS.adminAccess.subAdminModules(payload?._id || payload?.userId || payload?.id), 'PATCH')
export const getAllModulePermissionForUser = createApiThunkPrivate('getAllModulePermissionForUser', (payload) => ENDPOINTS.rbac.userEffectivePermissions(payload?._id || payload?.userId || payload?.id), 'GET', true)


//sellers//
export const getSellerList=createApiThunkPrivate('getSellerList',ENDPOINTS.sellers.vendors,'GET')
export const enableDisableSeller=createApiThunkPrivate('enableDisableSeller',(payload) => ENDPOINTS.sellers.vendorStatus(payload?.sellerId || payload?._id || payload?.id),'PATCH')
export const createSeller=createApiThunkPrivate('createSeller','/seller/create')
export const updateSeller=createApiThunkPrivate('updateSeller','/seller/update','PUT')
export const updatePasswordSeller = createApiThunkPrivate('updatePasswordSeller', '/seller/updatePassword', 'PUT')
export const reviewSellerKyc = createApiThunkPrivate('reviewSellerKyc', (payload) => ENDPOINTS.sellers.kycReview(payload?.sellerId || payload?._id || payload?.id), 'PATCH')
export const changePassword=createApiThunkPrivate('changePassword','/auth/changePassword','PUT')
///////////User///////
export const getUserList=createApiThunkPrivate('getUserList',ENDPOINTS.users.adminUsers,'GET')
export const enableDisableUser=createApiThunkPrivate('enableDisableUser',(payload) => ENDPOINTS.users.adminUser(payload?.userId || payload?._id || payload?.id),'PATCH')
export const updatePasswordUser=createApiThunkPrivate('updatePasswordUser',(payload) => ENDPOINTS.users.adminUser(payload?.userId || payload?._id || payload?.id),'PATCH')
//////////User Address////
export const getUserAddressList=createApiThunkPrivate('getUserAddressList','/address/getList','GET')
export const getListCategory=createApiThunkPrivate('getListCategory','/category/getList','GET')


export const getAllUserList=createApiThunkPrivate('getAllUserList',ENDPOINTS.users.adminUsers,'GET')





const countrySlice = createSlice({
    name: 'user',
    initialState,
    extraReducers: builder => {
        createExtraReducersForThunk(builder, getList, 'getListData')
        createExtraReducersForThunk(builder, enableDisable, 'enableDisableData')
        createExtraReducersForThunk(builder, updatePassword, 'updatePasswordData')
        createExtraReducersForThunk(builder, create, 'createData')
        createExtraReducersForThunk(builder, update, 'updateData')
        createExtraReducersForThunk(builder, getAllModulePermission, 'getAllModulePermissionData')
        createExtraReducersForThunk(builder, updateModulePermission, 'updateModulePermissionData')
        createExtraReducersForThunk(builder, getSellerList, 'getSellerListData')
        createExtraReducersForThunk(builder, enableDisableSeller, 'enableDisableSellerData')
        createExtraReducersForThunk(builder, createSeller, 'createSellerData')
        createExtraReducersForThunk(builder, updateSeller, 'updateSellerData')
        createExtraReducersForThunk(builder, getAllModulePermissionForUser, 'getAllModulePermissionForUserData')
        createExtraReducersForThunk(builder,updatePasswordSeller,'updatePasswordSellerData')
        createExtraReducersForThunk(builder,reviewSellerKyc,'reviewSellerKycData')
        createExtraReducersForThunk(builder,changePassword,'changePasswordData')
        /////User//////////
        createExtraReducersForThunk(builder, getUserList, 'getUserListData')
        createExtraReducersForThunk(builder, enableDisableUser, 'enableDisableUserData')
        createExtraReducersForThunk(builder, updatePasswordUser, 'updatePasswordUserData')
        ////User Address////
        createExtraReducersForThunk(builder,getUserAddressList,'getUserAddressListData')
        ////Category///////
        createExtraReducersForThunk(builder,getListCategory,'getListCategoryData')


        createExtraReducersForThunk(builder,getAllUserList,'getAllUserListData')


    }
})

export default countrySlice.reducer
