import LeadDetailsCard from '@/src/components/leads/preview';
import AuthenticatedLayout from '@/src/layout/authLayout';
import React from 'react';

export default function LeadDetailsScreen({route}:any) {
    const {leadId,loanType} = route.params

    console.log('curretroute',route.params);
    

  return (
    <AuthenticatedLayout>
        <LeadDetailsCard
        leadId={leadId}
        loanType={loanType}
        />
    </AuthenticatedLayout>
  )
}
