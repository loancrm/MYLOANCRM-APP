import React from 'react';
import { View } from 'react-native';
import CustomInputField from '../../../ui/customTextField';

interface Props {
  formik:any
}

const EmploymentDetailsStep:React.FC<Props> = React.memo(  ({ formik }) => {
  return (
    <View style={{gap:2,display:'flex',flexDirection:'column'}} >
      <CustomInputField
        label='Company Name'
        required={true}
        placeholder="Enter Company Name"
        value={formik.values.companyName}
        onChangeText={formik.handleChange('companyName')}
        onBlur={formik.handleBlur('companyName')}
        errorMessage={formik?.errors?.companyName}
      />

      

      
      <CustomInputField
        label='Designation '
        required={true}
        placeholder="Enter Designation"
        value={formik.values.designation}
        onChangeText={formik.handleChange('designation')}
        onBlur={formik.handleBlur('designation')}
        errorMessage={formik?.errors?.designation}
      />

       <CustomInputField
        label='Salary (Monthly) '
        required={true}
        placeholder="Enter Salary"
        keyboardType={'phone-pad'}
        value={formik.values.salary}
        onChangeText={formik.handleChange('salary')}
        onBlur={formik.handleBlur('salary')}
        errorMessage={formik?.errors?.salary}
      />

<CustomInputField
        label='Job Experience (Years) '
        required={true}
        placeholder="Enter Job Experience"
        keyboardType={'phone-pad'}
        value={formik.values.jobExperience}
        onChangeText={formik.handleChange('jobExperience')}
        onBlur={formik.handleBlur('jobExperience')}
        errorMessage={formik?.errors?.jobExperience}
      />
      
      <CustomInputField
        label='Company Address'
        required={true}
        placeholder="Enter Company Address"
        value={formik.values.companyAddress}
        onChangeText={formik.handleChange('companyAddress')}
        onBlur={formik.handleBlur('companyAddress')}
        errorMessage={formik?.errors?.companyAddress}
      />
    </View>
  );
}
)

export default EmploymentDetailsStep