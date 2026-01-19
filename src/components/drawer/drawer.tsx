import React, { useState } from 'react';
import { View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function CustomDrawerContent() {
  const navigation:any = useNavigation();
  const [active, setActive] = useState('home');

  return (
    <View style={{ flex: 1 }}>
      <Drawer.Section title="Menu">
        <Drawer.Item
          label="Home"
          active={active === 'home'}
          onPress={() => {
            setActive('home');
            navigation.navigate('Home');
          }}
        />
        <Drawer.Item
          label="Users"
          active={active === 'users'}
          onPress={() => {
            setActive('users');
            navigation.navigate('Users');
          }}
        />
        {/* Add more items as needed */}
      </Drawer.Section>
    </View>
  );
}
