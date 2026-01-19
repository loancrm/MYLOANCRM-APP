import React from 'react'
import { View } from 'react-native'
import AuthenticatedLayout from '../../../layout/authLayout'
import CreateEditUser from '../../../forms/user'

export default function CreateUser({navigation}:any) {
  return (
       <AuthenticatedLayout title="Create User">
    <CreateEditUser navigation={navigation} />
    </AuthenticatedLayout>
  )
}
