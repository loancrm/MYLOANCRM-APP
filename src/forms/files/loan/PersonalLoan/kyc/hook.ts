import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from 'yup';
 

 export function usePersonalLoanKyc(data:any,id:any,refresh:any) {
    const dispatch = useAppDispatch()
    const [dirty,setDirty] = useState(false)
    const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)

      useEffect(() => {
        
            if (loanLeadUpdate?.result) {
              dispatch(showSnackbar({message:`Kyc's Saved Successfully`,type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (loanLeadUpdateError) {
               dispatch(showSnackbar({message:loanLeadUpdateError,type:'error'}))
             
            }
        
        
        },[loanLeadUpdate,loanLeadUpdateError])
    const loading = useMemo(() => {return loanLeadUpdateLoading},[])

    const defaultValues = useMemo(() => {
        return {
contactPerson:data?.contactPerson || '',
      panNumber:data?.panNumber || '',
      aadharNumber:data?.aadharNumber?.toString() || '',
      coApplicantRelation:data?.coApplicantRelation || '',
      coApplicantName:data?.coApplicantName || '',

       panCard:data?.panCard || [],
      aadharCard:data?.aadharCard || [],
      photo:data?.photo || [],
      voterId:data?.voterId ||[],
      coApplicantPancard:data?.coApplicantPancard || [],
      coApplicantAadharcard:data?.coApplicantAadharcard || [],
      coApplicantPhoto:data?.coApplicantPhoto || [],
      coApplicantVoterId:data?.coApplicantVoterId ||[],
        }
    },[data])

    const formik = useFormik({
        initialValues:defaultValues,
        validationSchema:Yup.object().shape({
panNumber: Yup.string()
  
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Enter valid PAN number (ABCDE1234F)")
    .required("PAN number is required"),

  aadharNumber: Yup.string()
    
    .matches(/^[0-9]{12}$/, "Aadhar must be 12 digits")
    .required("Aadhar number is required"),

        }),
        onSubmit:(values:any) => {

          console.log('allmyfiles',JSON.stringify(values));
          

saveKycsSection()
        }
    })


    const saveKycsSection = () => {

        const values = formik?.values

    let formData = {
      ...values
    };


    dispatch(putfilesLoanLeads({id:id,data:formData}))
    
  
  }



    return {formik,loading,dirty,setDirty}
 

 }