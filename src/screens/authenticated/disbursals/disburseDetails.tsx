import Disbursalsdetails from '@/src/forms/disbursals/details'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function DisburseDetails({route}:any) {

    const {leadId,loanType} = route.params 

  return (
   <AuthenticatedLayout>
    <Disbursalsdetails 
    leadId={leadId}
    loanType={loanType}
    />
   </AuthenticatedLayout>
  )
}
