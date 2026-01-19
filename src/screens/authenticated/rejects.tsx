import AuthenticatedLayout from '@/src/layout/authLayout'
import RejectsList from '@/src/tables/rejects'
import React from 'react'

export default function RejectsListScreen() {
  return (
    <AuthenticatedLayout>
        <RejectsList />
    </AuthenticatedLayout>
  )
}
