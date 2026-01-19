import React from 'react';
import { View } from 'react-native';
import CustomInlineDropdownForString from '../../../ui/customInlineDropDownForString';
import CustomInputField from '../../../ui/customTextField';

interface Props {
  formik:any
}

const LoanLeadRequirementStep = React.memo( ({ formik ,loanType}:any) => {

  
  return (
    <View style={{gap:4}} >
      

 
      <CustomInputField
      label='Loan Requirement'
        placeholder="Enter Loan Requirement"
        value={formik.values.loanRequirement}
        onChangeText={formik.handleChange('loanRequirement')}
        onBlur={formik.handleBlur('loanRequirement')}
        keyboardType="numeric"
        errorMessage={formik?.error?.errorMessage}
      />

       {
        ['lap']?.includes(formik?.values?.loanType) && 
        <CustomInputField
        label='property Type '
        placeholder="Enter property Type" 
        value={formik.values.propertyType}
        onChangeText={formik.handleChange('propertyType')}
        onBlur={formik.handleBlur('propertyType')}
        
        errorMessage={formik?.error?.propertyType}
      />
      }

       {
        ['lap']?.includes(formik?.values?.loanType) && 
        <CustomInputField
        label='property Value '
        placeholder="Enter property Value" 
        value={formik.values.propertyValue}
        onChangeText={formik.handleChange('propertyValue')}
        onBlur={formik.handleBlur('propertyValue')}
        
        errorMessage={formik?.error?.propertyValue}
      />
      }

      {
        ['lap']?.includes(formik?.values?.loanType) && 
        <CustomInputField
        label='property Loaction '
        placeholder="Enter property Loaction" 
        value={formik.values.propertyLocation}
        onChangeText={formik.handleChange('propertyLocation')}
        onBlur={formik.handleBlur('propertyLocation')}
        
        errorMessage={formik?.error?.propertyLocation}
      />
      }

       {
        ['carLoan']?.includes(formik?.values?.loanType) && 

       <CustomInlineDropdownForString
  label="car Type"
  required={true}
  value={formik?.values?.propertyType}
  options={['user car','new car']}
  onSelect={(value:any) => formik.setFieldValue('propertyType',value)}
  errorMessage={formik?.errorMessage?.propertyType}
/>

        
      }

    </View>
  );
}
)

export default LoanLeadRequirementStep