import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./features/user/store/userSlice";
import cartReducer from "./features/cart/store/cartSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
