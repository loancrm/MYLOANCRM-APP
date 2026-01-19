import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import React from 'react'
import { Pressable, Text, View } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useOtherDetailsPropriterShip } from './hook'

export default function OtherDetailsPropriterShipForm({data,leadData,refresh}:any) {
 
    const {    formik,selectFiles,addOtherAttachmentsRow,deleteOtherAttachmentsRow,handleDelete,dirty,setDirty} = useOtherDetailsPropriterShip(data,leadData,refresh)
    
    console.log('otherdata');
    console.log(formik?.values?.otherAttachments);
    
    
    return (
     <View style={{ flex: 1,flexDirection:'column',width:'100%',gap:6 }}>





                 <FileUploadFieldModified 
                  label='Residence Proof'
                  formik={formik}
                  fileKey={'residenceProof'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

                  <Text>
                    Other Documents
                  </Text>

                 {
                    formik?.values?.otherAttachments?.map((x:any,index:any) => 
                    
                        <View key={index} style={{ borderWidth:1,borderColor:'#212121',borderRadius:8,padding:8,    borderStyle: 'dotted',}}>
                               <View
                                                                          style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-end'}}
                                                                          >
                                                    
                                                                            <Pressable onPress={() => deleteOtherAttachmentsRow(index)} >
                                                                              <Icon name="delete"  color={'red'}
                                                                              size={20}
                                                                              
                                                                              />
                                                                            </Pressable>
                                                       
                                                                          </View>

                              <CustomInputField
        label="Document Name"
        placeholder="Enter Document Name"
        
        value={x?.name}
        onChangeText={formik.handleChange(`otherAttachments.${index}.name`)}
        onBlur={formik.handleBlur(`otherAttachments.${index}.name`)}
        errorMessage={  (formik?.errors?.otherAttachments && formik?.errors?.otherAttachments?.length > 0) && formik?.errors?.otherAttachments[index]?.name}
      />



  <FileUploadFieldModified 
                  label='Attachments'
                  formik={formik}
                  fileKey={'otherAttachments'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />



        


                        </View>

                    )
                    }


                    <CustomSubmitButton 
                    title='save'
                    onPress={() => formik?.handleSubmit()}
                    />

      </View>
  )
}
