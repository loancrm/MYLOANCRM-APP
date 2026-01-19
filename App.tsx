import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { loadToken } from './src/store/authActions';
import type { AppDispatch } from './src/store/store';
import { RootState, store } from './src/store/store';





// auth
import RegistrationScreen from './src/screens/auth/registration';
import LoginScreen from './src/screens/LoginScreen';

// authenticated 
// user

// callback

// lead 

//files

//bankers

//ipaddress

//credit evaluation\

// lead profile

// logins

import { ActivityIndicator, View } from 'react-native';
import AppDrawer from './src/layout/drawernav';
import GlobalSnackbar from './src/utills/snackBar';
import SafeAreaProviderWrapper from './src/components/SafeAreaProviderWrapper';

const Stack = createNativeStackNavigator();

function LoadingScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
} 

function AppStack() {
  return (
     <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* entire authenticated area is inside Drawer now */}
      <Stack.Screen name="AppDrawer" component={AppDrawer} />

      

     
     
      
      
  
      
    </Stack.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Registration" component={RegistrationScreen} />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  const dispatch: AppDispatch = useDispatch();
  const authState = useSelector((state: RootState) => state?.auth);
  const token = authState?.token ?? null;
  const loading = authState?.loading ?? true;

  useEffect(() => {
    dispatch(loadToken());
  }, [dispatch]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {token ? <AppStack key="app" /> : <AuthStack key="auth" />}
      <GlobalSnackbar />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProviderWrapper>
        <PaperProvider>
          <AppNavigator />
        </PaperProvider> 
      </SafeAreaProviderWrapper>
    </Provider>
  );
}
