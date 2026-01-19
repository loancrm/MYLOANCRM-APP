import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { usePersonalLoanOtherDetails } from './hook';

export default function OtherDetailsPersonalLoanForm({data,refresh}:any) {

    const {formik,loading,dirty,setDirty,addRow,deleteRow} = usePersonalLoanOtherDetails(data,refresh)
       const [editingValues, setEditingValues] = useState<any>({});
      
        const handleTextChange = (index: any, field: any, value: any) => {
          setEditingValues((prev: any) => ({
            ...prev,
            [`${index}-${field}`]: value,
          }));
        };
      
        const handleBlur = (index: any, field: any) => {
          formik.setFieldValue(`otherDocuments.${index}.${field}`, editingValues[`${index}-${field}`]);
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

                <UploadAndPreviewFiles
            label="Residence Proof"
            formik={formik}
            fileKey="residenceProof"
            index={null}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
           
          />


               {/* Add Button */}
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                   
                   <Text style={{fontSize:18,fontWeight:700}} >
                    Other Documents
                   </Text>
                    <TouchableOpacity onPress={addRow}>
                      <Icon name="add-circle-outline" size={30} color="#000" />
                    </TouchableOpacity>
                  </View>

            {/* List Rows */}
                  {formik?.values?.otherDocuments?.map((item: any, index: any) => (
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
                        <CustomInputField
            label="Document Name"
            placeholder="Enter Document Name"
            value={
              editingValues[`${index}-name`] ??
              formik.values.otherDocuments[index]?.name
            }
            onChangeText={(value: any) => handleTextChange(index, 'name', value)}
            onBlur={() => handleBlur(index, 'name')}
            errorMessage={formik?.errors?.otherDocuments?.[index]?.name}
          />

          
               <UploadAndPreviewFiles
            label="other Documents"
            formik={formik}
            fileKey="otherDocuments"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="otherDocuments"
           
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
