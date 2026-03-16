import { createSlice } from "@reduxjs/toolkit";

const Cart = createSlice({
    name: "productCart,",
    

    initialState : {
        cartItems :[]
    },

    reducers : {
        addToCart :(state, action) => {
            const newData = action.payload;
            state.cartItems.push(newData);
        },

        removeFromCart : (state, action) => {
            const itemIndex = action.payload;
            state.cartItems = state.cartItems.filter((_,index) => index !== itemIndex
            )
        }
    }
})

export const {addToCart, removeFromCart} =Cart.actions;
export default Cart.reducer;