import CustomInputField from '@/src/ui/customTextField'
import React from 'react'
import { Button, Image, Text, TouchableOpacity, View } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

export default function PropriterForm({formik,selectFiles}:any) {
  return (
       <View
          style={{flex:1}}
          >
        <Text style={{fontSize:16,fontWeight:800}} >Proprietor Details</Text>
          <View style={{flex:1,gap:4,marginTop:6}} >
              <CustomInputField
                label="Applicant Name "
              placeholder="Enter Applicant Name"
        value={formik.values.applicantName}
        onChangeText={formik.handleChange('applicantName')}
        onBlur={formik.handleBlur('applicantName')}
        errorMessage={formik?.errors?.applicantName}
                />

                 <CustomInputField
                label="PAN Number "
              placeholder="Enter PAN Number"
        value={formik.values.pan}
        onChangeText={formik.handleChange('pan')}
        onBlur={formik.handleBlur('pan')}
        errorMessage={formik?.errors?.pan}
                />

                <CustomInputField
                label="Aadhaar Number "
              placeholder="Enter Aadhaar Number"
        value={formik.values.aadhaar}
        onChangeText={formik.handleChange('aadhaar')}
        onBlur={formik.handleBlur('aadhaar')}
        errorMessage={formik?.errors?.aadhaar}
                />

                
                <CustomInputField
                label="Email "
              placeholder="Enter Email"
        value={formik.values.email}
        onChangeText={formik.handleChange('email')}
        onBlur={formik.handleBlur('email')}
        errorMessage={formik?.errors?.email}
                />
  <CustomInputField
                label="cibilScore "
            keyboardType='phone-pad'
              placeholder="Enter cibilScore"
        value={formik.values.cibilScore}
        onChangeText={formik.handleChange('cibilScore')}
        onBlur={formik.handleBlur('cibilScore')}
        errorMessage={formik?.errors?.cibilScore}
                />
    

     <Button
                              title="Select & Upload Applicant Photo"
                              onPress={() =>
                                selectFiles('cibilReport','*/*')
                              }
                            />
                    
                             {
                              formik?.values?.selectedFiles['cibilReport']?.links?.length > 0 && 
                            
                            
                              formik?.values?.selectedFiles['cibilReport']?.links?.map((x:any,index:any) => 
                                
                                <View
                                            key={index}
                           style={{
                      height: 300,
                      width: '100%',
                      borderWidth: 1,
                      borderColor: 'rgba(33, 33, 33, 0.1)', // equivalent to #2121211a hex but valid
                      padding: 1,
                      position: 'relative',
                      borderRadius:12
                    }}
                             >
                               <TouchableOpacity style={ {
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        backgroundColor: 'rgba(249, 11, 11, 0.6)',
                        borderRadius: 15,
                        padding: 5,
                        zIndex:200
                      }} 
                    //   onPress={() => onDelete('coApplicantPhoto',index)}
                      >
                            <Icon name="delete" size={24} color="white" />
                          </TouchableOpacity>
                              <Image
                            source={{ uri: x }}
                            style={{
                        width: 300,
                        height: 300,
                        borderRadius: 10,
                      }}
                            resizeMode="contain"
                          />
                          </View>
                    
                              )
                            
                              
                            }

          </View>
    </View>
  )
}
