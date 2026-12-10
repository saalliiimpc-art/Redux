import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./counterSlice";
import userReducer from "./userSlice";
const store=configureStore({
    reducer:{
        Count:counterReducer,
        user :userReducer
    }
})
export default store;