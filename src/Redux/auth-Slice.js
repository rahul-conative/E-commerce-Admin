import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiRequest } from "../_helpers/apiConfig";

/*
BACKEND ROUTES USED

POST /auth/register
POST /auth/register-otp
POST /auth/verify-registration
POST /auth/login
POST /auth/forgot-password
POST /auth/verify-otp
POST /auth/resend-otp
POST /auth/reset-password
POST /auth/change-password
POST /auth/refresh
*/

//
// ================================
// LOGIN
// ================================
//

export const adminLogin = createAsyncThunk(
  "auth/adminLogin",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/login",
        credentials
      );

      if (!response?.data) {
        throw new Error(response?.message || "Invalid credentials");
      }

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Login failed"
      );
    }
  }
);

//
// ================================
// REGISTER WITH OTP
// ================================
//

export const registerWithOtp = createAsyncThunk(
  "auth/registerWithOtp",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/register-otp",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Registration failed"
      );
    }
  }
);

//
// ================================
// VERIFY REGISTRATION
// ================================
//

export const verifyRegistration = createAsyncThunk(
  "auth/verifyRegistration",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/verify-registration",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Verification failed"
      );
    }
  }
);

//
// ================================
// FORGOT PASSWORD
// ================================
//

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/forgot-password",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Forgot password failed"
      );
    }
  }
);

//
// ================================
// VERIFY OTP
// ================================
//

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/verify-otp",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "OTP verification failed"
      );
    }
  }
);

//
// ================================
// RESEND OTP
// ================================
//

export const resendOtp = createAsyncThunk(
  "auth/resendOtp",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/resend-otp",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Resend OTP failed"
      );
    }
  }
);

//
// ================================
// RESET PASSWORD
// ================================
//

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/reset-password",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Reset password failed"
      );
    }
  }
);

//
// ================================
// CHANGE PASSWORD
// ================================
//

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/change-password",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Change password failed"
      );
    }
  }
);

//
// ================================
// REFRESH TOKEN
// ================================
//

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiRequest(
        "POST",
        "/auth/refresh",
        payload
      );

      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Refresh token failed"
      );
    }
  }
);

//
// ================================
// SLICE
// ================================
//

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    token: null,
    error: null,
    success: null,
    profileData: [],
  },

  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      state.success = null;

      localStorage.removeItem("EcomAdmin");
      localStorage.removeItem("accessToken");
      sessionStorage.removeItem("EcomAdmin");
    },

    clearAuthState(state) {
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },

  extraReducers: (builder) => {
    builder

      //
      // ================================
      // LOGIN
      // ================================
      //

      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.success = action.payload?.message || "Login successful";

        if (action?.payload?.data?.token) {
          localStorage.setItem(
            "accessToken",
            action.payload.data.token
          );
        }
      })

      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      //
      // ================================
      // FORGOT PASSWORD
      // ================================
      //

      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload?.message || "OTP sent successfully";
      })

      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      //
      // ================================
      // VERIFY OTP
      // ================================
      //

      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload?.message || "OTP verified successfully";
      })

      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      //
      // ================================
      // RESET PASSWORD
      // ================================
      //

      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload?.message || "Password reset successful";
      })

      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  logout,
  clearAuthState,
} = authSlice.actions;

export default authSlice.reducer;