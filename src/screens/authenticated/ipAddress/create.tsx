import IpAddressForms from '@/src/forms/ipaddressForms'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function CreateIpAddress() {
  return (
    <AuthenticatedLayout>
        <IpAddressForms />
    </AuthenticatedLayout>
  )
}
