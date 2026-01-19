import LeadFormsCredit from '@/src/forms/credit/leads/form'
import CreditLoanLeads from '@/src/forms/credit/loanLeads/form'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function CreditsForm({route}:any) {
    const {leadId,type} = route.params


    console.log('mytype');
    
  return (
        <AuthenticatedLayout>
   
   {
    type ?
<CreditLoanLeads 
    leadId={leadId}
    loanType={type}
    />
    :
    <LeadFormsCredit
    leadId={leadId}
    />
   }
    
    </AuthenticatedLayout>
  )
}
