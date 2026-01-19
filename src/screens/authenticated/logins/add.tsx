import LoginsBusinessForm from '@/src/forms/logins/form'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function LoginsAddScreen({route}:any) {
const {leadId,loanType} = route.params
  return (
    <AuthenticatedLayout>
        <LoginsBusinessForm 
        leadId={leadId}
        loanType={loanType}
        />
    </AuthenticatedLayout>
  )
}
