import AuthenticatedLayout from '@/src/layout/authLayout'
import BankersList from '@/src/tables/bankers'
import React from 'react'

export default function ListBankers() {
  return (
    <AuthenticatedLayout>
    
        <BankersList />
    </AuthenticatedLayout>
  )
}
