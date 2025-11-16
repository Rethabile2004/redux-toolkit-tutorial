import { createSlice } from "@reduxjs/toolkit";
import cartItems from "../../cartItems";
const initialState = {
    total: 0,
    isLoading: true,
    cartItems: cartItems,
    amount: 0
}

const cartSlice = createSlice({
    name: 'cart',
    initialState
})

export default cartSlice.reducer;