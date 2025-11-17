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
    initialState,
    reducers: {
        clearCart: (state) => {
            state.cartItems = []
        },
        removeItem: (state, action) => {
            const itemId = action.payload
            console.log(itemId);
            state.cartItems = state.cartItems.filter((item) => item.id !== itemId)
        },
        increaseAmount: (state, { payload }) => {
            const cartItem = state.cartItems.find((item) => item.id == payload.id)
            cartItem.amount = cartItem.amount + 1
        },
        decreaseAmount: (state, { payload }) => {
            const cartItem = state.cartItems.find((item) => item.id == payload.id)
            if (cartItem.amount === 1) {
                state.cartItems = state.cartItems.filter((item) => item.id !== cartItem.id)
                return
            }
            cartItem.amount = cartItem.amount - 1
        },
        calculateTotals: (state) => {
            let amount = 0;
            let total = 0;
            state.cartItems.forEach((item) => {
                amount += item.amount
                total += item.amount * item.price
            });
            state.amount=amount;
            state.total=total
        }
    }
})

export const { clearCart, removeItem, increaseAmount, decreaseAmount,calculateTotals } = cartSlice.actions
export default cartSlice.reducer;