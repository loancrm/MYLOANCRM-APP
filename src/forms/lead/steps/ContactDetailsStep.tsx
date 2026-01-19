import React from 'react';
import { View } from 'react-native';
import CustomInputField from '../../../ui/customTextField';

interface props {
  formik:any;
  loanType?:boolean;
}

const ContactDetailsStep:React.FC<props> = React.memo(({ formik,loanType }) => {
  return (
    <View style={{gap:4}} > 
      <CustomInputField
      label={loanType ?  'Applicant Name ' :  'Contact Person Name'}
      required={true}
        placeholder="Enter Contact Person Name"
        value={formik.values.contactPerson}
        onChangeText={formik.handleChange('contactPerson')}
        onBlur={formik.handleBlur('contactPerson')}
        errorMessage={formik.errors?.contactPerson}
      />


      <CustomInputField
        label={ loanType ? 'Primary Phone' : 'Phone'}
        required={true}
        placeholder="Enter Phone"
        value={formik.values.primaryPhone}
        onChangeText={
          (value:any) => {

            if (value?.length <= 10) {
              formik.setFieldValue('primaryPhone',value)
            }

          } 
         }
        onBlur={formik.handleBlur('primaryPhone')}
        keyboardType="phone-pad"
        errorMessage={formik?.errors?.phone}
      />


    
      <CustomInputField
        label='Secondary Phone'
        placeholder="Enter Secondary Phone"
        value={formik.values.secondaryPhone}
        onChangeText={formik.handleChange('secondaryPhone')}
        onBlur={formik.handleBlur('secondaryPhone')}
        keyboardType="phone-pad"
        errorMessage={formik?.errors?.secondaryPhone}
      />

 {
  loanType ?
 <CustomInputField
        label='Business Email'
        placeholder="Enter Business Email"
        value={formik.values.email}
        onChangeText={formik.handleChange('email')}
        onBlur={formik.handleBlur('email')}
        keyboardType="email-address"
        errorMessage={formik?.errors?.email}
      />

  :
      <CustomInputField
        label='Business Email'
        placeholder="Enter Business Email"
        value={formik.values.businessEmail}
        onChangeText={formik.handleChange('businessEmail')}
        onBlur={formik.handleBlur('businessEmail')}
        keyboardType="email-address"
        errorMessage={formik?.errors?.businessEmail}
      />}
    </View>
  );
}
)

export default ContactDetailsStep