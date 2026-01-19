import CustomSubmitButton from '@/src/ui/customSubmitButton'
import CustomInputField from '@/src/ui/customTextField'
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker'
import React from 'react'
import { Pressable, Text, View } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { usePropriterShipExsistingLoans } from './hook'

export default function PropriterExsistingLoan({data,leadData,refresh}:any) {
    const {formik,deleteExistingLoansRow,addExistingLoansRow,calculateTotalEMIAmount} = usePropriterShipExsistingLoans(data,leadData,refresh)
  return (
    <View style={{ flex: 1,flexDirection:'column',width:'100%',gap:6 }}>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-end'}} >
                <CustomSubmitButton 
                title='+ Add'
                onPress={() => addExistingLoansRow()}
                />

               
                </View>

                  {
                    formik?.values?.existingLoans?.map((x:any,index:any) => 
                   
                    <View key={index} style={{ borderWidth:1,borderColor:'#212121',borderRadius:8,padding:8,    borderStyle: 'dotted',}}>
                          <View
                                              style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-end'}}
                                              >
                        
                                                <Pressable onPress={() => deleteExistingLoansRow(index)} >
                                                  <Icon name="delete"  color={'red'}
                                                  size={20}
                                                  
                                                  />
                                                </Pressable>
                           
                                              </View>

                                    <CustomInputField
        label="Bank Name "
        placeholder="Enter Bank Name "
        
        value={x?.bankName}
        onChangeText={formik.handleChange(`existingLoans.${index}.bankName`)}
        onBlur={formik.handleBlur(`existingLoans.${index}.bankName`)}
        errorMessage={  (formik?.errors?.existingLoans && formik?.errors?.existingLoans?.length > 0) && formik?.errors?.existingLoans[index]?.bankName}
      />

                    <CustomInputField
        label="Loan Type"
        placeholder="Enter Loan Type"
        
        value={x?.loanType}
        onChangeText={formik.handleChange(`existingLoans.${index}.loanType`)}
        onBlur={formik.handleBlur(`existingLoans.${index}.loanType`)}
        errorMessage={  (formik?.errors?.existingLoans && formik?.errors?.existingLoans?.length > 0) && formik?.errors?.existingLoans[index]?.loanType}
      />

          <CustomInputField
        label="EMI Amount"
        placeholder="Enter EMI Amount"
        keyboardType='numeric'
        value={x?.emiAmount}
        onChangeText={formik.handleChange(`existingLoans.${index}.emiAmount`)}
        onBlur={formik.handleBlur(`existingLoans.${index}.emiAmount`)}
        errorMessage={  (formik?.errors?.existingLoans && formik?.errors?.existingLoans?.length > 0) && formik?.errors?.existingLoans[index]?.emiAmount}
      />

   <CustomDatePicker 
                  label="EMI Closing Date"
                   initialDate={x?.emiClosingDate}
                  onDateChange={(value: any) =>
                    formik?.setFieldValue(`existingLoans.${index}.emiClosingDate`, value)
                  }
                  errorMessage={formik?.errors?.existingLoans?.[index]?.emiClosingDate}
                />


                   </View>
                   ) }

                   <Text style={{textAlign:'center'}} >
                 Total EMI Amount   :{
                        formik?.values?.totalEMIAmount
                    }
                   </Text>

                   <View style={{
                    flex:1,
                    flexDirection:'row',
                    alignItems:'center',
                    justifyContent:'space-between'
                   }} >
                    <CustomSubmitButton 
                    title='Save'
                    onPress={() => formik?.handleSubmit()}
                    />

                    <CustomSubmitButton 
                    title='Sum EMI AMount'
                    onPress={() => calculateTotalEMIAmount()}
                    />
                   </View>

    </View>
  )
}
