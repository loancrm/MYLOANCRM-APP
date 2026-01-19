import AuthenticatedLayout from '@/src/layout/authLayout'
import DisbursalsTable from '@/src/tables/disbursals'
import React from 'react'

export default function Disbursalslist() {
  return (
    <AuthenticatedLayout>
        <DisbursalsTable />
    </AuthenticatedLayout>
  )
}
