import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import Icon from "react-native-vector-icons/MaterialIcons"
import { usePrivateLtdCibil } from './hook'


export default function PrivateLtdCibil({data,leadData,refresh}:any) {
    const {formik,addDirectorsCibilRow,deleteDirectorsCibilRow,dirty,setDirty,loading} = usePrivateLtdCibil(data,leadData,refresh)
  
     const [editingValues, setEditingValues] = useState<any>({});
        
          const handleTextChange = (index:any, field:any, value:any) => {
            setEditingValues((prev:any) => ({
              ...prev,
              [`${index}-${field}`]: value,
            }));
          };
    
           const handleBlur = (index:any, field:any) => {
        // Update formik state only on blur
        formik.setFieldValue(`directorCibil.${index}.${field}`, editingValues[`${index}-${field}`]);
        setEditingValues((prev:any) => {
          const updated = { ...prev };
          delete updated[`${index}-${field}`];
          return updated;
        });
      };
  
    return (
     <KeyboardAwareScrollView
          style={{ flex: 1, backgroundColor: "#fff" ,flexDirection:'column',gap:4}}
          contentContainerStyle={{ flexGrow: 1 }}
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={50}
        >

      <View
        style={{ flexDirection: "row", alignItems: "flex-end", width: "100%" }}
      >
        <CustomSubmitButton
          title="+ Add Director"
          onPress={() => addDirectorsCibilRow()}
        />
      </View>

       {formik?.values?.directorCibil?.map((item: any, index: any) => (
        <View key={item.id || index} style={{ flex: 1,
 borderWidth: 1,
    borderStyle: "dotted",
    borderColor: "#212121",
    padding:4,
    borderRadius:6,
    marginTop:4,
    marginBottom: index == 0 || index == (formik?.values?.directorCibil?.length - 1) ?4:0

         }}>
            <View  style={{flex:1,flexDirection:"row",justifyContent:'space-between'}}  >
    <Text style={{ fontSize: 16, fontWeight: "800" }}>
                        Director-{index + 1} cibil
                      </Text>
                {
                    index !== 0 &&
                    <TouchableOpacity onPress={() => deleteDirectorsCibilRow(index)}>
  <Icon name="delete" size={28} color="red" />
</TouchableOpacity>}
            </View>
        
<View style={{ flex: 1, gap: 4, marginTop: 6 }}>
 <CustomInputField
  label={`Partner - ${index + 1} Name`}
  placeholder="Enter Name"
  value={
    editingValues[`${index}-name`] !== undefined
      ? editingValues[`${index}-name`]
      : formik.values.directorCibil[index]?.name
  }
  onChangeText={(value:any) => handleTextChange(index, 'name', value)}
  onBlur={() => handleBlur(index, 'name')}
  errorMessage={
    formik?.errors?.directorCibil?.[index]?.name
  }
/>
 <CustomInputField

  label={`Partner - ${index + 1} PAN Number`}
  placeholder="Enter PAN Number"
  value={
    editingValues[`${index}-panNumber`] !== undefined
      ? editingValues[`${index}-panNumber`]
      : formik.values.directorCibil[index]?.panNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'panNumber', value)}
  onBlur={() => handleBlur(index, 'panNumber')}
  errorMessage={
    formik?.errors?.directorCibil?.[index]?.panNumber
  }
/>
 <CustomInputField
  keyboardType={'numeric'}
  label={`Partner - ${index + 1} Aadhar Number`}
  placeholder="Enter Aadhar Number"
  value={
    editingValues[`${index}-aadharNumber`] !== undefined
      ? editingValues[`${index}-aadharNumber`]
      : formik.values.directorCibil[index]?.aadharNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'aadharNumber', value)}
  onBlur={() => handleBlur(index, 'aadharNumber')}
  errorMessage={
    formik?.errors?.directorCibil?.[index]?.aadharNumber
  }
/>

 <CustomInputField
  keyboardType={'numeric'}
  label={`Partner - ${index + 1} Mobile Number`}
  placeholder="Enter Mobile Number"
  value={
    editingValues[`${index}-mobileNumber`] !== undefined
      ? editingValues[`${index}-mobileNumber`]
      : formik.values.directorCibil[index]?.mobileNumber
  }
  onChangeText={(value:any) => handleTextChange(index, 'mobileNumber', value)}
  onBlur={() => handleBlur(index, 'mobileNumber')}
  errorMessage={
    formik?.errors?.directorCibil?.[index]?.mobileNumber
  }
/>

<CustomInputField
  keyboardType={'numeric'}
  label={`Partner - ${index + 1} Cibil Score`}
  placeholder="Enter Cibil Score"
  value={
    editingValues[`${index}-cibilScore`] !== undefined
      ? editingValues[`${index}-cibilScore`]
      : formik.values.directorCibil[index]?.cibilScore
  }
  onChangeText={(value:any) => handleTextChange(index, 'cibilScore', value)}
  onBlur={() => handleBlur(index, 'cibilScore')}
  errorMessage={
    formik?.errors?.directorCibil?.[index]?.cibilScore
  }
/>

 <FileUploadFieldModified 
                  label='Cibil Report'
                  formik={formik}
                  fileKey={'directorCibilReport'}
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
      buttonStyle={{marginTop:6}}
      disabled={formik?.isSubmitting || !formik?.isValid || (!formik?.dirty && !dirty ) || loading}
      onPress={() => formik?.handleSubmit()}
      />
            </KeyboardAwareScrollView>
  )
}
