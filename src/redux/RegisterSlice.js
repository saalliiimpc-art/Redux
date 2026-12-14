import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export const RegUser=createAsyncThunk(
    "users/RegUser",
    async (userData)=>{
        const response=await axios.post(
            "http://localhost:3000/users",
            userData
        )
        return response.data;
    }
)

const registerSlice=createSlice({
    name:"register",
    initialState:{
        users:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(RegUser.pending, (state)=>{
            state.loading =true;
        })
        builder.addCase(RegUser.fulfilled, (state, action)=>{
            state.loading=false;
            state.users.push(action.payload)
        })
        builder.addCase(RegUser.rejected,(state ,action)=>{
            state.loading=false
            state.error =action.error.message;
        })
    }
})

export default registerSlice.reducer;