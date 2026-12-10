import { createSlice } from "@reduxjs/toolkit";


const userSlice=createSlice({
    name:"userData",
    initialState:[],
    reducers:{
        adduser : (state,action)=>{
            state.push(action.payload);
        }

    }
})
export const {adduser}=userSlice.actions

export default userSlice.reducer