import { createAsyncThunk, createSlice,createEntityAdapter } from "@reduxjs/toolkit";
import axios from "axios"




const usersAdapter=createEntityAdapter()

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
    initialState:usersAdapter.getInitialState({
        
        loading:false,
        error:null
    }),
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(RegUser.pending, (state)=>{
            state.loading =true;
            state.error =null;
        })
        builder.addCase(RegUser.fulfilled, (state, action)=>{
            state.loading=false;
            usersAdapter.addOne(state, action.payload)
        })
        builder.addCase(RegUser.rejected,(state ,action)=>{
            state.loading=false
            state.error =action.error.message;
        })
    }
})
export const { selectAll: selectAllUsers } =
    usersAdapter.getSelectors(
        (state) => state.Register
    );
export default registerSlice.reducer;