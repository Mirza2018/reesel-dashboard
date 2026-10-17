import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";

const loadAuthFromStorage = () => {
  try {
    if (typeof localStorage === "undefined") return { user: null, token: null };
    const token = localStorage.getItem("accessToken");
    if (!token) return { user: null, token: null };

    const decoded = jwtDecode(token);
    const { exp: _exp, iat: _iat, ...user } = decoded || {};
    return { user: user || null, token };
  } catch {
    return { user: null, token: null };
  }
};

const initialState = {
  user: null,
  token: null,
  collapsed: false,
  loading: false,
  otpEmail:null,
  resetToken:null,
  profile:null
};

export const authSlice = createSlice({
  name: "auth",
  initialState: { ...initialState, ...loadAuthFromStorage() },
  reducers: {
    storUserData: (state, action) => {
      state.user = action.payload;
    },
    storProfile: (state, action) => {
      state.profile = action.payload;
    },
    storToken: (state, action) => {
      state.token = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    isCollapsed: (state, action) => {
      state.collapsed = action.payload;
    },
    setResendOtpEmail:(state,action)=>{
      state.otpEmail = action.payload
    },
    setResetToken:(state,action)=>{
      state.resetToken = action.payload
    },
    logOut: (state) => {
      console.log("log")
      state.user = null;
      state.token = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },
  },
});

export const { storToken, storUserData, storProfile, setLoading, isCollapsed,setResetToken, setResendOtpEmail,logOut } =
  authSlice.actions;

export default authSlice.reducer;
