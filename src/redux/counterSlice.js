import {  createSlice } from "@reduxjs/toolkit"


const CounterSlice=createSlice({
    name:"count",
    initialState:0,
    reducers:{
        increrment:((state)=>{
            return state +1
        }),
        decrement:((state)=>{
            return state -1
        }),
        reset:(()=>{
            return 0
        })
    }
})

export const{count,increrment,decrement,reset}=CounterSlice.actions
export default CounterSlice.reducer