import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import UploadAndPreviewFiles from '@/src/ui/fileUploader3'
import React, { useState } from 'react'
import { Text, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useCibilPersonalLoan } from './hook'

export default function PerSonalLoanCibilForm({data,refresh}:any) {

    const {formik,loading,dirty,setDirty} = useCibilPersonalLoan(data,refresh)


     const [editingValues, setEditingValues] = useState<any>({});
            
              const handleTextChange = (index:any, field:any, value:any) => {
                setEditingValues((prev:any) => ({
                  ...prev,
                  [`${index}-${field}`]: value,
                }));
              };
        
               const handleBlur = (index:any, field:any) => {
            // Update formik state only on blur
            formik.setFieldValue(`coApplicantCibil.${index}.${field}`, editingValues[`${index}-${field}`]);
            setEditingValues((prev:any) => {
              const updated = { ...prev };
              delete updated[`${index}-${field}`];
              return updated;
            });
          };

          console.log('errormsgs',formik?.errors);
          

  return (
       <KeyboardAwareScrollView
                  style={{ flex: 1, backgroundColor: "#fff" }}
                  contentContainerStyle={{ flexGrow: 1 }}
                  enableOnAndroid
                  keyboardShouldPersistTaps="handled"
                  extraScrollHeight={50}
                >
 <View style={{flex:1,flexDirection:'column',gap:6}} >
              <Text style={{fontSize:14,fontWeight:700}} >Proprietor Details</Text>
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
              value={formik?.values?.aadharNumber}
              onChangeText={formik.handleChange('aadharNumber')}
              onBlur={formik.handleBlur('aadharNumber')}
              errorMessage={formik?.errors?.aadharNumber}
            />

             <CustomInputField
              label={`Cibil Score`}
              keyboardType='numeric'
              placeholder="Enter Cibil Score"
              name='cibilScore'
              value={formik?.values?.cibilScore}
              onChangeText={formik.handleChange('cibilScore')}
              onBlur={formik.handleBlur('cibilScore')}
              errorMessage={formik?.errors?.cibilScore}
            />

              <UploadAndPreviewFiles 
            
               label='Cibil Report'
    formik={formik}
    fileKey={'cibilReport'}
    index={null}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
            />
                </View>
             </View>


              <View style={{flex:1,flexDirection:'column',gap:6}} >
              <Text style={{fontSize:14,fontWeight:700}} >Co-Applicant Details</Text>
              {
                formik?.values?.coApplicantCibil?.map((item: any, index: any) => (
                        <View key={item.id || index} style={{ flex: 1,
                 borderWidth: 1,
                    borderStyle: "dotted",
                    borderColor: "#212121",
                    padding:4,
                    borderRadius:6,
                    marginTop:4,
                    marginBottom: index == 0 || index == (formik?.values?.directorCibil?.length - 1) ?4:0
                
                         }}>

                        <CustomInputField
  label={`Co-Applicant Name`}
  placeholder="Enter Co-Applicant Name"
  value={
    editingValues[`${index}-name`] !== undefined
      ? editingValues[`${index}-name`]
      : formik.values.coApplicantCibil[index]?.name
  }
  onChangeText={(value:any) => handleTextChange(index, 'name', value)}
  onBlur={() => handleBlur(index, 'name')}
  errorMessage={
    formik?.errors?.coApplicantCibil?.[index]?.name
  }
/>     


                            <CustomInputField
  label={`Co-Applicant Relation`}
  placeholder="Enter Co-Applicant Relation"
  value={
    editingValues[`${index}-panNumber`] !== undefined
      ? editingValues[`${index}-panNumber`]
      : formik.values.coApplicantCibil[index]?.panNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'panNumber', value)}
  onBlur={() => handleBlur(index, 'panNumber')}
  errorMessage={
    formik?.errors?.coApplicantCibil?.[index]?.panNumber
  }
/>  

                            <CustomInputField
  label={`Co-Applicant Aadhar Number`}
  placeholder="Enter Co-Applicant Aadhar Number"
  value={
    editingValues[`${index}-aadharNumber`] !== undefined
      ? editingValues[`${index}-aadharNumber`]
      : formik.values.coApplicantCibil[index]?.aadharNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'aadharNumber', value)}
  onBlur={() => handleBlur(index, 'aadharNumber')}
  errorMessage={
    formik?.errors?.coApplicantCibil?.[index]?.aadharNumber
  }
/> 

                          <CustomInputField
  label={`Co-Applicant Mobile Number `}
  placeholder="Enter Co-Applicant Mobile Number"
  keyboardType='numeric'
  value={
    editingValues[`${index}-mobileNumber`] !== undefined
      ? editingValues[`${index}-mobileNumber`]
      : formik.values.coApplicantCibil[index]?.mobileNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'mobileNumber', value)}
  onBlur={() => handleBlur(index, 'mobileNumber')}
  errorMessage={
    formik?.errors?.coApplicantCibil?.[index]?.mobileNumber
  }
/> 

                          <CustomInputField
  label={`Co-Applicant cibilScore `}
  placeholder="Enter Co-Applicant cibilScore"
  keyboardType='numeric'
  value={
    editingValues[`${index}-cibilScore`] !== undefined
      ? editingValues[`${index}-cibilScore`]
      : formik.values.coApplicantCibil[index]?.cibilScore
  }
  onChangeText={(value:any) => handleTextChange(index, 'cibilScore', value)}
  onBlur={() => handleBlur(index, 'cibilScore')}
  errorMessage={
    formik?.errors?.coApplicantCibil?.[index]?.cibilScore
  }
/>

 <UploadAndPreviewFiles 
            
               label='Cibil Report'
    formik={formik}
    fileKey={'coApplicantCibilReport'}
    index={index}
    leadData={data}
    accTypes={'*/*'}
  setDirty={setDirty}
  mainkey={'coApplicantCibil'}
            />


</View>
       ))

              }

              </View>


                 <CustomSubmitButton 
      title='Save'
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
                    
                    </KeyboardAwareScrollView>
  )
}
