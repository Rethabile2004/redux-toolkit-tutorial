import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./feature/cart/cartSlice";
import modalSlice from "./feature/modal/modalSlice";
export const store = configureStore({
    reducer: {
        cart: cartSlice,
        modal: modalSlice
    }
})