import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import LoginStack from './src/navigations/LoginStack';
import { AppContextProvider, useAppContext } from './src/context/AppContext';
import { COLORS } from './src/utils/COLORS';
import MainStack from './src/navigations/MainStack';
import { Provider } from 'react-redux';
import store from './store';

const RootNavigation= ()=>{
  const {staffDetails, isLoggedIn , appLoading} = useAppContext()

  if(appLoading){
    return <View style={{flexDirection:"row" , justifyContent:"center",  alignItems:"center" , gap:4 , flex:1}}>
      <ActivityIndicator color={COLORS.primary} size={24} />
      <Text>Getting ready for you...</Text>
    </View>
  }
  return <>
      {isLoggedIn? 
          staffDetails.isRegistered?<MainStack/>:<LoginStack intialRoute="Register"/>
      :<LoginStack/>}
  </>
}


function App() {
  return (
      <SafeAreaProvider>
        <NavigationContainer>
          <Provider store={store}>
          <AppContextProvider>
          <View style={styles.container}>
            <RootNavigation />
          </View>
          </AppContextProvider>
          </Provider>
        </NavigationContainer>
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default App;
