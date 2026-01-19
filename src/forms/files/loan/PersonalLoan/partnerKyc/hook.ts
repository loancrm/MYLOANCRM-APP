import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import * as Yup from "yup"

export function usePartnerKyc(data:any,refresh:any) {
       const dispatch = useAppDispatch()
            const [dirty,setDirty] = useState(false)
            const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
        
              useEffect(() => {
                
                    if (loanLeadUpdate?.result) {
                      dispatch(showSnackbar({message:`Partner Kyc Saved Successfully`,type:'success'}))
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
                    partnerKycs: ((Array.isArray(data?.partnerKycs) && data?.partnerKycs?.length > 0)) ? data?.partnerKycs : [
    {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      partnerpanCard: [],
      partneraadharCard: [],
      partnerPhoto: [],
      partnervoterId: [],
   
    },
  ]
                }
            },[data])

             const formik:any = useFormik({
                      initialValues:deafaultValues,
                      validationSchema :Yup.object().shape({
  partnerKycs: Yup.array().of(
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

                        const data =  {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      partnerpanCard: [],
      partneraadharCard: [],
      partnerPhoto: [],
      partnervoterId: [],
   
    }

    let partnerKycs = formik?.values?.partnerKycs

    partnerKycs.push(data)

    formik.setFieldValue('partnerKycs',partnerKycs)

                    }

    const deleteRow = (index:any) => {
let partnerKycs = formik?.values?.partnerKycs

    partnerKycs.splice(index,1)

    formik.setFieldValue('partnerKycs',partnerKycs)
    }

    return {formik,loading,dirty,setDirty,addRow,deleteRow}
}