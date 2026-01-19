import RevenueDetails from '@/src/forms/disbursals/revenue'
import AuthenticatedLayout from '@/src/layout/authLayout'
import React from 'react'

export default function RevenueDetailsScreen({route}:any) {
  const {leadId,loanType} = route.params
    return (
        <AuthenticatedLayout>
            <RevenueDetails
            leadId={leadId}
            loanType={loanType}
            />
        </AuthenticatedLayout>
  )
}
