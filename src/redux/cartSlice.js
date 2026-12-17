import { createSlice } from "@reduxjs/toolkit";


const CartSlice=createSlice({
    name:"cart",
    initialState:0,
    reducers:{
        increrment:((state)=>{
            return state + 1
        }),
        decrement:((state)=>{
            return state -1
        })
        
    }
})
export const {increrment,decrement}=CartSlice.actions
export default CartSlice.reducer