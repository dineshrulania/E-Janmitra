import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isInitialized: false,
  status: false,
  userData: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {

    login: (state, action) => {
      state.status = true;
      state.userData = action.payload.userData;
    },

    logout: (state) => {
      state.status = false;
      state.userData = null;

      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
    },

    setInitialized: (state) => {
      state.isInitialized = true;
    }

  }
});

export const { login, logout, setInitialized } = authSlice.actions;

export default authSlice.reducer;