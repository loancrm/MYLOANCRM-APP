import AuthenticatedLayout from '@/src/layout/authLayout'
import CreditEvaluationList from '@/src/tables/creditEvaluation'
import React from 'react'

export default function CreditListScreen() {
  return (
    <AuthenticatedLayout>
        <CreditEvaluationList />
    </AuthenticatedLayout>
  )
}
