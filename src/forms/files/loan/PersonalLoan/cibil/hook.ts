import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import * as Yup from 'yup'

export function useCibilPersonalLoan(data:any,refresh:any) {
 
      const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`Cibil Saved Successfully`,type:'success'}))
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
                  coApplicantCibil: data?.coApplicantCibil?.length > 0 ? data?.coApplicantCibil  :  [
    {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '', 
      cibilScore: '',
      coApplicantCibilReport: [],
    }, 
  ],
  contactPerson: data?.contactPerson ||'',
      panNumber: data?.panNumber || '',
      aadharNumber: data?.aadharNumber?.toString() || '',
      cibilScore: data?.cibilScore?.toString() || '',
     cibilReport: data?.cibilReport?.length > 0 ? data?.cibilReport : []


            }
        },[data])


        const formik: any = useFormik({
  initialValues: deafaultValues,
  validationSchema: Yup.object().shape({
    panNumber: Yup.string()
      .nullable()
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format")
      .optional(),

    aadharNumber: Yup.string()
      .nullable()
      .matches(/^[2-9]{1}[0-9]{11}$/, "Invalid Aadhaar number")
      .optional(),

    cibilScore: Yup.number()
      .nullable()
      .min(300, "CIBIL must be at least 300")
      .max(900, "CIBIL cannot exceed 900")
      .optional(),

    coApplicantCibil: Yup.array().of(
      Yup.object().shape({
        panNumber: Yup.string()
          .nullable()
          .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format")
          .optional(),

        aadharNumber: Yup.string()
          .nullable()
          .matches(/^[2-9]{1}[0-9]{11}$/, "Invalid Aadhaar number")
          .optional(),

        mobileNumber: Yup.string()
          .nullable()
          .matches(/^[6-9]\d{9}$/, "Invalid mobile number")
          .optional()
      })
    )
  }),

  onSubmit: (values: any) => {
    saveCibilSection();
  }
});




       const saveCibilSection=()=> {
        const values = formik?.values

    let formData = {
    ...values
    };
  
        dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
  
  }

   return {formik,loading,dirty,setDirty}
}