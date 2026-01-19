import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import moment from "moment"
import { useEffect, useMemo, useState } from "react"

export function useExsistingLoanPersonalLoan(data:any,refresh:any) {
    const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`Existing loan Saved Successfully`,type:'success'}))
                  dispatch(clearFilesUpload())
                  refresh()
            
                }
            
                if (loanLeadUpdateError) {
                   dispatch(showSnackbar({message:loanLeadUpdateError,type:'error'}))
                 dispatch(clearFilesUpload())
                }
            
            
            },[loanLeadUpdate,loanLeadUpdateError])
        const loading = useMemo(() => {return loanLeadUpdateLoading},[])
    

        const deafaultValues = useMemo(() => {

            return {

                existingLoans:(Array.isArray(data?.existingLoans) && data?.existingLoans?.length > 0) ?
                data?.existingLoans?.map((x:any) => ({
                  ...x,
                  emiClosingDate:x.emiClosingDate
                  ? new Date(moment(x.emiClosingDate, "MM/DD/YYYY").format("YYYY-MM-DD"))
                  : null
                })) : 
                [ { 
                 bankName: '',
      loanType: '',
      emiAmount: '',
      emiClosingDate: ''}]
            }
        },[data])


        const formik:any = useFormik({
            initialValues:deafaultValues,
            enableReinitialize:true,
            onSubmit:(values:any) => {
saveExistingLoans()
            }
        })


    const addExistingLoansRow = () => {
    let data = {
      bankName: '',
      loanType: '',
      emiAmount: '',
      emiClosingDate: '',
    };

    let existingLoans = formik?.values?.existingLoans
    
    existingLoans.push(data);

    formik.setFieldValue('existingLoans',existingLoans)
  }
 const deleteExistingLoansRow = (index:any) => {
       let existingLoans = formik?.values?.existingLoans
    existingLoans.splice(index, 1);
     formik.setFieldValue('existingLoans',existingLoans)
  }

  const saveExistingLoans = () => {
       let existingLoans = formik?.values?.existingLoans
    const formData = {
        existingLoans:existingLoans?.map((x:any) => ({
            ...x,
            emiClosingDate:x?.emiClosingDate ? moment(
       x?.emiClosingDate
      ).format('MM/DD/YYYY') : null
        }))
    }

      dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
      
  }


  return {
    formik,loading,dirty,setDirty,addExistingLoansRow,deleteExistingLoansRow
  }

}