import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosImage, axiosPrivate, axiosPublic } from "./axiosProvider";

const resolveEndpoint = (url, payload) =>
  typeof url === "function" ? url(payload) : url;

const splitPayload = (payload = {}) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { body: payload, params: payload };
  }

  return {
    body: payload.body || payload.data || payload,
    params: payload.params || payload.query || payload,
  };
};

const asLegacyData = (payload) => {
  if (!payload || !Object.prototype.hasOwnProperty.call(payload, "raw")) {
    return payload;
  }

  if (payload.legacyCompatible) return payload;

  const { data, meta, raw } = payload;
  let legacyData = data;

  if (Array.isArray(data)) {
    legacyData = {
      list: data,
      total: meta?.total ?? data.length,
      page: meta?.page,
      limit: meta?.limit,
    };
  } else if (data && typeof data === "object") {
    legacyData = {
      ...data,
      total: data.total ?? meta?.total,
      page: data.page ?? meta?.page,
      limit: data.limit ?? meta?.limit,
    };
  }

  return {
    ...payload,
    legacyCompatible: true,
    normalized: payload,
    data: legacyData,
    meta,
    raw,
  };
};

const createApiThunk = (axiosInstance) => {
  return (name, url, method = "POST", _legacyQueryFlag = false) => {
    return createAsyncThunk(name, async (payload, { rejectWithValue }) => {
      try {
        const lowerMethod = method.toLowerCase();
        const { body, params } = splitPayload(payload);
        const config = {
          method: lowerMethod,
          url: resolveEndpoint(url, payload),
        };

        if (lowerMethod === "get" || lowerMethod === "delete") {
          config.params = params;
        } else {
          config.data = body;
        }

        return asLegacyData(await axiosInstance(config));
      } catch (error) {
        const errorMessage =
          error?.response?.data?.error?.message ||
          error?.response?.data?.message ||
          error?.raw?.error?.message ||
          error?.message ||
          error?.raw?.message ||
          "Something went wrong!";
        return rejectWithValue(errorMessage);
      }
    });
  };
};

export const createApiThunkPublic = createApiThunk(axiosPublic);
export const createApiThunkPrivate = createApiThunk(axiosPrivate);
export const createApiThunkPrivateImage = createApiThunk(axiosImage);

export const createExtraReducersForThunk = (builder, thunkAction, sliceName) => {
  builder
    .addCase(thunkAction.pending, (state) => {
      state.loading = true;
      state.error = null;
      if (!state[sliceName]) {
        state[sliceName] = {};
      }
    })
    .addCase(thunkAction.fulfilled, (state, action) => {
      state.loading = false;
      if (!state[sliceName]) {
        state[sliceName] = {};
      }
      const compatiblePayload = asLegacyData(action?.payload || {});
      state[sliceName].data = compatiblePayload;
      state[sliceName].normalized = action?.payload || {};
    })
    .addCase(thunkAction.rejected, (state, action) => {
      state.loading = false;
      if (!state[sliceName]) {
        state[sliceName] = {};
      }
      state[sliceName].error =
        action?.payload || `Something went wrong while fetching ${sliceName} details.`;
    });
};

export const createCrudThunks = (resourceName, endpoints) => ({
  list: createApiThunkPrivate(`${resourceName}/list`, endpoints.list, "GET"),
  detail: endpoints.detail
    ? createApiThunkPrivate(`${resourceName}/detail`, (payload) => endpoints.detail(payload.id), "GET")
    : undefined,
  create: endpoints.create
    ? createApiThunkPrivate(`${resourceName}/create`, endpoints.create, "POST")
    : undefined,
  update: endpoints.update
    ? createApiThunkPrivate(`${resourceName}/update`, (payload) => endpoints.update(payload.id), "PATCH")
    : undefined,
  remove: endpoints.remove
    ? createApiThunkPrivate(`${resourceName}/remove`, (payload) => endpoints.remove(payload.id), "DELETE")
    : undefined,
});
