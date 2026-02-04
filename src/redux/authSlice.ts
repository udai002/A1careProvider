import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: "",
    } ,
    reducers: {
        setToken: (state: { token: any; }, action: { payload: any; }) => {
            state.token = action.payload;
        },
        clearToken: (state: { token: string; }) => {
            state.token = "";
        },
    }
});

export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;