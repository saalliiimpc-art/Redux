import { configureStore } from "@reduxjs/toolkit";

// import counterReducer from "./counterSlice";
// import userReducer from "./userSlice";

// import registerReducer from "./RegisterSlice";
import 
const store=configureStore({
    reducer:{
        // Count:counterReducer,
        // user :userReducer,
        // Register:registerReducer
        cart:CartReducer
       
    }
})
export default store;

