import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useExsistingLoanPersonalLoan } from './hook';

export default function ExistingLoanFormPersonalLoan({data,refresh}:any) {

    const { formik,loading,dirty,setDirty,addExistingLoansRow,deleteExistingLoansRow} = useExsistingLoanPersonalLoan(data,refresh)
  
    const [editingValues, setEditingValues] = useState<any>({});
  
    const handleTextChange = (index: any, field: any, value: any) => {
      setEditingValues((prev: any) => ({
        ...prev,
        [`${index}-${field}`]: value,
      }));
    };
  
    const handleBlur = (index: any, field: any) => {
      formik.setFieldValue(`existingLoans.${index}.${field}`, editingValues[`${index}-${field}`]);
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
             {/* Add Button */}
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 }}>
                    <TouchableOpacity onPress={addExistingLoansRow}>
                      <Icon name="add-circle-outline" size={30} color="#000" />
                    </TouchableOpacity>
                  </View>

            {/* List Rows */}
                  {formik?.values?.existingLoans?.map((item: any, index: any) => (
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
                                      <TouchableOpacity onPress={() => deleteExistingLoansRow(index)}>
                                        <Icon name="delete" size={24} color="red" />
                                      </TouchableOpacity>
                                    </View>
                                  )}
                        <CustomInputField
            label="Bank Name"
            placeholder="Enter Bank Name"
            value={
              editingValues[`${index}-name`] ??
              formik.values.existingLoans[index]?.name
            }
            onChangeText={(value: any) => handleTextChange(index, 'name', value)}
            onBlur={() => handleBlur(index, 'name')}
            errorMessage={formik?.errors?.existingLoans?.[index]?.name}
          />
              <CustomInputField
            label="Loan Type "
            placeholder="Enter Loan Type "
            value={
              editingValues[`${index}-loanType`] ??
              formik.values.existingLoans[index]?.loanType
            }
            onChangeText={(value: any) => handleTextChange(index, 'loanType', value)}
            onBlur={() => handleBlur(index, 'loanType')}
            errorMessage={formik?.errors?.existingLoans?.[index]?.loanType}
          />

           <CustomInputField
            label="EMI Amount "
            placeholder="Enter EMI Amount "
            keyboardType='numeric'
            value={
              editingValues[`${index}-emiAmount`] ??
              formik.values.existingLoans[index]?.emiAmount
            }
            onChangeText={(value: any) => handleTextChange(index, 'emiAmount', value)}
            onBlur={() => handleBlur(index, 'emiAmount')}
            errorMessage={formik?.errors?.existingLoans?.[index]?.emiAmount}
          />

          <CustomDatePicker
                label="EMI Closing Date "
                initialDate={item?.emiClosingDate ? new Date(item.emiClosingDate) : null}
                placeholder="Select EMI Closing Date "
                onDateChange={(value: any) =>
                  formik.setFieldValue(`existingLoans.${index}.emiClosingDate`, value)
                }
                errorMessage={formik?.errors?.existingLoans?.[index]?.emiClosingDate}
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
