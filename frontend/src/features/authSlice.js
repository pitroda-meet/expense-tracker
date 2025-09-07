import { createSlice } from "@reduxjs/toolkit";
import { signup, login, logout } from "./authService";

const initialState = {
  isAuthenticated: JSON.parse(localStorage.getItem("auth"))?.isAuthenticated || false,
  user: JSON.parse(localStorage.getItem("auth"))?.user || null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart(state) {
      state.loading = true;
      state.error = null;
    },
    authSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload || null;
      localStorage.setItem("auth", JSON.stringify({ isAuthenticated: true, user: state.user }));
    },
    authFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logoutSuccess(state) {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem("auth");
    },
  },
});

export const { authStart, authSuccess, authFailure, logoutSuccess } = authSlice.actions;

export const userSignup = (userData) => async (dispatch) => {
  dispatch(authStart());
  try {
    const response = await signup(userData);
    if (response.data.success) {
      dispatch(authSuccess({ username: userData.username }));
    } else {
      dispatch(authFailure(response.data.error));
    }
  } catch (err) {
    dispatch(authFailure(err.message));
  }
};

export const userLogin = (userData) => async (dispatch) => {
  dispatch(authStart());
  try {
    const response = await login(userData);
    if (response.data.success) {
      dispatch(authSuccess({ username: userData.username }));
    } else {
      dispatch(authFailure(response.data.error));
    }
  } catch (err) {
    dispatch(authFailure(err.message));
  }
};

export const userLogout = () => async (dispatch) => {
  await logout();
  dispatch(logoutSuccess());
};

export default authSlice.reducer;
