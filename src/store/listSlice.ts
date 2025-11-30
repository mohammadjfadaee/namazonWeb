
import {createSlice,PayloadAction} from "@reduxjs/toolkit";


interface ListSate {
    items : string[]
}

const initialState : ListSate = {
    items : [],
}


export const listSlice = createSlice({
    name : "list",
    initialState,
    reducers:{
        addItem : (state,actions:PayloadAction<string>)=>{
            state.items.push(actions.payload)
        },

        setList : (state,actions:PayloadAction<string[]>)=>{
            state.items = actions.payload
        }
    }
})

export const {addItem,setList} = listSlice.actions;
export default listSlice.reducer;