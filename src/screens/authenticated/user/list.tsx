import React from 'react'
import UsersList from '../../../tables/users'
import AuthenticatedLayout from '../../../layout/authLayout'
import { Button, StyleSheet, View } from 'react-native'

export default function UserlistScreen({navigation}:any) {
  return (
    <AuthenticatedLayout>
        

  <UsersList
    navigation={navigation}
    />
        
   
  
    </AuthenticatedLayout>
  )
}


const styles = StyleSheet.create({
  container:{
    display:'flex',
    flexDirection:"column",
    padding:2
  }
})