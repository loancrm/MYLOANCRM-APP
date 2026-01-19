import { projectConstantsLocal } from '@/src/constants/projectConstants';
import CustomInlineDropdown from '@/src/ui/customInlineDropDown';
import React from 'react';
import { View } from 'react-native';
import CustomInputField from '../../../ui/customTextField';

const BusinessDetailsStep = React.memo(({ formik,lead }:any) => {
  return (
   

    <View style={{flex:1,flexDirection:'column'}} >
      
  <CustomInputField
                label="Business Name"
                required={true}
        value={formik?.values?.businessName} 
        placeholder="Enter Business Name" 
        onChangeText={(value:any) => formik?.setFieldValue('businessName',value)}
        errorMessage={formik?.errors?.businessName}
                />
                   <CustomInlineDropdown
                          selectKey="id"
                          label='Business Entity'
                          required={true}
                          options={projectConstantsLocal?.BUSINESS_ENTITIES || []}
                          value={formik?.values['businessEntity']}
                          onSelect={(value:any) => formik?.setFieldValue('businessEntity',value)}
                          placeholder="Select business Entity"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.businessName}
       
                        />

                         <CustomInlineDropdown
                          selectKey="id"
                          label='Business Vintage'
                          required={true}
                          options={projectConstantsLocal?.years || []}
                          value={formik?.values[ lead ?  'businessVintage' : 'businessOperatingSince']}
                          onSelect={(value:any) => formik?.setFieldValue(lead ?  'businessVintage' : 'businessOperatingSince',value)}
                          placeholder="Select Business Vintage"
                          style={{ marginBottom: 12 }}
                           errorMessage={lead ?  formik?.errors?.businessVintage :formik?.errors?.businessOperatingSince}
       
                        />

                          <CustomInlineDropdown
                          selectKey="id"
                          label='Nature of Business'
                          required={true}
                          options={projectConstantsLocal?.NATURE_OF_BUSINESS || []}
                          value={formik?.values['natureOfBusiness']}
                          onSelect={(value:any) => formik?.setFieldValue('natureOfBusiness',value)}
                          placeholder="Select Nature of Business"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.natureOfBusiness}
       
                        />
                        <CustomInputField
                label="Product "
                required={true}
        value={formik?.values?.product} 
        placeholder="Enter Product Name" 
        onChangeText={(value:any) => formik?.setFieldValue('product',value)}
        errorMessage={formik?.errors?.product}
                />

                 <CustomInlineDropdown
                          selectKey="id"
                          label='Business Turnover '
                          required={true}
                          options={projectConstantsLocal?.BUSINESS_TURNOVER || []}
                          value={formik?.values['businessTurnover']}
                          onSelect={(value:any) => formik?.setFieldValue('businessTurnover',value)}
                          placeholder="Select Business Turnover"
                          style={{ marginBottom: 12 }}
                          errorMessage={formik?.errors?.businessTurnover}
       
                        />
    </View>


    
  );
}
)




export default BusinessDetailsStep