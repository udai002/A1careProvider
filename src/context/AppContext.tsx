import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import { clearAuthSession, getAuthSession, saveJWTToken } from "../utils/authSessionStorage";
import {useNavigation} from '@react-navigation/native'
import { useDispatch } from "react-redux";
import { setToken } from "../redux/authSlice";

interface AppContextType {
    staffDetails: any;
    authLoading: boolean;
    appLoading: boolean;
    error: any;
    sendOtp: (mobileNumber: string) => Promise<any>
    verifyOtp: (otpSessionId:string , mobileNumber:string , otp:string) => Promise<any> ;
    isLoggedIn:boolean;
}

interface AppContextProviderProps {
    children: React.ReactNode;
}

export const BASE_URL = 'http://192.168.1.7:3000'
const SESSION_NAME = "USER_SESSION"

const AppContext = createContext<AppContextType | null>(null)

export const AppContextProvider = ({children}:AppContextProviderProps) => {

    const navigation = useNavigation()
    
    const [appLoading, setApploading] = useState<boolean>(false)
    const [authLoading, setAuthLoading] = useState<boolean>(false)
    const [staffDetails, setStaffDetails] = useState<boolean>(false)
    const [error, setError] = useState<any>(null)
    const [isLoggedIn , setIsloggedin] = useState<boolean>(false)

    const dispatch = useDispatch()

    // getstaffDetails
    const getStaffDetails =  async ()=>{
        try{
            setApploading(true)
            const token = await getAuthSession()
            console.log('this is the token we are getting from auth session' , token.jwtToken)
            const response = await axios.get(`${BASE_URL}/api/doctor/auth/details` , {
                headers:{
                    Authorization:`Bearer ${token.jwtToken}`
                }
            })
            console.log('this is the response i am getting while loading the app', response);
            dispatch(setToken(token.jwtToken))
            setStaffDetails(response.data.data)
            setIsloggedin(true)
        }catch(error){
            console.log("Error in loading app"  , error);
            setError("Error in loading app")
            
        }finally{
            setApploading(false)
        }
    }


    useEffect(()=>{
        getStaffDetails()
        // clearAuthSession()
    } , [])

    //sendOtp
    const sendOtp = async (mobileNumber: string) => {
        try {
            setAuthLoading(true)
            const respones = await axios.post(`${BASE_URL}/api/doctor/auth/send-otp`, {
                mobileNumber: mobileNumber
            })

            console.log(respones)
            return respones.data
        } catch (error) {
            setError(error)
            console.log(error)
        } finally {
            setAuthLoading(false)
        }
    }

    // verifyOtp 
    const verifyOtp = async (otpSessionId:string , mobileNumber:string , otp:string)=>{
        try{
            console.log("this are the details from verify otp", otpSessionId , mobileNumber , otp)
            setAuthLoading(true)
            const response = await axios.post(`${BASE_URL}/api/doctor/auth/verify-otp` , {
                otpSessionId , 
                mobileNumber ,
                otp 
            })
            console.log("this is the token we are getting on verification of otp", response.data.data.token)
            if(response.data.data.token){
                saveJWTToken(response.data.data.token)
                dispatch(setToken(response.data.data.token))
                setIsloggedin(true)
                getStaffDetails()
                
            }
        }catch(error){
            setError(error)
            console.log("Error in verifying otp..." , error);
        }finally{
            setAuthLoading(false)
        }
    }



    return <AppContext.Provider value={{isLoggedIn , verifyOtp , appLoading, authLoading, error, sendOtp, staffDetails }}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = () => {
    const context = useContext(AppContext)
    if (!context) throw new Error("App context not found");
    return context
}