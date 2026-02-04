import {createNativeStackNavigator} from '@react-navigation/native-stack'
import Earnings from '../screens/EarningsScreen'
import Availability from '../screens/Availability'

const Stack = createNativeStackNavigator()

const HomeStack = ()=>{
    return <Stack.Navigator screenOptions={{
        headerShown:false
    }}>
        <Stack.Screen name='EarningsScreen' component={Earnings} />
        <Stack.Screen name='Availability' component={Availability} />
    </Stack.Navigator>
}

export default HomeStack