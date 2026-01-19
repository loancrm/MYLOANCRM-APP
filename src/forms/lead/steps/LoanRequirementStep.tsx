import React from 'react';
import { View } from 'react-native';
import CustomInlineDropdownForString from '../../../ui/customInlineDropDownForString';
import CustomInputField from '../../../ui/customTextField';

interface Props {
  formik:any
}

const LoanRequirementStep:React.FC<Props> = React.memo( ({ formik }) => {
  
    console.log('formik?.values?.loanType',formik?.values?.loanType);
    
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
{!formik?.values?.loanType &&
      <CustomInputField
        label='OD Requirement'
        placeholder="Enter OD Requirement" 
        value={formik.values.odRequirement}
        onChangeText={formik.handleChange('odRequirement')}
        onBlur={formik.handleBlur('odRequirement')}
        keyboardType="numeric"
        errorMessage={formik?.error?.odRequirement}
      />
}
    {

     ['businessLoan']?.includes(formik?.values?.loanType) &&
     
     <>
     
     

    
      
      </>
      }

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
  errorMessage={formik?.errorMessage?.carType}
/>

        
      }
    </View>
  );
}
)

export default LoanRequirementStep