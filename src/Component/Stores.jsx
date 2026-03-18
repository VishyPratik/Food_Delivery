import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./CreateSlice"
const store = configureStore({
    reducer: {
        cart:cartSlice
    }
})

export default store;