import Fipform from '@/src/forms/fip/form'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function FipAddScreen({route}:any) {
  
    const {leadId,loanType} = route.params

    return (

        <AuthenticatedLayout>
            <Fipform 
            leadId={leadId}
            loanType={loanType}
            />
        </AuthenticatedLayout>
  )
}
