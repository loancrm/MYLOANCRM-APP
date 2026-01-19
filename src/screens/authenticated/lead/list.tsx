import Breadcrumb from '@/src/layout/Breadcrumb'
import React from 'react'
import AuthenticatedLayout from '../../../layout/authLayout'
import LeadsList from '../../../tables/leads'

export default function LeadslistScreen({navigation}:any) {
  return (
    <AuthenticatedLayout>
        <Breadcrumb 
  title="Leads"
  onBack={() => navigation.goBack()}
/>
        <LeadsList
        navigation={navigation}
        />
    </AuthenticatedLayout>
  )
}
