import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./services/API";
import authReducer from "./features/auth/authSlice";
import userReducer from "./features/user/userSlice";
import appReducer from "./features/appSlice";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    app:appReducer,
    auth: authReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});
