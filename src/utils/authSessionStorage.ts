import * as Keychain from "react-native-keychain";

const AUTH_SERVICE = "auth-session"

interface AuthSessionPayload {
    jwtToken:string
}

export const saveJWTToken = async (token:string) =>{
    await Keychain.setGenericPassword(
        "session" , 
        JSON.stringify({jwtToken:token}) , 
        {service:AUTH_SERVICE}
    )
}

export const getAuthSession = async ()=>{
    const creds = await Keychain.getGenericPassword({service:AUTH_SERVICE})
    return creds ? JSON.parse(creds.password):null
}

export const clearAuthSession = async ()=>{
    await Keychain.resetGenericPassword({service:AUTH_SERVICE})
}