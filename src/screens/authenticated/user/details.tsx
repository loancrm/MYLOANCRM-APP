import React from 'react';
import { View, Text } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import UserDetails from '../../../components/user/userDetails';

type RootStackParamList = {
  User: { userId: string }
};

type Props = StackScreenProps<RootStackParamList, 'User'>;

const UserDetailsScreen: React.FC<any> = React.memo( ({ route ,navigation}:any) => {
  const { userId } = route.params;
 
return (
    <UserDetails
    userId={userId}
    navigation={navigation}
    />
)
})

export default UserDetailsScreen