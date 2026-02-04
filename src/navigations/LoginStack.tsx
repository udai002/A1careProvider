import { View, Text } from 'react-native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import React from 'react'
import Login from '../screens/Login/Login'
import TabNavigation from './TabNavigation'
import HomeStack from './HomeStack'
import Register from '../screens/Login/Register'

const Stack = createNativeStackNavigator()

export default function LoginStack({intialRoute}:{intialRoute?:string}) {
  return (
    <Stack.Navigator initialRouteName={intialRoute ?? "Login"} screenOptions={{
        headerShown:false
    }}>
        <Stack.Screen name='Login' component={Login} />
        <Stack.Screen name='Register' component={Register} />
        <Stack.Screen name="Tabs" component={TabNavigation} />
        <Stack.Screen name='Main' component={HomeStack} />
    </Stack.Navigator>
  )
}