import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useBankStatementsPersonalLoan } from './hook';

export default function PersonalLoanBankstatementsForm({ data, refresh }: any) {
  const {
    formik,
    loading,
    addBankStatementsRow,
    deleteBankStatementsRow,
    saveBankStatementsSection,
    dirty,
    setDirty,
  } = useBankStatementsPersonalLoan(data, refresh);

  const [editingValues, setEditingValues] = useState<any>({});

  const handleTextChange = (index: any, field: any, value: any) => {
    setEditingValues((prev: any) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }));
  };

  const handleBlur = (index: any, field: any) => {
    formik.setFieldValue(`bankStatements.${index}.${field}`, editingValues[`${index}-${field}`]);
    setEditingValues((prev: any) => {
      const updated = { ...prev };
      delete updated[`${index}-${field}`];
      return updated;
    });
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" ,}}
      contentContainerStyle={{ flexGrow: 1, padding: 10 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >

      {/* Add Button */}
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 }}>
        <TouchableOpacity onPress={addBankStatementsRow}>
          <Icon name="add-circle-outline" size={30} color="#000" />
        </TouchableOpacity>
      </View>

      {/* List Rows */}
      {formik?.values?.bankStatements?.map((item: any, index: any) => (
        <View
          key={index}
          style={{
            borderWidth: 1,
            borderStyle: "dotted",
            borderColor: "#212121",
            borderRadius: 8,
            padding: 10,
            marginBottom: 12,
            backgroundColor: "#fafafa",

          }}
        >

          {/* Delete Button */}
          {index !== 0 && (
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 6 }}>
              <TouchableOpacity onPress={() => deleteBankStatementsRow(index)}>
                <Icon name="delete" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}

          {/* Bank Name */}
          <CustomInputField
            label="Bank Name"
            placeholder="Enter Bank Name"
            value={
              editingValues[`${index}-name`] ??
              formik.values.bankStatements[index]?.name
            }
            onChangeText={(value: any) => handleTextChange(index, 'name', value)}
            onBlur={() => handleBlur(index, 'name')}
            errorMessage={formik?.errors?.bankStatements?.[index]?.name}
          />

          {/* Account Type */}
          <CustomInputField
            label="Account Type"
            placeholder="Enter Account Type"
            value={
              editingValues[`${index}-accountType`] ??
              formik.values.bankStatements[index]?.accountType
            }
            onChangeText={(value: any) => handleTextChange(index, 'accountType', value)}
            onBlur={() => handleBlur(index, 'accountType')}
            errorMessage={formik?.errors?.bankStatements?.[index]?.accountType}
          />

          {/* Row: From / To Dates */}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
            <View style={{ flex: 1 }}>
              <CustomDatePicker
                label="From"
                initialDate={item?.from ? new Date(item.from) : null}
                placeholder="Select From Date"
                onDateChange={(value: any) =>
                  formik.setFieldValue(`bankStatements.${index}.from`, value)
                }
                errorMessage={formik?.errors?.bankStatements?.[index]?.from}
              />
            </View>

            <View style={{ flex: 1 }}>
              <CustomDatePicker
                label="To"
                initialDate={item?.to ? new Date(item.to) : null}
                placeholder="Select To Date"
                onDateChange={(value: any) =>
                  formik.setFieldValue(`bankStatements.${index}.to`, value)
                }
                errorMessage={formik?.errors?.bankStatements?.[index]?.to}
              />
            </View>
          </View>

          {/* Attachments */}
          <UploadAndPreviewFiles
            label="Attachments"
            formik={formik}
            fileKey="bankStatements"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="bankStatements"
          />

        </View>
      ))}

      {/* Save Button */}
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
  );
}
