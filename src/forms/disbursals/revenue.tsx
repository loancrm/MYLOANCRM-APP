import { clearDisbState, getDisbursed, putRevenue } from '@/src/features/disbursals/slice'
import { getAllBanks, getLeadData } from '@/src/features/logins/slice'
import { showSnackbar } from '@/src/features/snackBar/slice'
import { useAppDispatch, useAppSelector } from '@/src/hooks/hook'
import Breadcrumb from '@/src/layout/Breadcrumb'
import { RootState } from '@/src/store/store'
import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import { useNavigation } from '@react-navigation/native'
import { useFormik } from 'formik'
import React, { useEffect, useMemo, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

export default function RevenueDetails({ leadId }: any) {
  const dispatch = useAppDispatch()
  
  const { banksDataLoading, leadData, leadDataLoading } = useAppSelector(
    (state: RootState) => state.logins
  )
  const {updateDisbursal,updateDisbursalLoading,updateDisbursalError, disbursed, disbursedLoading } = useAppSelector(
    (state: RootState) => state?.disb
  )
  const [dirty, setDirty] = useState(false)

  const loading = useMemo(() => {
    return disbursedLoading || banksDataLoading || leadDataLoading || updateDisbursalLoading
  }, [disbursedLoading, banksDataLoading, leadDataLoading,updateDisbursalLoading])

  useEffect(() => {
    dispatch(getAllBanks())
    dispatch(getLeadData(leadId))
    dispatch(getDisbursed(leadId))
    dispatch(clearDisbState())
  }, [])

  useEffect(() => {

    if (updateDisbursal?.result) {
      dispatch(showSnackbar({message:'saved...',type:'success'}))
      dispatch(clearDisbState())
       dispatch(getLeadData(leadId))
    dispatch(getDisbursed(leadId))
    }
    if (updateDisbursalError) {
       dispatch(showSnackbar({message:updateDisbursalError,type:'error'}))
      dispatch(clearDisbState())
     
    }

  },[updateDisbursal,updateDisbursalError])

  const defaultValues = useMemo(() => {
    if (Array.isArray(disbursed) && disbursed?.length > 0) {
      return {
        disbursalDetails: disbursed?.map((x: any) => ({
          ...x,
          id: x?.id,
          payoutValue: x?.payoutValue || '',
          revenueValue: x?.revenueValue || '',
        })),
      }
    }
    return {
      disbursalDetails: [
        {
          id: '',
          payoutValue: '',
          revenueValue: '',
        },
      ],
    }
  }, [disbursed])

  const formik:any = useFormik({
    initialValues: defaultValues,
    enableReinitialize:true,
    onSubmit: (values: any) => {

      const reqData = values?.disbursalDetails?.map((x:any) => ({
        id:x?.id,
         payoutValue: x?.payoutValue || '',
          revenueValue: x?.revenueValue || '',
      }))

      console.log('reqdata',reqData);
      

      dispatch(putRevenue({id:leadId,data:reqData}))
     },
  })


  console.log('disbursed',disbursed);
  

  const lead = useMemo(() => {
    return Array.isArray(leadData) && leadData?.length > 0 ? leadData[0] : {}
  }, [leadData])

  const navigation:any = useNavigation()

  return (
   <View style={{flex:1}} >

     <Breadcrumb 
      title="Revenue Details"
      onBack={() => navigation.navigate('DisbursalsList')}
      />

    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.container}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
      <View style={{ flex: 1 }}>
        {formik?.values?.disbursalDetails?.map((x: any, index: any) => (
          <View key={index} style={styles.card}>
           

            <View style={styles.row}>
              <Text style={styles.label}>Business Name:</Text>
              <Text style={styles.value}>{x?.businessName || '-'}</Text>
            </View>

        

            <View style={styles.row}>
              <Text style={styles.label}>Surrogate:</Text>
              <Text style={styles.value}>{x?.program || '-'}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Lender:</Text>
              <Text style={styles.value}>{x?.bankName || '-'}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Process Code:</Text>
              <Text style={styles.value}>{x?.processCode || '-'}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Product Type:</Text>
              <Text style={styles.value}>{x?.productType || '-'}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Disbursed Amount:</Text>
              <Text style={styles.value}>{x?.disbursedAmount || '-'}</Text>
            </View>

<CustomInputField
          label="Bank Payout (%)"
         keyboardType={'numeric'}
         value={formik?.values?.disbursalDetails?.[index]?.payoutValue ? formik?.values?.disbursalDetails?.[index]?.payoutValue?.toString() : ''}
          onChangeText={(value:any) => {

            
         let   revenueValue =
      (formik?.values?.disbursalDetails[index]?.sanctionedAmount * (value || 0)) / 100;

           formik.setFieldValue(`disbursalDetails.${index}.payoutValue`,value)

           formik.setFieldValue(`disbursalDetails.${index}.revenueValue`,revenueValue)

          }}
         onBlur={formik.handleBlur(`disbursalDetails.${index}.payoutValue`)}
errorMessage={formik?.errors?.disbursalDetails?.[index]?.payoutValue}
placeholder="Enter Business Payout"
          />
            

            <View style={styles.row}>
              <Text style={styles.label}>Revenue:</Text>
              <Text style={styles.value}>{x?.revenueValue || '-'}</Text>
            </View>

           

        

        
          </View>
        ))}
      </View>

     
    </KeyboardAwareScrollView>
     <CustomSubmitButton
        title="Save"
        onPress={() => formik.handleSubmit()}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#222',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },

  value: {
    fontSize: 14,
    color: '#000',
  },

  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },
})
