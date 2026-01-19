import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import FileUploadFieldModified from "@/src/ui/filesUploader2";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useCibilPartnerShip } from "./hook";

export default function PartnershipCibilform({ data, leadData, refresh }: any) {
  const { formik, loading, addPartnersCibilRow, deletePartnersCibilRow ,dirty, setDirty} =
    useCibilPartnerShip(data, leadData, refresh);

      const [editingValues, setEditingValues] = useState<any>({});
    
      const handleTextChange = (index:any, field:any, value:any) => {
        setEditingValues((prev:any) => ({
          ...prev,
          [`${index}-${field}`]: value,
        }));
      };

       const handleBlur = (index:any, field:any) => {
    // Update formik state only on blur
    formik.setFieldValue(`partnerCibil.${index}.${field}`, editingValues[`${index}-${field}`]);
    setEditingValues((prev:any) => {
      const updated = { ...prev };
      delete updated[`${index}-${field}`];
      return updated;
    });
  };
      
  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" ,flexDirection:'column',gap:1}}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
      <View
        style={{ flexDirection: "row", alignItems: "flex-end", width: "100%" }}
      >
        <CustomSubmitButton
          title="+ Add Partner Cibil"
          onPress={() => addPartnersCibilRow()}
        />
      </View>
      {formik?.values?.partnerCibil?.map((item: any, index: any) => (
        <View key={item.id || index} style={{ flex: 1 }}>
          <View style={{flex:1, flexDirection:'row', alignItems:'center',justifyContent:'space-between'}} >
                <Text style={{ fontSize: 16, fontWeight: "800" }}>
            Partner-{index + 1} cibil
          </Text>
{
  index !== 0 &&
  <TouchableOpacity onPress={() => deletePartnersCibilRow(index)}>
  <Icon name="delete" size={24} color="red" />
</TouchableOpacity>}
          </View>
      
          <View style={{ flex: 1, gap: 4, marginTop: 6 }}>
            <CustomInputField
              label={`Partner - ${index + 1} Name`}
              placeholder="Enter Name"
              value={editingValues[`${index}-name`] !== undefined ? editingValues[`${index}-name`] : formik.values.partnerCibil[index]?.name}
              onChangeText={(value:any) => handleTextChange(index, 'name', value)}
              onBlur={() => handleBlur(index, 'name')}
            />

            <CustomInputField
              label={`Partner - ${index + 1} PAN Number`}
              placeholder="Enter PAN Number"
              value={editingValues[`${index}-panNumber`] !== undefined ? editingValues[`${index}-panNumber`] : formik.values.partnerCibil[index]?.panNumber}
              onChangeText={(value:any) => handleTextChange(index, 'panNumber', value)}
              onBlur={() => handleBlur(index, 'panNumber')}
              errorMessage={formik?.errors?.partnerCibil && formik?.errors?.partnerCibil[index]?.panNumber}
            />
             <CustomInputField
              label={`Partner - ${index + 1} Aadhar Number`}
              placeholder="Enter Aadhar Number"
              value={editingValues[`${index}-aadharNumber`] !== undefined ? editingValues[`${index}-aadharNumber`] : formik.values.partnerCibil[index]?.aadharNumber}
              onChangeText={(value:any) => handleTextChange(index, 'aadharNumber', value)}
              onBlur={() => handleBlur(index, 'aadharNumber')}
              errorMessage={formik?.errors?.partnerCibil && formik?.errors?.partnerCibil[index]?.aadharNumber}
            />

            <CustomInputField
              label={`Partner - ${index + 1} Mobile Number`}
              keyboardType={'numeric'}
              placeholder="Enter Mobile Number"
              value={editingValues[`${index}-mobileNumber`] !== undefined ? editingValues[`${index}-mobileNumber`] : formik.values.partnerCibil[index]?.mobileNumber}
              onChangeText={(value:any) => handleTextChange(index, 'mobileNumber', value)}
              onBlur={() => handleBlur(index, 'mobileNumber')}
              errorMessage={formik?.errors?.partnerCibil && formik?.errors?.partnerCibil[index]?.mobileNumber}
            />

            <CustomInputField
              label={`Partner - ${index + 1} Cibil Score`}
              placeholder="Enter Cibil Score"
              value={editingValues[`${index}-cibilScore`] !== undefined ? editingValues[`${index}-cibilScore`] : formik.values.partnerCibil[index]?.cibilScore}
              onChangeText={(value:any) => handleTextChange(index, 'cibilScore', value)}
              onBlur={() => handleBlur(index, 'cibilScore')}
              errorMessage={formik?.errors?.partnerCibil && formik?.errors?.partnerCibil[index]?.cibilScore}
            />

              <FileUploadFieldModified 
                  label='Cibil Report'
                  formik={formik}
                  fileKey={'partnerCibilReport'}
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
