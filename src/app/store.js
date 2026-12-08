import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import menuReducer from "../features/menu/menuSlice.js";
import orderReducer from "../features/order/orderSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    menu: menuReducer,
    order: orderReducer,
  },
});

export default store;
