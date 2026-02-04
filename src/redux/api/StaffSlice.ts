import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../../context/AppContext";

export const staffSlice = createApi({
    reducerPath:"Staff", 
    baseQuery:fetchBaseQuery({
        baseUrl:BASE_URL , 
          prepareHeaders: (headers: any, { getState }: any) => {
            const token = (getState() as any).auth.token;
            console.log("this is auth token",  token)
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            headers.set("Content-Type", "application/json");
            return headers;
        }
    }) ,
    endpoints:(builder)=>({
        registerStaff:builder.mutation({
            query:(body)=>({
                url:'/api/doctor/auth/register' , 
                method:"PUT" , 
                body
            })
        }) , 
        getRoles:builder.query({
            query:()=>"/api/role/"
        })
    })
})

export const {useRegisterStaffMutation , useGetRolesQuery} = staffSlice