import CRBankers from '@/src/forms/banker'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function CreateBanker() {
  return (
   <AuthenticatedLayout>
    <CRBankers />
   </AuthenticatedLayout>
  )
}
