import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import FileUploadFieldModified from '@/src/ui/filesUploader2'
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker'
import React from 'react'
import { Pressable, Text, View } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { useGstPropriterShip } from './hook'
export default function GstPropriterShip({data,leadData,refresh}:any) {

    const {formik,selectFiles,handleDelete,loading,addGstDetailsRow,deleteGstDetailsRow,calculateTotalGSTR3BSale,dirty,setDirty} = useGstPropriterShip(data,leadData,refresh)

  return (
        <View
        style={{
            flex:1,
            flexDirection:'column',
            width:'100%',
            
        }}
        >
            <View style={{flexDirection:'column',width:'100%',gap:4}} >
                
                <View style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-end'}} >
                <CustomSubmitButton 
                title='+ Add'
                onPress={() => addGstDetailsRow()}
                />
                </View>


                {
                    formik?.values?.gstDetails?.map((x:any,index:any) => 
                    
                    <View key={index} style={{ flex: 1 ,borderWidth:1,borderColor:'#212121',borderRadius:8,padding:8,    borderStyle: 'dotted',}}>

                      <View
                      style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-end'}}
                      >

                        <Pressable onPress={() => deleteGstDetailsRow(index)} >
                          <Icon name="delete"  color={'red'}
                          size={20}
                          
                          />
                        </Pressable>
   
                      </View>
                        <CustomInputField
        label="Operating State"
        placeholder="Enter Operating State"
        
        value={x?.operatingState}
        onChangeText={formik.handleChange(`gstDetails.${index}.operatingState`)}
        onBlur={formik.handleBlur(`gstDetails.${index}.operatingState`)}
        errorMessage={  (formik?.errors?.gstDetails && formik?.errors?.gstDetails?.length > 0) && formik?.errors?.gstDetails[index]?.operatingState}
      />
 
            <CustomInputField
        label="Year"
        placeholder="Enter year"
        keyboardType={"phone-pad"}
        value={x?.year}
        onChangeText={formik.handleChange(`gstDetails.${index}.year`)}
        onBlur={formik.handleBlur(`gstDetails.${index}.year`)}
        errorMessage={  (formik?.errors?.gstDetails && formik?.errors?.gstDetails?.length > 0) && formik?.errors?.gstDetails[index]?.year}
      />

            <CustomInputField
        label="Month"
        placeholder="Enter month"
        keyboardType={"numeric"}
        value={x?.month}
        min={1}
        max={12}
        onChangeText={formik.handleChange(`gstDetails.${index}.month`)}
        onBlur={formik.handleBlur(`gstDetails.${index}.month`)}
        errorMessage={  (formik?.errors?.gstDetails && formik?.errors?.gstDetails?.length > 0) && formik?.errors?.gstDetails[index]?.month}
      />

      <CustomDatePicker 
                  label="filingPeriod"
                   initialDate={x?.filingPeriod}
                  onDateChange={(value: any) =>
                    formik?.setFieldValue(`gstDetails.${index}.filingPeriod`, value)
                  }
                  errorMessage={formik?.errors?.gstDetails?.[index]?.filingPeriod}
                />

               <CustomInputField
        label="GSTR-3B Sale"
        placeholder="Enter GSTR-3B Sale"
      
        value={x?.gst3BSale}
        onChangeText={formik.handleChange(`gstDetails.${index}.gst3BSale`)}
        onBlur={formik.handleBlur(`gstDetails.${index}.gst3BSale`)}
        errorMessage={  (formik?.errors?.gstDetails && formik?.errors?.gstDetails?.length > 0) && formik?.errors?.gstDetails[index]?.gst3BSale}
      />

      <FileUploadFieldModified 
                  label='GSTR-3B Attachments'
                  formik={formik}
                  fileKey={'gstDetails'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

  

       
                    </View>
                    )
                }


                <Text>
                 Total GSTR-3B Sale :{
                    formik?.values?.totalGSTR3Bscale || 0
                  }
                </Text>
                <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:4}} >
                  <CustomSubmitButton 
                  title='save'
                  onPress={() => formik?.handleSubmit()}
                  />


<CustomSubmitButton 
                  title='calculateTotalGSTR3BSale'
                  onPress={() => calculateTotalGSTR3BSale()}
                  />
                </View>

            </View>



        </View>
  )
}
