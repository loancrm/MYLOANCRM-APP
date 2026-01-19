import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import React, { useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useFinance } from './hook';

export default function FinanceForm({data,refresh}:any) {
    const {formik,loading,dirty,setDirty} = useFinance(data,refresh)

      const [editingValues, setEditingValues] = useState<any>({});
    
      const handleTextChange = (index: any, field: any, value: any) => {
        setEditingValues((prev: any) => ({
          ...prev,
          [`${index}-${field}`]: value,
        }));
      };
    
      const handleBlur = (index: any, field: any) => {
        formik.setFieldValue(`financialReturns.${index}.${field}`, editingValues[`${index}-${field}`]);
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

               {formik?.values?.financialReturns?.map((item: any, index: any) => (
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
  
            {
                ['proprietorship','llp','partnership','privateLimited']?.includes(data?.businessEntity) &&
                <View>

                      <CustomInputField
            label="Assessment Year "
            placeholder="Enter Assessment Year "
            keyboardType='numeric'
            value={
              editingValues[`${index}-pastIncomeTax`] ??
              formik.values.financialReturns[index]?.pastIncomeTax
            }
            onChangeText={(value: any) => handleTextChange(index, 'pastIncomeTax', value)}
            onBlur={() => handleBlur(index, 'pastIncomeTax')}
            errorMessage={formik?.errors?.financialReturns?.[index]?.pastIncomeTax}
          />
            <UploadAndPreviewFiles
            label="Attachments"
            formik={formik}
            fileKey="pastIncomeReturns"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="financialReturns"
          />

           <CustomInputField
            label="Assessment Year "
            keyboardType='numeric'
            placeholder="Enter Assessment Year "
            value={
              editingValues[`${index}-presentIncomeTax`] ??
              formik.values.financialReturns[index]?.presentIncomeTax
            }
            onChangeText={(value: any) => handleTextChange(index, 'presentIncomeTax', value)}
            onBlur={() => handleBlur(index, 'presentIncomeTax')}
            errorMessage={formik?.errors?.financialReturns?.[index]?.presentIncomeTax}
          />
            </View>
           }

           <UploadAndPreviewFiles
            label="Attachments"
            formik={formik}
            fileKey="presentIncomeReturns"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="financialReturns"
          />

  {
                     ( data?.loanType == 'carLoan' && ['partnership'?.includes(data?.businessEntity)] ) &&
                        <UploadAndPreviewFiles
            label="Rc copy"
            formik={formik}
            fileKey="rcCopy"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
     
          />
                     }

                      {
                    data?.carType == 2 &&
                        <UploadAndPreviewFiles
            label="New Car Quotation File"
            formik={formik}
            fileKey="newCarQuotationFile"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
     
          />
                     }

                    </View>
                     ))}

                   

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
