
import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import UploadAndPreviewFiles from '@/src/ui/fileUploader3'
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker'
import React, { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { usePersonLoanCompanyDetails } from './hook'
export default function CompanyDetailsPersonalLoanForm({data,refresh}:any) {

    const { formik,loading,dirty,setDirty,addRow,deleteRow} = usePersonLoanCompanyDetails(data,refresh)


    console.log('testingdata',data);

      const [editingValues, setEditingValues] = useState<any>({});
    
      const handleTextChange = (index: any, field: any, value: any) => {
        setEditingValues((prev: any) => ({
          ...prev,
          [`${index}-${field}`]: value,
        }));
      };
    
      const handleBlur = (index: any, field: any) => {
        formik.setFieldValue(`paySlips.${index}.${field}`, editingValues[`${index}-${field}`]);
        setEditingValues((prev: any) => {
          const updated = { ...prev };
          delete updated[`${index}-${field}`];
          return updated;
        });
      };
    

  return (

      <KeyboardAwareScrollView
              style={{ flex: 1, backgroundColor: "#fff" }}
              contentContainerStyle={{ flexGrow: 1, padding: 10 }}
              enableOnAndroid
              keyboardShouldPersistTaps="handled"
              extraScrollHeight={50}
            >
           <CustomInputField
  label="Company Name"
  placeholder="Enter Company Name"
  name="companyName"
  value={formik.values.companyName}
  onChangeText={formik.handleChange('companyName')}   // ✅ this is correct
  onBlur={formik.handleBlur('companyName')}           // ✅ this is correct
  errorMessage={formik.errors.companyName}
/>


                                           <UploadAndPreviewFiles
            label="companyId"
            formik={formik}
            fileKey="companyId" 
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
          
          />

          {
            data?.loanType == 'carLoan' &&
                             <UploadAndPreviewFiles
            label="RC Copy"
            formik={formik}
            fileKey="rcCopy"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
          
          />
          }

          {/* Add Button */}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 }}>
                  <TouchableOpacity onPress={addRow}>
                    <Icon name="add-circle-outline" size={30} color="#000" />
                  </TouchableOpacity>
                </View>

                            {formik?.values?.paySlips?.map((item: any, index: any) => (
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
              <TouchableOpacity onPress={() => deleteRow(index)}>
                <Icon name="delete" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}

           <CustomDatePicker
                label="Date"
                initialDate={item?.date ? new Date(item.date) : null}
                placeholder="Select Date"
                onDateChange={(value: any) =>
                  formik.setFieldValue(`paySlips.${index}.date`, value)
                }
                errorMessage={formik?.errors?.paySlips?.[index]?.date}
              />

          <CustomInputField
            label="salary"
            placeholder="Enter salary"
            keyboardType='numeric'
            value={
              editingValues[`${index}-salary`] ??
              formik.values.paySlips[index]?.salary
            }
            onChangeText={(value: any) => handleTextChange(index, 'salary', value)}
            onBlur={() => handleBlur(index, 'salary')}
            errorMessage={formik?.errors?.paySlips?.[index]?.salary}
          />

              <UploadAndPreviewFiles
            label="Attachments"
            formik={formik}
            fileKey="paySlips"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="paySlips"
          />
                                    
                                  </View>))}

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
