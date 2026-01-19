import React from 'react'
import { Button } from 'react-native'
import { useUserDetails } from '../../hooks/useUserDetails'
import AuthenticatedLayout from '../../layout/authLayout'
import ProfileCard from './ProfileCard'


const UserDetails = React.memo( ({userId,navigation }:any) =>  {
    const {userById,userByIdError,userByIdLoading} = useUserDetails(userId)

  return (
    <AuthenticatedLayout>
      <Button
      title='Back' 
      onPress={() => {navigation.navigate('Users')} }   />
        <ProfileCard 
        user={userById}
        />
    </AuthenticatedLayout>
  )
})

export default UserDetails
