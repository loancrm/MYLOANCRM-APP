import { leadRemarks, leadSource } from '@/src/constants/leadsData';
import { projectConstantsLocal } from '@/src/constants/projectConstants';
import { fetchUsers } from '@/src/features/users/sllice';
import { useAppDispatch, useAppSelector } from '@/src/hooks/hook';
import useDecodedUser from '@/src/hooks/useDecodedUser';
import { RootState } from '@/src/store/store';
import CustomDatePicker from '@/src/ui/reUsbaleDatePicker';
import React, { useEffect, useMemo, useState } from 'react';
import { Platform, Text, View } from 'react-native';
import CustomInlineDropdown from '../../../ui/customInlineDropDown';
import CustomInputField from '../../../ui/customTextField';

interface props {
    formik:any,
  propertyType:any,
  leadSource:any,
  leadRemarks:any,
  leadSourceOptions:any,
  sourcedByOptions:any,
}

const OtherDetailsStep:React.FC<props>  =  React.memo( ({
  formik,

}) => {
  const [datePickerVisible, setDatePickerVisible] = useState(false);
 const dispatch = useAppDispatch()
 const {users} = useAppSelector((state:RootState) => state.users)

  useEffect(() => {
    dispatch(fetchUsers(0))
  },[dispatch])

    const { user, loading: uLoading } = useDecodedUser();

  const userRole = useMemo(
    () => (user?.userType ? user.userType.toString() : ""),
    [user, uLoading]
  );

    const isSourcedRole = userRole === "3";

  const handleDateChange = (
      event: any,
      selectedDate: Date | undefined,
      field: string
    ) => {
      if (Platform.OS === "android") {
        setDatePickerVisible(false);
       
      }
      if (selectedDate) {
        formik.setFieldValue(field, selectedDate.toISOString().split("T")[0]); // format YYYY-MM-DD
      }
    };


    

  return (
    <View style={{ padding: 16 }}>
      {/* Property Type */}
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

     

      {/* Existing Loan Details */}
      <CustomInputField
      label='Existing Loan Details'
      required={true}
        placeholder="Enter Existing Loan"
        value={formik.values.existingLoanDetails}
        onChangeText={formik.handleChange('existingLoanDetails')}
        onBlur={formik.handleBlur('existingLoanDetails')}
        errorMessage={formik?.errors?.existingLoanDetails}
      />



 
      {/* Lead Source */}
    

 <CustomInlineDropdown
                          selectKey="id"
                          label='Lead Source'
                      required={true}
                          options={leadSource || []}
                          value={formik?.values['leadSource']}
                          onSelect={(value:any) => formik?.setFieldValue('leadSource',value)}
                          placeholder="Select Lead Source"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.leadSource}
       
                        />

      
   

   

 {/* <CustomInlineDropdown
                          selectKey="id"
                          label='Sourced By'
                      required={true}
                          options={users || []}
                          value={formik?.values['sourcedBy']}
                          onSelect={(value:any) => formik?.setFieldValue('sourcedBy',value)}
                          placeholder="Select Sourced By"
                          style={{ marginBottom: 12 }}
                           errorMessage={formik?.errors?.sourcedBy}
       
                        /> */}
{

!isSourcedRole &&

                           <CustomInlineDropdown 
         label={'Sourced By'}
          selectKey="id"
          options={users || []}
          value={formik?.values?.sourcedBy}
          onSelect={(value:any) => formik?.setFieldValue('sourcedBy',value)}
          placeholder="Select Sourced"
          style={{ marginBottom: 12 }}
        />}
 
        {formik.touched.sourcedBy && formik.errors.sourcedBy && (
          <Text style={{fontSize:12,color:'red'}}>{formik.errors.sourcedBy}</Text>
        )}


      {/* Created On */}

  <CustomDatePicker
          label="Created On"
          required={true}
          initialDate={formik.values.createdOn ? new Date(formik.values.createdOn) : new Date()}
          placeholder="Select createdOn..."
          onDateChange={(value:any) => {
            formik?.setFieldValue('createdOn',value)
          }}
          errorMessage={formik?.errors?.createdOn}
        />


      {/* Called From */}
     <CustomInputField
      label='Called From'
      required={true}
        placeholder="Enter Bank Name"
        value={formik.values.calledFrom}
        onChangeText={formik.handleChange('calledFrom')}
        onBlur={formik.handleBlur('calledFrom')}
        errorMessage={formik?.errors?.calledFrom}
      />
       

      {/* Lead Remarks */}
     {
     formik?.values?.loanType == 'businessLoan' &&
     <Text>Lead Remarks</Text>}
     {
      formik?.values?.loanType == 'businessLoan' &&
       <CustomInlineDropdown 
          selectKey="id"
          options={leadRemarks || []}
          value={formik.values.leadRemarks}
          onSelect={(value:any) => formik.setFieldValue('leadRemarks', value)}
          placeholder="Select Lead Remarks"
          style={{ marginBottom: 12 }}
        />
  
      }

      {/* Remarks */}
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
  );
}
)

export default OtherDetailsStep;