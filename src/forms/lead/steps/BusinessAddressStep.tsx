import { projectConstantsLocal } from '@/src/constants/projectConstants';
import CustomInlineDropdown from '@/src/ui/customInlineDropDown';
import React from 'react';
import { View } from 'react-native';
import CustomInputField from '../../../ui/customTextField';

interface Props {
  formik:any,
}

const BusinessAddressStep:React.FC<Props> = React.memo(  ({ formik}) => {
  return (
    <View style={{flex:1}} >
     
       <CustomInputField
                label="Address Line 1"
              placeholder="Enter Address Line 1"
        value={formik.values.addressLine1}
        onChangeText={formik.handleChange('addressLine1')}
        onBlur={formik.handleBlur('addressLine1')}
        errorMessage={formik?.errors?.addressLine1}
                />

      
      <CustomInputField
        label='Address Line 2'
        placeholder="Enter Address Line 2"
        value={formik.values.addressLine2}
        onChangeText={formik.handleChange('addressLine2')}
        onBlur={formik.handleBlur('addressLine2')}
        errorMessage={formik?.errors?.addressLine2}
      />

      
      <CustomInputField
      label='City'
        placeholder="Enter City"
        value={formik.values.city}
        onChangeText={formik.handleChange('city')}
        onBlur={formik.handleBlur('city')}
        errorMessage={formik?.errors?.city}
        required={true}
      />
   
     

      <CustomInlineDropdown
                          selectKey="id"
                          label='Select State'
                     
                          options={projectConstantsLocal?.STATE_ENTITIES || []}
                          value={formik?.values['state']}
                          onSelect={(value:any) => formik?.setFieldValue('state',value)}
                          placeholder="Select State"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.state}
       
                        />

      <CustomInputField
        label='Pincode'
        placeholder="Enter Pincode"
        value={formik.values.pincode}
        onChangeText={formik.handleChange('pincode')}
        onBlur={formik.handleBlur('pincode')}
        keyboardType="numeric"
        errorMessage={formik.errors.pincode}
      />
    </View>
  );
}
)

export default BusinessAddressStep