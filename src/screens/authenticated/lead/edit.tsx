import React from 'react'
import LeadForm from '../../../forms/lead/createLeadForm'
import CreateLoanLeadForm from '../../../forms/lead/createLoanLeadFormNew'
import AuthenticatedLayout from '../../../layout/authLayout'

export default function LeadEdit({route,navigation}:any) {
 const {loanType,leadId,from} = route.params

 console.log('lllp',loanType,leadId);
 

  return ( 
    <AuthenticatedLayout>

      {
        (! loanType ||  loanType == 'businessLoan') ?  
<LeadForm
                
                leadId={leadId}
                from={from}
                />
                :
                 <CreateLoanLeadForm 
                       
                          loanType={loanType}
                      leadId={leadId}
                      from={from}
                       />  

      }
        
    </AuthenticatedLayout>
  )
}
