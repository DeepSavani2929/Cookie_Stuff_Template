import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../components/cart/cartSlice.jsx";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
