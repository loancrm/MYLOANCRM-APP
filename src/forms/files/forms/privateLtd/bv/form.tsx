import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import React, { useState } from 'react'
import { View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useBvPrivateLtd } from './hook'

export default function PrivateLtdBvForm({ data, leadData, refresh }: any) {

  const { formik, dirty, setDirty, loading } = useBvPrivateLtd(data, leadData, refresh)
  const [editingValues, setEditingValues] = useState<any>({})

  const handleTextChange = (index: any, field: any, value: any) => {
    setEditingValues((prev: any) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }))
  }

  const handleBlur = (index: any, field: any) => {
    formik.setFieldValue(`companyPan.${index}.${field}`, editingValues[`${index}-${field}`])

    setEditingValues((prev: any) => {
      const updated = { ...prev }
      delete updated[`${index}-${field}`]
      return updated
    })
  }

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >

      {/* SAFE MAP → NO CRASH */}
      {Array.isArray(formik.values.companyPan) &&
        formik.values.companyPan.map((item: any, index: any) => (
          <View key={item?.id || index} style={{ flex: 1 }}>

            <CustomInputField
              label="Company Pan Card"
              placeholder="Enter Company Pan Card"
              value={
                editingValues[`${index}-panNumber`] !== undefined
                  ? editingValues[`${index}-panNumber`]
                  : formik.values.companyPan[index]?.panNumber
              }
              onChangeText={(value: any) => handleTextChange(index, 'panNumber', value)}
              onBlur={() => handleBlur(index, 'panNumber')}
              errorMessage={formik?.errors?.companyPan?.[index]?.panNumber}
            />

            <FileUploadFieldModified
              label="Attachment"
              formik={formik}
              fileKey="companyPan"
              index={index}
              leadData={leadData}
              accTypes="*/*"
              setDirty={setDirty}
            />

          </View>
        ))}

      <FileUploadFieldModified
        label='Incorporation Certificate'
        formik={formik}
        fileKey='incorporationCertificate'
        index={null}
        leadData={leadData}
        accTypes='*/*'
        setDirty={setDirty}
      />

      <FileUploadFieldModified
        label='MOA and AOA'
        formik={formik}
        fileKey='moaandaoa'
        index={null}
        leadData={leadData}
        accTypes='*/*'
        setDirty={setDirty}
      />

      <FileUploadFieldModified
        label='GST Certificate'
        formik={formik}
        fileKey='companyGst'
        index={null}
        leadData={leadData}
        accTypes='*/*'
        setDirty={setDirty}
      />

      <FileUploadFieldModified
        label='MSME / Udyam Certificate'
        formik={formik}
        fileKey='companyMSMEUdyamCertificate'
        index={null}
        leadData={leadData}
        accTypes='*/*'
        setDirty={setDirty}
      />

      <FileUploadFieldModified
        label='Share Holding Pattern'
        formik={formik}
        fileKey='shareHoldingPattern'
        index={null}
        leadData={leadData}
        accTypes='*/*'
        setDirty={setDirty}
      />

      <CustomSubmitButton
        title='Save'
        disabled={ !formik?.isValid || (!formik?.dirty && !dirty) || loading}
        onPress={formik?.handleSubmit}
      />

    </KeyboardAwareScrollView>
  )
}
