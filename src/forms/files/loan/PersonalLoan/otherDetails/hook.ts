import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"

 
 export function usePersonalLoanOtherDetails(data:any,refresh:any) {
 const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`Other Details Saved Successfully`,type:'success'}))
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
                residenceProof:(Array(data?.residenceProof) && data?.residenceProof?.length > 0) ? data?.residenceProof : [],
                otherDocuments:(Array(data?.otherDocuments) && (data?.otherDocuments?.length > 0)) ? data?.otherDocuments : [{
                    name:'',
                    otherDocuments:[]
                }]
            }
        },[data])

        const formik:any = useFormik({
            initialValues:deafaultValues,
            onSubmit:(values:any) => {

                const formData = values

                 dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
                     

            }
        })
    

        const addRow = () => {
            let otherDocuments = formik?.values?.otherDocuments

            const data = {
                 name:'',
                    otherDocuments:[]
            }

            otherDocuments.push(data)

            formik.setFieldValue('otherDocuments',otherDocuments)

        }

        const deleteRow = (index:any) => {

             let otherDocuments = formik?.values?.otherDocuments


            otherDocuments.splice(index,1)

            formik.setFieldValue('otherDocuments',otherDocuments)
        }

        return {formik,loading,dirty,setDirty,addRow,deleteRow}


 }