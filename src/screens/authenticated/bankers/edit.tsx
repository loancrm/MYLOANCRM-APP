import CRBankers from '@/src/forms/banker'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function EditBanker({route}:any) {
       const {bankersId} = route.params
  return (
   <AuthenticatedLayout>
    <CRBankers 
    bankersId={bankersId}
    />
   </AuthenticatedLayout>
  )
}
