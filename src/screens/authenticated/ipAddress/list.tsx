import AuthenticatedLayout from '@/src/layout/authLayout'
import IpaddressList from '@/src/tables/ipaddress'
import React from 'react'

export default function ListIpAddress() {
  return (
    <AuthenticatedLayout>
        <IpaddressList />
    </AuthenticatedLayout>
  )
}
