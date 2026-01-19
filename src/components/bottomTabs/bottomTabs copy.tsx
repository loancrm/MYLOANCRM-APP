import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, } from 'react-native';
import { BottomNavigation, Provider, Text } from 'react-native-paper';


function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home!</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings!</Text>
  </View>
  );
}

export default function BottomNavigationComponent() {
  const [index, setIndex] = useState(0);
  const navigation:any = useNavigation()

  const routes = [
    {index:0,  key: 'Home', title: 'Home', icon: 'home' }, 
    { index:2, key: 'Logins', title: 'Logins', icon: 'call-missed' },
    {index:3, key: 'Leads', title: 'Leads', icon: 'account-tie' },
    
    {index:4, key: 'Users', title: 'Users', icon: 'account-group' },
  ];


  return (
    <Provider >
    
      <BottomNavigation.Bar
        navigationState={{ index, routes }}
        onTabPress={({ route}:any) => {
            const key:any = route.key
            navigation.navigate(key)
            setIndex(route.index)
        
        }}
        renderIcon={({ route, color }:any) => (
          <MaterialCommunityIcons name={route.icon} size={24} color={color} />
        )}
        getLabelText={({ route }) => route.title}
      />
    </Provider>
  );
}