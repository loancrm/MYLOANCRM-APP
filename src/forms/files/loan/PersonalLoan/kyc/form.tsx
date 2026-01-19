import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import UploadAndPreviewFiles from '@/src/ui/fileUploader3'
import React from 'react'
import { Text, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { usePersonalLoanKyc } from './hook'

export default function KycpersonalLoanForm({data,id,refresh}:any) {

  const {formik,loading,dirty,setDirty} = usePersonalLoanKyc(data,id,refresh)

  console.log('myid',id);
  console.log('leadId',data?.leadId);
  
  

  return (
     <KeyboardAwareScrollView
              style={{ flex: 1, backgroundColor: "#fff" }}
              contentContainerStyle={{ flexGrow: 1 }}
              enableOnAndroid
              keyboardShouldPersistTaps="handled"
              extraScrollHeight={50}
            >

              <View style={{flex:1,flexDirection:'column',gap:6}} >
              <Text style={{fontSize:14,fontWeight:700}} >KYC Details</Text>
              <View style={{flex:1,flexDirection:'column',gap:4}} >
               <CustomInputField
              label={`Applicant Name `}
              placeholder="Enter Applicant Name "
              name='contactPerson'
              value={formik?.values?.contactPerson}
              onChangeText={formik.handleChange('contactPerson')}
              onBlur={formik.handleBlur('contactPerson')}
              errorMessage={formik?.errors?.contactPerson}
            />

               <CustomInputField
              label={`PAN Number `}
              placeholder="Enter PAN Number "
     
              name='panNumber'
              value={formik?.values?.panNumber}
              onChangeText={formik.handleChange('panNumber')}
              onBlur={formik.handleBlur('panNumber')}
              errorMessage={formik?.errors?.panNumber}
            />

             <CustomInputField
              label={`Aadhaar Number`}
              placeholder="Enter Aadhaar Number"
              name='aadharNumber'
              keyboardType="numeric"
              value={formik?.values?.aadharNumber}
              onChangeText={formik.handleChange('aadharNumber')}
              onBlur={formik.handleBlur('aadharNumber')}
              errorMessage={formik?.errors?.aadharNumber}
            />

            <UploadAndPreviewFiles 
            
               label='Pan Card '
    formik={formik}
    fileKey={'panCard'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

              <UploadAndPreviewFiles 
            
               label='Aadhar Card'
    formik={formik}
    fileKey={'aadharCard'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

  <UploadAndPreviewFiles 
            
               label='Person Photo'
    formik={formik}
    fileKey={'photo'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

              <UploadAndPreviewFiles 
            
               label='Voter Id'
    formik={formik}
    fileKey={'voterId'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />
              </View>
              </View>
                <View style={{flex:1,flexDirection:'column',gap:6}} >
              <Text style={{fontSize:14,fontWeight:700}} >Co Applicant KYC Details</Text>
              <View style={{flex:1,flexDirection:'column',gap:4}} >
               <CustomInputField
              label={`Co-Applicant Name `}
              placeholder="Enter Co-Applicant Name "
              name='coApplicantName'
              value={formik?.values?.coApplicantName}
              onChangeText={formik.handleChange('coApplicantName')}
              onBlur={formik.handleBlur('coApplicantName')}
              errorMessage={formik?.errors?.coApplicantName}
            />

               <CustomInputField
              label={`Co-Applicant Relation `}
              placeholder="Enter Co-Applicant Relation"
              name='coApplicantRelation'
              value={formik?.values?.coApplicantRelation}
              onChangeText={formik.handleChange('coApplicantRelation')}
              onBlur={formik.handleBlur('coApplicantRelation')}
              errorMessage={formik?.errors?.coApplicantRelation}
            />

            
            <UploadAndPreviewFiles 
            
               label='Pan Card '
    formik={formik}
    fileKey={'coApplicantPancard'}
    index={null}
   
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

              <UploadAndPreviewFiles 
            
               label='Aadhar Card'
    formik={formik}
    fileKey={'coApplicantAadharcard'}
    index={null}
    keyboardType="numeric"
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

  <UploadAndPreviewFiles 
            
               label='Person Photo'
    formik={formik}
    fileKey={'coApplicantPhoto'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />

              <UploadAndPreviewFiles 
            
               label='Voter Id'
    formik={formik}
    fileKey={'coApplicantVoterId'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />
              </View>
              </View>

               <CustomSubmitButton 
      title='Save'
      loading={loading}
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
        </KeyboardAwareScrollView>
  )
}
