import {createSlice} from "@reduxjs/toolkit";

const cardSlice=createSlice({
    name:"card",
    initialState:[],
    reducers:{
        Additem:(state,action)=>{
            state.push(action.payload)
        }
    }
})

export const {Additem} =cardSlice.actions;
export default cardSlice.reducer;