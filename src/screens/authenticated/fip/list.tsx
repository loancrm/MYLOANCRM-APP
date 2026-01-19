import AuthenticatedLayout from '@/src/layout/authLayout'
import FipTable from '@/src/tables/fip'
import React from 'react'

export default function FipListScreen({route}:any) {

    const {loanType} = route.params
  return (
    <AuthenticatedLayout>
        <FipTable />
    </AuthenticatedLayout>
  )
}
