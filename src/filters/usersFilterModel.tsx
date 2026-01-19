import React, { useEffect } from 'react'
import FilterModal from '../modal/filterModal'
import CustomInputField from '../ui/customTextField'
import { useAppDispatch, useAppSelector } from '../hooks/hook'
import { getUserRoles } from '../features/users/sllice'
import { RootState } from '../store/store'
import CustomInlineDropdown from '../ui/customInlineDropDown'
import CustomDatePicker from '../ui/reUsbaleDatePicker'

interface Props {
    open:any,handler:any,formik:any,resetFilters:any
}

export default function UsersFilterModel({open,handler,formik,resetFilters}:Props) {
    const dispatch = useAppDispatch()
    const {
        userRoles
    } = useAppSelector((state:RootState) => state.users)

    useEffect(() => {
        dispatch(getUserRoles())
    },[dispatch])
  
    return (
     <FilterModal 
           visible={open} 
           onClose={handler}  
            handleApplyFilters={() => {
              formik?.handleSubmit()
              handler()
            }}
            handleResetFilters={() => {
                resetFilters()
                handler()
            }}        
           >

               <CustomInputField
          label="Employee Id"
          value={formik?.values['userId-like']}
          placeholder="Enter Employee Id"
          onChangeText={(value) => formik?.setFieldValue('userId-like',value)}
        />

          <CustomInputField
          label="Employee Name"
          value={formik?.values['name-like']}
          placeholder="Enter Employee Name"
          onChangeText={(value) => formik?.setFieldValue('name-like',value)}
        />

            
         <CustomInlineDropdown 
          selectKey="id"
          options={userRoles || []}
          value={formik?.values['userType-like']}
          onSelect={(value:any) => formik?.setFieldValue('userType-like',value)}
          placeholder="Employee Designation"
          style={{ marginBottom: 12 }}
        />

        
<CustomDatePicker
          label="From Date"
          initialDate={formik?.values['addedOn-gte']}
          placeholder="Select from date..."
          onDateChange={(value:any) => formik?.setFieldValue('addedOn-gte',value)}
        />

        <CustomDatePicker
          label="to Date"
          initialDate={formik?.values['addedOn-lte']}
          placeholder="Select to date..."
           onDateChange={(value:any) => formik?.setFieldValue('addedOn-lte',value)}
        />

   <CustomInputField
          label="Password"
          value={formik?.values['phone-like']}
          placeholder="Enter password"
          onChangeText={(value) => formik?.setFieldValue('phone-like',value)}
        />

          <CustomInputField
          label="Email"
          value={formik?.values['email-like']}
          placeholder="Enter Email"
          onChangeText={(value) => formik?.setFieldValue('email-like',value)}
        />

<CustomDatePicker
          label="joining Date"
          initialDate={formik?.values['joiningDate-like']}
          placeholder="Select joining Date"
           onDateChange={(value:any) => formik?.setFieldValue('joiningDate-like',value)}
        />

        <CustomDatePicker
          label="created On"
          initialDate={formik?.values['addedOn-like']}
          placeholder="Select added on Date"
           onDateChange={(value:any) => formik?.setFieldValue('addedOn-like',value)}
        />
            
           </FilterModal>
  )
}
