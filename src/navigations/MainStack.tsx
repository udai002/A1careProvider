import { View, Text } from 'react-native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import React from 'react'
import Login from '../screens/Login/Login'
import TabNavigation from './TabNavigation'
import HomeStack from './HomeStack'
import Register from '../screens/Login/Register'

const Stack = createNativeStackNavigator()

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{
        headerShown:false
    }}>
        <Stack.Screen name="Tabs" component={TabNavigation} />
        <Stack.Screen name='Main' component={HomeStack} />
    </Stack.Navigator>
  )
}