import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";

export function useFinance(data:any,refresh:any) {
  const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`finance statements Saved Successfully`,type:'success'}))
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
             financialReturns: (Array.isArray(data?.financialReturns) && data?.financialReturns?.length > 0)  ? data?.financialReturns :[
    {
      pastIncomeTax: '',
      pastIncomeReturns: [],
      presentIncomeTax: '',
      presentIncomeReturns: [],
    },
  ],
  newCarQuotationFile:data?.newCarQuotationFile ||  [],
  rcCopy:data?.rcCopy || [],

        }
    },[])

    const formik:any = useFormik({
        initialValues:deafaultValues,
        onSubmit:(values:any) => {
 dispatch(putfilesLoanLeads({id:data?.leadId,data:values}))
        }
    })


    return {formik,loading,dirty,setDirty}
}