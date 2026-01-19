import React from 'react'
import AuthenticatedLayout from '../../../layout/authLayout'
import CreateEditUser from '../../../forms/user'

export default function UserEdit({ route ,navigation}:any) {
  const { userId } = route.params;
    return (
    <AuthenticatedLayout>
          <CreateEditUser 
          navigation={navigation}
          userId={userId}
          />
    </AuthenticatedLayout>
  )
}
