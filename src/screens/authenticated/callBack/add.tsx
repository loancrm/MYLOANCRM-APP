
import React from 'react'
import AuthenticatedLayout from '../../../layout/authLayout'
import CallBackForm from '../../../forms/callBack'

export default function AddCallBackScreen({route,navigation}:any) {
     const {loanType,callback} = route.params
  return (
    <AuthenticatedLayout>
        <CallBackForm
        
        navigation={navigation}
        loanType={loanType}
        callback={null}
        />
    </AuthenticatedLayout>
  )
} 
