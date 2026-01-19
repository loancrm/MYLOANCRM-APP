import IpAddressForms from '@/src/forms/ipaddressForms'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function UpdateIpAddress({route}:any) {
  const {ipAddressId } = route.params
  return (
     <AuthenticatedLayout>
    <IpAddressForms 
    ipAddressId={ipAddressId}
    />
    </AuthenticatedLayout>
  )
}
