import CustomSubmitButton from '@/src/ui/customSubmitButton'
import UploadAndPreviewFiles from '@/src/ui/fileUploader3'
import React from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useSales } from './hook'

export default function SalesForm({data,refresh}:any) {
    const {formik,dirty,setDirty,loading} = useSales(data,refresh)


  return (
     <KeyboardAwareScrollView
          style={{ flex: 1, backgroundColor: "#fff" ,}}
          contentContainerStyle={{ flexGrow: 1, padding: 10 }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={50}
        >
             <UploadAndPreviewFiles
            label="Sale Deed"
            formik={formik}
            fileKey="saleDeed"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
         
          />

             <UploadAndPreviewFiles
            label="Sale Agreement"
            formik={formik}
            fileKey="saleAgreement"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
         
          />

             <CustomSubmitButton
        title="Save"
        disabled={
          formik?.isSubmitting ||
          !formik?.isValid ||
          (!formik?.dirty && !dirty) ||
          loading
        }
        onPress={() => formik?.handleSubmit()}
      />
        </KeyboardAwareScrollView>
  )
}
