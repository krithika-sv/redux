import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "Wishlist",
    initialState: [],
    reducers: {
        //add to wishlist
        addToWishList: (state, action) => {
            // const exists = state.find((item) => item.id === action.payload.id);
            // if (!exists) {
            //     state.push(action.payload);
            // }
            state.push(action.payload)
        },
        //remove from Wishlist

        removeFromWishList: (state, action) => {
            return state.filter((item) => item.id != action.payload)
        }
    }
})

export const { addToWishList, removeFromWishList } = wishlistSlice.actions
export default wishlistSlice.reducer