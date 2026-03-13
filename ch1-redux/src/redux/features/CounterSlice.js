import { createSlice } from "@reduxjs/toolkit";

export const counterslice=createSlice({
    
    name:'counter',
    initialState:{
        value:0
    },
    reducers:{
        increment:(state)=>{
            state.value +=1
        },
        decriment:(state)=>{
            state.value -=1
        },
        incrimentByAmount:(state,actions)=>{
            state.value +=actions.payload
        },
    }
})

export const {increment , decriment,incrimentByAmount} = counterslice.actions

export default counterslice.reducer