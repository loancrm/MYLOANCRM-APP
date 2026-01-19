import { useFormik } from "formik";
import React from "react";
import FilterModal from "../modal/filterModal";
import CustomInputField from "../ui/customTextField";


const BankersPageFilters = React.memo(({open,handler,applyFilters}:any) => {


    const formik = useFormik({
        initialValues:{
            "search":''
        },
        onSubmit:(values:any) => {
   applyFilters(values)
   handler()
        }
    })

    return (
<FilterModal 
           visible={open} 
           onClose={handler}  
            handleApplyFilters={() => formik?.handleSubmit()}
            handleResetFilters={() => {
                applyFilters({})
                formik?.resetForm()
                handler()
            }}         
           >

             <CustomInputField
          label="Search"
          value={formik?.values?.search}
          placeholder="Search Lenders with Bank Name"
          onChangeText={(value:any) => formik?.setFieldValue('search',value)}
        />
            </FilterModal>
    )
})

export default BankersPageFilters