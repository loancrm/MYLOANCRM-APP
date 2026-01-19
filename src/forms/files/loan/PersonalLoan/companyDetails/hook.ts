import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";

export function usePersonLoanCompanyDetails(data:any,refresh:any) {
    const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`Company details Saved Successfully`,type:'success'}))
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
            companyId:((Array.isArray(data?.companyId) && data?.companyId?.length > 0)) ? data?.companyId : [],
            companyName:data?.companyName || '',
            form16:((Array.isArray(data?.form16) && data?.form16?.length > 0)) ? data?.form16 : [],
            graduationCertificate:((Array.isArray(data?.graduationCertificate) && data?.graduationCertificate?.length > 0)) ? data?.graduationCertificate : [],
            membershipCertificate:((Array.isArray(data?.membershipCertificate) && data?.membershipCertificate?.length > 0)) ? data?.membershipCertificate : [],
            newCarQuotationFile:((Array.isArray(data?.newCarQuotationFile) && data?.newCarQuotationFile?.length > 0)) ? data?.newCarQuotationFile : [],
            paySlips:((Array.isArray(data?.paySlips) && data?.paySlips?.length > 0)) ? data?.paySlips?.map((x:any) => ({
                ...x,
                date:x.date
                                  ? new Date(moment(x.date, "MM/DD/YYYY").format("YYYY-MM-DD"))
                                  : null,
            })) : [{
                date:null,
                paySlips:[],
                salary:''
            }],
            pgCertificate:((Array.isArray(data?.pgCertificate) && data?.pgCertificate?.length > 0)) ? data?.pgCertificate : [],
            practicingCertificate:((Array.isArray(data?.practicingCertificate) && data?.practicingCertificate?.length > 0)) ? data?.practicingCertificate : [],
            rcCopy:((Array.isArray(data?.rcCopy) && data?.rcCopy?.length > 0)) ? data?.rcCopy : []
        }
    },[data])

    const formik:any = useFormik({
        initialValues:deafaultValues,
        enableReinitialize:true,
        onSubmit:(values:any) => {

            const formData = {
                ...values,
                paySlips:Array.isArray( values?.paySlips) ?  
                values?.paySlips?.map((x:any) => ({
                    ...x,
                    date:x?.date ? moment(
                           x?.date
                          ).format('MM/DD/YYYY') : null,
               
                }))
                : []
            }


             dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
                 
        }
    })

    const addRow = () => {
        const data = {
                date:null,
                paySlips:[],
                salary:''
            }

            let paySlips = formik?.values?.paySlips

            paySlips.push(data)
            
            formik.setFieldValue('paySlips',paySlips)
    }

    const deleteRow = (index:any) => {
  let paySlips = formik?.values?.paySlips

            paySlips.slice(index,1)
            
            formik.setFieldValue('paySlips',paySlips)
    }

    return {
        formik,loading,dirty,setDirty,addRow,deleteRow
    }

}
