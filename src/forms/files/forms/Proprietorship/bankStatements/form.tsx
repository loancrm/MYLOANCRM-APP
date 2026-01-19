// PropriterBankStatements.tsx
import React, { memo, useCallback } from 'react'
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker'
import { usePropriterBankStatements } from './hook'

type AccountRowProps = {
  x: any
  index: number
  formik: any
  deleteRow: (i: number) => void
  leadData: any
  fileKey: string
  setDirty: (d: boolean) => void
  showSaveButton?: boolean
}

const AccountCard: React.FC<AccountRowProps> = ({
  x,
  index,
  formik,
  deleteRow,
  leadData,
  fileKey,
  setDirty,
  showSaveButton = false,
}) => {
  return (
    <View style={{ gap: 8, marginTop: 6, padding: 8, borderRadius: 8 }}>
      <CustomInputField
        label="Bank Name"
        placeholder="Enter Bank Name"
        value={x?.name}
        onChangeText={formik.handleChange(`${fileKey}.${index}.name`)}
        onBlur={formik.handleBlur(`${fileKey}.${index}.name`)}
        errorMessage={formik?.errors?.[fileKey]?.[index]?.name}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <CustomDatePicker
          label="From"
          initialDate={x?.from ? new Date(x.from) : null}
          placeholder="Select From Date"
          onDateChange={(value: any) =>
            formik.setFieldValue(`${fileKey}.${index}.from`, value)
          }
          errorMessage={formik?.errors?.[fileKey]?.[index]?.from}
        />

        <CustomDatePicker
          label="To"
          initialDate={x?.to ? new Date(x.to) : null}
          placeholder="Select To Date"
          onDateChange={(value: any) =>
            formik.setFieldValue(`${fileKey}.${index}.to`, value)
          }
          errorMessage={formik?.errors?.[fileKey]?.[index]?.to}
        />
      </View>

      <CustomInputField
        label="Password"
        placeholder="Enter Password"
        value={x?.password}
        onChangeText={formik.handleChange(`${fileKey}.${index}.password`)}
        onBlur={formik.handleBlur(`${fileKey}.${index}.password`)}
        errorMessage={formik?.errors?.[fileKey]?.[index]?.password}
      />

      <FileUploadFieldModified
        label="Attachments"
        formik={formik}
        fileKey={fileKey}
        index={index}
        leadData={leadData}
        accTypes={'*/*'}
        setDirty={setDirty}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8 }}>
      {
      index !== 0 &&  <CustomSubmitButton title="Delete" onPress={() => deleteRow(index)} />
      }  
      </View>
    </View>
  )
}

// memoize to avoid unnecessary re-renders
const MemoAccountCard = memo(AccountCard)

const OdCard: React.FC<AccountRowProps> = ({
  x,
  index,
  formik,
  deleteRow,
  leadData,
  fileKey,
  setDirty,
}) => {
  return (
    <View style={{ gap: 8, marginTop: 6, padding: 8, borderRadius: 8 }}>
      <CustomInputField
        label="Bank Name"
        placeholder="Enter Bank Name"
        value={x?.name}
        onChangeText={formik.handleChange(`${fileKey}.${index}.name`)}
        onBlur={formik.handleBlur(`${fileKey}.${index}.name`)}
        errorMessage={formik?.errors?.[fileKey]?.[index]?.name}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <CustomDatePicker
          label="From"
          initialDate={x?.from ? new Date(x.from) : null}
          placeholder="Select From Date"
          onDateChange={(value: any) =>
            formik.setFieldValue(`${fileKey}.${index}.from`, value)
          }
          errorMessage={formik?.errors?.[fileKey]?.[index]?.from}
        />

        <CustomDatePicker
          label="To"
          initialDate={x?.to ? new Date(x.to) : null}
          placeholder="Select To Date"
          onDateChange={(value: any) =>
            formik.setFieldValue(`${fileKey}.${index}.to`, value)
          }
          errorMessage={formik?.errors?.[fileKey]?.[index]?.to}
        />
      </View>

      <CustomInputField
        label="Password"
        placeholder="Enter Password"
        value={x?.password}
        onChangeText={formik.handleChange(`${fileKey}.${index}.password`)}
        onBlur={formik.handleBlur(`${fileKey}.${index}.password`)}
        errorMessage={formik?.errors?.[fileKey]?.[index]?.password}
      />

      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <FileUploadFieldModified
          label="Attachments"
          formik={formik}
          fileKey={fileKey}
          index={index}
          leadData={leadData}
          accTypes={'*/*'}
          setDirty={setDirty}
        />

        <FileUploadFieldModified
          label="OD Sanction Letter"
          formik={formik}
          fileKey={'odSactionLetter'}
          index={index}
          leadData={leadData}
          accTypes={'*/*'}
          setDirty={setDirty}
        />
      </View>

      <CustomInputField
        label="OD Limit"
        placeholder="Enter OD Limit"
        value={x?.odlimit}
        onChangeText={formik.handleChange(`odAccountStatements.${index}.odlimit`)}
        onBlur={formik.handleBlur(`odAccountStatements.${index}.odlimit`)}
        errorMessage={formik?.errors?.odAccountStatements?.[index]?.odlimit}
      />

    {
    
    index !== 0 &&<View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8 }}>
        <CustomSubmitButton title="Delete" onPress={() => deleteRow(index)} />
      </View>}
    </View>
  )
}

const MemoOdCard = memo(OdCard)

export default function PropriterBankStatements({ data, leadData, refresh }: any) {
  const {
    formik,
    addcurrentAccountStatementsRow,
    addodAccountStatementsRow,
    deletecurrentAccountStatementsRow,
    deleteodAccountStatementsRow,
    dirty,
    setDirty,
    loading
  } = usePropriterBankStatements(data, leadData, refresh)

  // wrap handlers so same function reference passes to children
  const onAddCurrent = useCallback(() => addcurrentAccountStatementsRow(), [addcurrentAccountStatementsRow])
  const onAddOd = useCallback(() => addodAccountStatementsRow(), [addodAccountStatementsRow])
  const onDeleteCurrent = useCallback((i: number) => deletecurrentAccountStatementsRow(i), [deletecurrentAccountStatementsRow])
  const onDeleteOd = useCallback((i: number) => deleteodAccountStatementsRow(i), [deleteodAccountStatementsRow])

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexDirection: 'column',
          gap: 14,
          padding: 10,
          paddingBottom: 200,
        }}
        enableOnAndroid
        extraScrollHeight={Platform.OS === 'ios' ? 100 : 120}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Current Accounts header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 16, fontWeight: '800' }}>Current Accounts</Text>
          <CustomSubmitButton title="+ " onPress={onAddCurrent} />
        </View>

        {formik?.values?.currentAccountStatements?.map((x: any, index: number) => (
          <MemoAccountCard
            key={`current-${index}`}
            x={x}
            index={index}
            formik={formik}
            deleteRow={onDeleteCurrent}
            leadData={leadData}
            fileKey={'currentAccountStatements'}
            setDirty={setDirty}
            showSaveButton={false}
          />
        ))}

        {/* OD Accounts header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 16, fontWeight: '800' }}>OD Accounts</Text>
          <CustomSubmitButton title="+ " onPress={onAddOd} />
        </View>

        {formik?.values?.odAccountStatements?.map((x: any, index: number) => (
          <MemoOdCard
            key={`od-${index}`}
            x={x}
            index={index}
            formik={formik}
            deleteRow={onDeleteOd}
            leadData={leadData}
            fileKey={'odAccountStatements'}
            setDirty={setDirty}
          />
        ))}

        
         <CustomSubmitButton 
      title='Save'
      buttonStyle={{marginTop:6}}
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
      </KeyboardAwareScrollView>
    </KeyboardAvoidingView>
  )
}
