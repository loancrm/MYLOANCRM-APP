import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import FileUploadFieldModified from '@/src/ui/filesUploader2';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { usepartnershipKyc } from './hook';


export default function PartnershipFormKyc({ data, leadData, refresh }:any) {
  const { formik, addPartnersKycsRow,loading,dirty,setDirty } = usepartnershipKyc(data, leadData, refresh);

  // State to track editing values
  const [editingValues, setEditingValues] = useState<any>({});

  const handleTextChange = (index:any, field:any, value:any) => {
    setEditingValues((prev:any) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }));
  };

  const handleBlur = (index:any, field:any) => {
    // Update formik state only on blur
    formik.setFieldValue(`partnerKycs.${index}.${field}`, editingValues[`${index}-${field}`]);
    setEditingValues((prev:any) => {
      const updated = { ...prev };
      delete updated[`${index}-${field}`];
      return updated;
    });
  };

  return (
        <KeyboardAwareScrollView
          style={{ flex: 1, backgroundColor: "#fff" }}
          contentContainerStyle={{ flexGrow: 1 }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={50}
        >
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', width: '100%' }}>
        <CustomSubmitButton
          title='+ Add Partner'
          onPress={() => addPartnersKycsRow()}
        />
      </View>
      {formik?.values?.partnerKycs?.map((item:any, index:any) => (
        <View key={item.id || index} style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '800' }}>Partner-{index + 1} KYCs</Text>
          <View style={{ flex: 1, gap: 4, marginTop: 6 }}>
            <CustomInputField
              label={`Partner - ${index + 1} Name`}
              placeholder="Enter Name"
              value={editingValues[`${index}-name`] !== undefined ? editingValues[`${index}-name`] : formik.values.partnerKycs[index]?.name}
              onChangeText={(value:any) => handleTextChange(index, 'name', value)}
              onBlur={() => handleBlur(index, 'name')}
            />
            <CustomInputField
              label={`Partner - ${index + 1} PAN Number`}
              placeholder="Enter PAN Number"
              value={editingValues[`${index}-panNumber`] !== undefined ? editingValues[`${index}-panNumber`] : formik.values.partnerKycs[index]?.panNumber}
              onChangeText={(value:any) => handleTextChange(index, 'panNumber', value)}
              onBlur={() => handleBlur(index, 'panNumber')}
            />
            <CustomInputField
              label={`Partner - ${index + 1} Aadhar Number`}
              placeholder="Enter Aadhar Number"
              keyboardType={'phone-pad'}
              value={editingValues[`${index}-aadharNumber`] !== undefined ? editingValues[`${index}-aadharNumber`] : formik.values.partnerKycs[index]?.aadharNumber}
              onChangeText={(value:any) => handleTextChange(index, 'aadharNumber', value)}
              onBlur={() => handleBlur(index, 'aadharNumber')}
            />

              <CustomInputField
              label={`Partner - ${index + 1} Mobile Number`}
              placeholder="Enter Mobile Number"
              keyboardType={'phone-pad'}
              value={editingValues[`${index}-mobileNumber`] !== undefined ? editingValues[`${index}-mobileNumber`] : formik.values.partnerKycs[index]?.mobileNumber}
              onChangeText={(value:any) => handleTextChange(index, 'mobileNumber', value)}
              onBlur={() => handleBlur(index, 'mobileNumber')}
            />


              <FileUploadFieldModified 
                  label='Pan card'
                  formik={formik}
                  fileKey={'partnerpanCard'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />


              <FileUploadFieldModified 
                  label='Aadhar Card'
                  formik={formik}
                  fileKey={'partneraadharCard'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />


              <FileUploadFieldModified 
                  label='Partner Photo'
                  formik={formik}
                  fileKey={'partnerPhoto'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
setDirty={setDirty}
                  />


              <FileUploadFieldModified 
                  label='Voter Id'
                  formik={formik}
                  fileKey={'partnervoterId'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
setDirty={setDirty}
                  />







<CustomInputField
              label={`Partner - ${index + 1} Other Documents`}
              placeholder="Enter Other Documents"
              value={editingValues[`${index}-partnerdocName1`] !== undefined ? editingValues[`${index}-partnerdocName1`] : formik.values.partnerKycs[index]?.partnerdocName1}
              onChangeText={(value:any) => handleTextChange(index, 'partnerdocName1', value)}
              onBlur={() => handleBlur(index, 'partnerdocName1')}
            />


            
              <FileUploadFieldModified 
                  label='Upload Attachments'
                  formik={formik}
                  fileKey={'partnerotherDocuments1'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
setDirty={setDirty}
                  />



<CustomInputField
              label={`Partner - ${index + 1} Other Documents 2`}
              placeholder="Enter Other Documents"
              value={editingValues[`${index}-partnerdocName2`] !== undefined ? editingValues[`${index}-partnerdocName2`] : formik.values.partnerKycs[index]?.partnerdocName2}
              onChangeText={(value:any) => handleTextChange(index, 'partnerdocName2', value)}
              onBlur={() => handleBlur(index, 'partnerdocName2')}
            />
    
            
              <FileUploadFieldModified 
                  label='Upload Attachments'
                  formik={formik}
                  fileKey={'partnerotherDocuments2'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
setDirty={setDirty}
                  />
          </View>
        </View>
      ))}

      <CustomSubmitButton 
      title='Save'
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
    </KeyboardAwareScrollView>
  );
}
