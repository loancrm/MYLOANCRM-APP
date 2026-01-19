
import SanctionForm from '@/src/forms/sanctions/sanction'
import SanctionLoanForm from '@/src/forms/sanctions/sanctionsLoan'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function SanctionAddScreen({route}:any) {
    const {leadId,loanType} = route.params

  return (
    <AuthenticatedLayout>
      {
        loanType ?
        <SanctionLoanForm 
        leadId={leadId}
        loanType={loanType}
        />
        :
<SanctionForm 
        leadId={leadId}
        />
      }
        
    </AuthenticatedLayout>
  )
}
