import { leadRemarks, leadSource } from '@/src/constants/leadsData'
import { projectConstantsLocal } from '@/src/constants/projectConstants'
import { useAppSelector } from '@/src/hooks/hook'
import useDecodedUser from '@/src/hooks/useDecodedUser'
import { RootState } from '@/src/store/store'
import CustomInlineDropdown from '@/src/ui/customInlineDropDown'
import CustomInputField from '@/src/ui/customTextField'
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker'
import React, { useMemo } from 'react'
import { Text, View } from 'react-native'

const OtherDetailsNew = React.memo(({formik}:any) => {

    const {users} = useAppSelector((state:RootState) => state?.users)

 const { user, loading } = useDecodedUser();

    const userRole = useMemo(() => {
      return user?.userType ? user?.userType?.toString() : '' 
    },[user, loading ])

    
  return (
    <View  style={{flex:1}}>
        <CustomInlineDropdown
                          selectKey="id"
                          label='Property Type'
                          required={true}
                          options={projectConstantsLocal?.YES_OR_NO || []}
                          value={formik?.values['hadOwnHouse']}
                          onSelect={(value:any) => formik?.setFieldValue('hadOwnHouse',value)}
                          placeholder="Select Property Type"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.hadOwnHouse}
       
                        />

                           <CustomInputField
                label="Existing Loan Details"
                required={true}
        value={formik?.values?.existingLoanDetails} 
        placeholder="Enter Existing Loan Details" 
        onChangeText={(value:any) => formik?.setFieldValue('existingLoanDetails',value)}
        errorMessage={formik?.errors?.existingLoanDetails}
                />

                  <CustomInlineDropdown
                          selectKey="id"
                          label='Lead Source '
                          required={true}
                          options={leadSource || []}
                          value={formik?.values['leadSource']}
                          onSelect={(value:any) => formik?.setFieldValue('leadSource',value)}
                          placeholder="SelectLead Source "
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.leadSource}
       
                        />

                         {/* <CustomInlineDropdown
                          selectKey="id"
                          label='Sourced By  '
                          required={true}
                          options={users || []}
                          value={formik?.values['sourcedBy']}
                          onSelect={(value:any) => formik?.setFieldValue('sourcedBy',value)}
                          placeholder="Select Sourced By "
                          errorMessage={formik?.errors?.sourcedBy}
       
                        /> */}

                {
                
                ['1']?.includes(userRole) &&
                <CustomInlineDropdown 
         label={'Sourced By'}
          selectKey="id"
          options={users || []}
          value={formik?.values?.sourcedBy}
          onSelect={(value:any) => formik?.setFieldValue('sourcedBy',value)}
          placeholder="Select Sourced"
          style={{ marginBottom: 12 }}
        />
 }
        {formik.touched.sourcedBy && formik.errors.sourcedBy && (
          <Text style={{fontSize:12,color:'red'}}>{formik.errors.sourcedBy}</Text>
        )}


                <CustomDatePicker
          label="Created On  "
          initialDate={formik.values.createdOn ? new Date(formik.values.createdOn) : null}
          placeholder="Select Created On..."
          onDateChange={(value:any) => {
            console.log('createdOn1',value);
            

            formik?.setFieldValue('createdOn',value)
          }}
          errorMessage={formik?.errors?.createdOn}
          
        />

               <CustomInputField
                label="Called From"
                required={true}
        value={formik?.values?.calledFrom} 
        placeholder="Enter Called From" 
        onChangeText={(value:any) => formik?.setFieldValue('calledFrom',value)}
        errorMessage={formik?.errors?.calledFrom}
                />
{

  !formik?.values?.loanType &&
                <CustomInlineDropdown
                          selectKey="id"
                          label='Lead Remarks'
                          required={true}
                          options={leadRemarks || []}
                          value={formik?.values['leadRemarks']}
                          onSelect={(value:any) => formik?.setFieldValue('leadRemarks',value)}
                          placeholder="Select Lead Remarks "
                          errorMessage={formik?.errors?.leadRemarks}
       
                        />
}
                         <CustomInputField
        label='Remarks'
        required={true}
        placeholder="Enter Remarks"
        value={formik.values.remarks}
        onChangeText={formik.handleChange('remarks')}
        onBlur={formik.handleBlur('remarks')}
        multiline
        style={{ minHeight: 100 }}
        errorMessage={formik?.errors?.remarks}
      />
    </View>
  )
}
)

export default OtherDetailsNew