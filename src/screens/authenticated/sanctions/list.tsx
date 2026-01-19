import AuthenticatedLayout from '@/src/layout/authLayout'
import SanctionsTable from '@/src/tables/sanctions'
import React from 'react'

export default function SanctionsList() {
  return (
    <AuthenticatedLayout>
        <SanctionsTable />
    </AuthenticatedLayout>
  )
}
