import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadAndPreviewFiles from '@/src/ui/fileUploader3';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { usePartnerKyc } from './hook';
export default function PartnerKycform({data,refresh}:any) {

    const {formik,loading,dirty,setDirty,addRow,deleteRow} = usePartnerKyc(data,refresh)

    const [editingValues, setEditingValues] = useState<any>({});
    
      const handleTextChange = (index: any, field: any, value: any) => {
        setEditingValues((prev: any) => ({
          ...prev,
          [`${index}-${field}`]: value,
        }));
      };
    
      const handleBlur = (index: any, field: any) => {
        formik.setFieldValue(`partnerKycs.${index}.${field}`, editingValues[`${index}-${field}`]);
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

               {/* List Rows */}
                    {formik?.values?.partnerKycs?.map((item: any, index: any) => (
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
              formik.values.partnerKycs[index]?.name
            }
            onChangeText={(value: any) => handleTextChange(index, 'name', value)}
            onBlur={() => handleBlur(index, 'name')}
            errorMessage={formik?.errors?.partnerKycs?.[index]?.name}
          />

                  <CustomInputField
            label="Pan Number"
            placeholder="Enter Pan Number"
            value={
              editingValues[`${index}-panNumber`] ??
              formik.values.partnerKycs[index]?.panNumber
            }
            onChangeText={(value: any) => handleTextChange(index, 'panNumber', value)}
            onBlur={() => handleBlur(index, 'panNumber')}
            errorMessage={formik?.errors?.partnerKycs?.[index]?.panNumber}
          />

               <CustomInputField
            label="Aadhar Number"
            placeholder="Enter Aadhar Number"
            value={
              editingValues[`${index}-aadharNumber`] ??
              formik.values.partnerKycs[index]?.aadharNumber
            }
            onChangeText={(value: any) => handleTextChange(index, 'aadharNumber', value)}
            onBlur={() => handleBlur(index, 'aadharNumber')}
            errorMessage={formik?.errors?.partnerKycs?.[index]?.aadharNumber}
          />

           <CustomInputField
            label="Mobile Number"
            placeholder="Enter Mobile Number"
            keyboardType='numeric'
            value={
              editingValues[`${index}-mobileNumber`] ??
              formik.values.partnerKycs[index]?.mobileNumber
            }
            onChangeText={(value: any) => handleTextChange(index, 'mobileNumber', value)}
            onBlur={() => handleBlur(index, 'mobileNumber')}
            errorMessage={formik?.errors?.partnerKycs?.[index]?.mobileNumber}
          />
<UploadAndPreviewFiles
            label="PanCard"
            formik={formik}
            fileKey="partnerpanCard"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="partnerKycs"
          />
          

          <UploadAndPreviewFiles
            label="Aadhar Card"
            formik={formik}
            fileKey="aadharNumber"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="partnerKycs"
          />

           <UploadAndPreviewFiles
            label="Partner Photo"
            formik={formik}
            fileKey="partnerPhoto"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="partnerKycs"
          />

            <UploadAndPreviewFiles
            label="Voter Id"
            formik={formik}
            fileKey="partnervoterId"
            index={index}
            leadData={data}
            accTypes="*/*"
            setDirty={setDirty}
            mainkey="partnerKycs"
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
