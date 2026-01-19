import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import React, { useState } from 'react'
import { View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { usePartnershipBv } from './hook'

export default function PartnerShipBvForm({data,leadData,refresh}:any) {
  
  const {formik,loading,dirty,setDirty} = usePartnershipBv(data,leadData,refresh)
   
    const [editingValues, setEditingValues] = useState<any>({});
  
    const handleTextChange = (index:any, field:any, value:any) => {
      setEditingValues((prev:any) => ({
        ...prev,
        [`${index}-${field}`]: value,
      }));
    };
  
    const handleBlur = (index:any, field:any) => {
      // Update formik state only on blur
      formik.setFieldValue(`firmPanCard.${index}.${field}`, editingValues[`${index}-${field}`]);
      setEditingValues((prev:any) => {
        const updated = { ...prev };
        delete updated[`${index}-${field}`];
        return updated;
      });
    };

  return (
     <KeyboardAwareScrollView
              style={{ flex: 1, backgroundColor: "#fff" }}
              contentContainerStyle={{ flexGrow: 1 }}
              enableOnAndroid
              keyboardShouldPersistTaps="handled"
              extraScrollHeight={50}
            >

                 {(formik?.values?.firmPanCard ?? []).map((item:any,index:any) => (
  <View key={index}>
    <CustomInputField
      label="Firm Pan Card"
      value={editingValues[`${index}-firmPan`] ?? item.firmPan}
      onChangeText={(value:any)=> handleTextChange(index,'firmPan',value)}
      onBlur={()=> handleBlur(index,'firmPan')}
      errorMessage={formik?.errors?.firmPanCard?.[index]?.firmPan}
    />

    <FileUploadFieldModified 
      label="Attachment"
      formik={formik}
      fileKey="firmPanCard"
      index={index}
      leadData={leadData}
      accTypes="*/*"
      setDirty={setDirty}
    />
  </View>
))}

{
    leadData?.businessEntity === 'partnership' &&
                 <FileUploadFieldModified 
                  label='Firm Registration Certificate'
                  formik={formik}
                  fileKey={'firmRegistrationCertificate'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />}

                {
                leadData?.businessEntity === 'llp' &&
                <FileUploadFieldModified 
                  label='Certificate of Incorporation'
                  formik={formik}
                  fileKey={'llpCertificateofIncorporation'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />}
 {
    leadData?.businessEntity === 'partnership' &&
    <FileUploadFieldModified 
                  label='Partnership Deed'
                  formik={formik}
                  fileKey={'partnershipDeed'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />}
{
    leadData?.businessEntity === 'llp' &&
<FileUploadFieldModified 
                  label='LLP Deed'
                  formik={formik}
                  fileKey={'llpDeed'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />
            }


<FileUploadFieldModified 
                  label='GST Certificate'
                  formik={formik}
                  fileKey={'firmGstCertificate'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

                  <FileUploadFieldModified 
                  label=' MSME / UDYAM Certificate'
                  formik={formik}
                  fileKey={'firmmsmeUdyamCertificate'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

     
  <CustomSubmitButton 
      title='Save'
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
            

        </KeyboardAwareScrollView>
  )
}
