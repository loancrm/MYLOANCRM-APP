import CustomSubmitButton from '@/src/ui/customSubmitButton'
import UploadPreviewContainer from '@/src/ui/uploadPreviewContainer'
import React from 'react'
import { ScrollView, View } from 'react-native'
import { usePropriterBusinessVintage } from './hook'

export default function BusinessVintageForm({data,leadData,refresh}:any) {
 
    const {formik,selectFiles,loading} = usePropriterBusinessVintage(data,leadData,refresh)
    return (
            <View style={{ flex: 1 }}>
       <ScrollView
                 contentContainerStyle={{
                   padding: 10,
                   paddingBottom: 120, // 👈 ensures last field isn't hidden by keyboard
                 }}
                 keyboardShouldPersistTaps="handled"
                 showsVerticalScrollIndicator={false}
               >
                 <UploadPreviewContainer 
                            label='GST Certificate'
                            files={formik?.values?.selectedFiles?.['gstCertificate']?.links || []}
                            old={formik?.values?.selectedFiles?.['gstCertificate']?.uploadedFiles ||[]}
                            onUploadPress={() => selectFiles('gstCertificate', '*/*')}
                            onDelete={() => {
                                let selectedFiles:any = formik?.values?.selectedFiles
                
                                selectedFiles['gstCertificate'].links = []
                
                                formik.setFieldValue('selectedFiles',selectedFiles)
                                formik.setFieldTouched('selectedFiles',true)
                            }}
                
                           />

                          <UploadPreviewContainer 
                            label='Labour / Trade License'
                            files={formik?.values?.selectedFiles?.['labourTradeLicense']?.links || []}
                            old={formik?.values?.selectedFiles?.['labourTradeLicense']?.uploadedFiles ||[]}
                            onUploadPress={() => selectFiles('labourTradeLicense', '*/*')}
                            onDelete={() => {
                                let selectedFiles:any = formik?.values?.selectedFiles
                
                                selectedFiles['labourTradeLicense'].links = []
                
                                formik.setFieldValue('selectedFiles',selectedFiles)
                                formik.setFieldTouched('selectedFiles',true)
                            }}
                
                           />

                                      <UploadPreviewContainer 
                            label='VAT / TIN / TOT'
                            files={formik?.values?.selectedFiles?.['vatTinTot']?.links || []}
                            old={formik?.values?.selectedFiles?.['vatTinTot']?.uploadedFiles ||[]}
                            onUploadPress={() => selectFiles('vatTinTot', '*/*')}
                            onDelete={() => {
                                let selectedFiles:any = formik?.values?.selectedFiles
                
                                selectedFiles['vatTinTot'].links = []
                
                                formik.setFieldValue('selectedFiles',selectedFiles)
                                formik.setFieldTouched('selectedFiles',true)
                            }}
                
                           />

                              <UploadPreviewContainer 
                            label='MSME / UDYAM Certificate'
                            files={formik?.values?.selectedFiles?.['msmeUdyamCertificate']?.links || []}
                            old={formik?.values?.selectedFiles?.['msmeUdyamCertificate']?.uploadedFiles ||[]}
                            onUploadPress={() => selectFiles('msmeUdyamCertificate', '*/*')}
                            onDelete={() => {
                                let selectedFiles:any = formik?.values?.selectedFiles
                
                                selectedFiles['msmeUdyamCertificate'].links = []
                
                                formik.setFieldValue('selectedFiles',selectedFiles)
                                formik.setFieldTouched('selectedFiles',true)
                            }}
                
                           />

                            

                           <CustomSubmitButton
                           title='Save'
                           disabled={!formik?.isValid }
                           loading={loading}
                           onPress={() => formik?.handleSubmit()}
                           />
               </ScrollView>
    </View>
  )
}
