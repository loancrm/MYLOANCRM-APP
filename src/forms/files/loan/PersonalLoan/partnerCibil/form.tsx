import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { usePartnerCibil } from './hook';
export default function PartnerCibilform({data,refresh}:any) {
  
    const {formik,loading,dirty,setDirty,addRow,deleteRow} = usePartnerCibil(data,refresh)
const [editingValues, setEditingValues] = useState<any>({});
    
      const handleTextChange = (index: any, field: any, value: any) => {
        setEditingValues((prev: any) => ({
          ...prev,
          [`${index}-${field}`]: value,
        }));
      };
    
      const handleBlur = (index: any, field: any) => {
        formik.setFieldValue(`partnerCibil.${index}.${field}`, editingValues[`${index}-${field}`]);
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
                    <TouchableOpacity onPress={addRow}>
                      <Icon name="add-circle-outline" size={30} color="#000" />
                    </TouchableOpacity>
                  </View>

                       {formik?.values?.partnerCibil?.map((item: any, index: any) => (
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
                                          <View style={{flex:1,flexDirection:'row', alignItems:'center',justifyContent:'space-between'}} >
                                                <Text>Partner - {index + 1}</Text>
                                            {index !== 0 && (
                                                      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 6 }}>
                                                        <TouchableOpacity onPress={() => deleteRow(index)}>
                                                          <Icon name="delete" size={24} color="red" />
                                                        </TouchableOpacity>
                                                      </View>
                                                    )}
                                          </View>  

                         <CustomInputField
            label="Name"
            placeholder="Enter Name"
            value={
              editingValues[`${index}-name`] ??
              formik.values.partnerCibil[index]?.name
            }
            onChangeText={(value: any) => handleTextChange(index, 'name', value)}
            onBlur={() => handleBlur(index, 'name')}
            errorMessage={formik?.errors?.partnerCibil?.[index]?.name}
          />

                <CustomInputField
            label="Pan Number"
            placeholder="Enter Pan Number"
            value={
              editingValues[`${index}-panNumber`] ??
              formik.values.partnerCibil[index]?.panNumber
            }
            onChangeText={(value: any) => handleTextChange(index, 'panNumber', value)}
            onBlur={() => handleBlur(index, 'panNumber')}
            errorMessage={formik?.errors?.partnerCibil?.[index]?.panNumber}
          />

            <CustomInputField
            label="Aadhar Number"
            placeholder="Enter Aadhar Number"
            value={
              editingValues[`${index}-aadharNumber`] ??
              formik.values.partnerCibil[index]?.aadharNumber
            }
            onChangeText={(value: any) => handleTextChange(index, 'aadharNumber', value)}
            onBlur={() => handleBlur(index, 'aadharNumber')}
            errorMessage={formik?.errors?.partnerCibil?.[index]?.aadharNumber}
          />

          <CustomInputField
            label="Cibil Score"
            placeholder="Enter Cibil Score"
            value={
              editingValues[`${index}-cibilScore`] ??
              formik.values.partnerCibil[index]?.cibilScore
            }
            onChangeText={(value: any) => handleTextChange(index, 'cibilScore', value)}
            onBlur={() => handleBlur(index, 'cibilScore')}
            errorMessage={formik?.errors?.partnerCibil?.[index]?.cibilScore}
          />

          <UploadAndPreviewFiles
            label="PanCard"
            formik={formik}
            fileKey="partnerCibilReport"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="partnerCibil"
          />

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
