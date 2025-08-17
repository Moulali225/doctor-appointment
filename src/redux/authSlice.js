import { createSlice } from "@reduxjs/toolkit";

// 🔹 Initial state
const initialState = {
  user: null,             // user data store chestundi { uid, email, role, name }
  isAuthenticated: false, // user login ayyada ani store chestundi
  loading: false,         // login/register process lo loading spinner kosam
};

const authSlice = createSlice({
  name: "auth",           // slice peru
  initialState,           // default state
  reducers: {             // state update cheyadaniki functions
    loginStart: (state) => {
      state.loading = true; // login start ayte loading true avthundi
    },
    loginSuccess: (state, action) => {
      state.user = action.payload;   // payload lo manam user info pass chestam
      state.isAuthenticated = true;  // login ayyaka true avthundi
      state.loading = false;         // loading stop
    },
    loginFailure: (state) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;             // user null avthadu
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

// 🔹 Reducers export
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
