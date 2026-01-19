import React from 'react'
import AuthenticatedLayout from '../../../layout/authLayout'
import { View } from 'react-native'
import CallBackForm from '../../../forms/callBack'

export default function CallBackEdit({route,navigation}:any) {
    const {loanType,callBackId} = route.params
  return (
    <AuthenticatedLayout>
         <CallBackForm
        navigation={navigation}
        loanType={loanType}
        callBackId={callBackId}
        />
    </AuthenticatedLayout>
  )
}

