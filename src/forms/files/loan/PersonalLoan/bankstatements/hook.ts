import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import moment from "moment"
import { useEffect, useMemo, useState } from "react"

export function useBankStatementsPersonalLoan(data:any,refresh:any) {


      const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`bank statements Saved Successfully`,type:'success'}))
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
            bankStatements: (Array.isArray(data?.bankStatements) && data?.bankStatements?.length > 0) ?  data?.bankStatements?.map((x:any) => ({
              ...x,
              from: x.from
                  ? new Date(moment(x.from, "MM/DD/YYYY").format("YYYY-MM-DD"))
                  : null,
              to: x.to
                  ? new Date(moment(x.to, "MM/DD/YYYY").format("YYYY-MM-DD"))
                  : null,
            }))  :[ {
      name: '',
      accountType: '',
      from: '',
      to: '',
      bankStatements: [],
    }]
          }
        },[data])

        const formik:any = useFormik({
          initialValues:deafaultValues,
          onSubmit:(values:any) => {
            console.log('submitid',);
            
            console.log('values',values);
            
saveBankStatementsSection()
          }
        })



    const addBankStatementsRow = () => {
    let data = {
      name: '',
      accountType: '',
      from: '',
      to: '',
      bankStatements: [],
    };

    let bankStatements = formik?.values?.bankStatements
    bankStatements.push(data)
    formik?.setFieldValue('bankStatements',bankStatements)

  }

  const deleteBankStatementsRow = (index:any) => {

    let bankStatements = formik?.values?.bankStatements

    bankStatements.splice(index,1);

    formik.setFieldValue('bankStatements',bankStatements)
  }

  const saveBankStatementsSection = () => {
    const formData = {
      bankStatements:formik?.values?.bankStatements?.map((x:any) => ({
        ...x,
        from:x?.from ? moment(x?.from).format("MM/DD/YYYY")
                : "",
                  to:x?.to ? moment(x?.to).format("MM/DD/YYYY")
                : "",
      }))
    }
    dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
  }

  return {
    formik,loading,addBankStatementsRow,deleteBankStatementsRow,saveBankStatementsSection,dirty,setDirty
  } 

}