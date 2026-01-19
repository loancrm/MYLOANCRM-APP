import React from 'react'
import LeadForm from '../../../forms/lead/createLeadForm'
import CreateLoanLeadForm from '../../../forms/lead/createLoanLeadFormNew'
import AuthenticatedLayout from '../../../layout/authLayout'

export default function AddLeadScreen({route,navigation}:any) {
   const {loanType,leadId} = route.params

   console.log('addleadscrren',loanType,leadId);
   

  return (
    <AuthenticatedLayout>

      {
       ( loanType == 'businessLoan' || !loanType) ? 
  <LeadForm
  leadId={leadId}
  />
        :
        <CreateLoanLeadForm 
        leadId={leadId}
        loanType={loanType}
        
        /> 
      }
      
    </AuthenticatedLayout>
  )
}