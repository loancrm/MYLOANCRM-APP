import Breadcrumb from '@/src/layout/Breadcrumb'
import React from 'react'
import AuthenticatedLayout from '../../../layout/authLayout'
import PaginatedListView from '../../../tables/callbacksNew'

export default function CallBacklist({navigation}:any) {
  return (
    <AuthenticatedLayout>
       <Breadcrumb 
  title="Call Backs"
  onBack={() => navigation.goBack()}
/>
        <PaginatedListView
        navigation={navigation}
        />
    </AuthenticatedLayout>
  )
}
