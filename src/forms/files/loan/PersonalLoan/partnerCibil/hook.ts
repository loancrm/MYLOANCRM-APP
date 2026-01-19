import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import * as Yup from "yup"

export function usePartnerCibil(data:any,refresh:any) {
       const dispatch = useAppDispatch()
            const [dirty,setDirty] = useState(false)
            const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
        
              useEffect(() => {
                
                    if (loanLeadUpdate?.result) {
                      dispatch(showSnackbar({message:`Partner Cibil Saved Successfully`,type:'success'}))
                      dispatch(clearFilesUpload())
                      refresh()
                
                    }
                
                    if (loanLeadUpdateError) {
                       dispatch(showSnackbar({message:loanLeadUpdateError,type:'error'}))
                     
                    }
                
                
                },[loanLeadUpdate,loanLeadUpdateError])
            const loading = useMemo(() => {return loanLeadUpdateLoading},[])
              
            const deafaultValues = useMemo(() => {

                return {
                    partnerCibil: ((Array.isArray(data?.partnerCibil) && data?.partnerCibil?.length > 0)) ? data?.partnerCibil : [
   { name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      partnerCibilReport: [],}
  ]
                }
            },[data])

             const formik:any = useFormik({
                      initialValues:deafaultValues,
                      validationSchema :Yup.object().shape({
  partnerCibil: Yup.array().of(
    Yup.object().shape({
      name: Yup.string().nullable(),
      
      // PAN VALIDATION (Optional → but must be valid format)
      panNumber: Yup.string()
        .nullable()
        .matches(
          /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
          "Invalid PAN format"
        )
        .optional(),

      // AADHAAR VALIDATION (Optional → but must be valid format)
      aadharNumber: Yup.string()
        .nullable()
        .matches(/^\d{12}$/, "Aadhaar must be 12 digits")
        .optional(),

      mobileNumber: Yup.string()
        .nullable()
        .matches(/^[6-9]\d{9}$/, "Invalid mobile number"),

      partnerpanCard: Yup.array().nullable(),
      partneraadharCard: Yup.array().nullable(),
      partnerPhoto: Yup.array().nullable(),
      partnervoterId: Yup.array().nullable(),
    })
  ),
}),

                      onSubmit:(values:any) => {
                        console.log('submitid',);
                        
                        console.log('values',JSON.stringify(values));
                         dispatch(putfilesLoanLeads({id:data?.leadId,data:values}))
                        
                      }
                    })

                    const addRow = () => {

                        const data =     { name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      partnerCibilReport: [],}

    let partnerCibil = formik?.values?.partnerCibil

    partnerCibil.push(data)

    formik.setFieldValue('partnerCibil',partnerCibil)

                    }

    const deleteRow = (index:any) => {
let partnerCibil = formik?.values?.partnerCibil

    partnerCibil.splice(index,1)

    formik.setFieldValue('partnerCibil',partnerCibil)
    }

    return {formik,loading,dirty,setDirty,addRow,deleteRow}
}