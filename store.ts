import { configureStore } from "@reduxjs/toolkit";
import { staffSlice } from "./src/redux/api/StaffSlice";
import authSlice from './src/redux/authSlice';

const store = configureStore({
    reducer:{
         auth: authSlice,
        [staffSlice.reducerPath]:staffSlice.reducer
    } , 
    middleware:(getDefaultMiddlwares)=>
        getDefaultMiddlwares().concat(staffSlice.middleware)
})

export default store


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;