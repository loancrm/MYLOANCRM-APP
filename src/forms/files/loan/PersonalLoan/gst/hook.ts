import { clearFilesUpload, putfilesLoanLeads } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import moment from "moment"
import { useEffect, useMemo, useState } from "react"

export function useGst(data:any,refresh:any) {

      const dispatch = useAppDispatch()
        const [dirty,setDirty] = useState(false)
        const {loanLeadUpdate,loanLeadUpdateError,loanLeadUpdateLoading} = useAppSelector((state:RootState) => state.files)
    
          useEffect(() => {
            
                if (loanLeadUpdate?.result) {
                  dispatch(showSnackbar({message:`gst statements Saved Successfully`,type:'success'}))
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
                gstDetails:((Array.isArray(data?.gstDetails) && data?.gstDetails?.length > 0)) ? data?.gstDetails?.map((x:any) => ({
                    ...x,
                    filingPeriod:x.filingPeriod
                  ? new Date(moment(x.filingPeriod, "MM/DD/YYYY").format("YYYY-MM-DD"))
                  : null
                })) :  [
    {
      operatingState: '',
      year: '',
      month: '',
      filingPeriod: '',
      gst3BSale: '',
      gstDetails: [],
    },
  ],
  gstCertificate:data?.gstCertificate || [],


            }
        },[data])

          const formik:any = useFormik({
                  initialValues:deafaultValues,
                  onSubmit:(values:any) => {
                    console.log('submitid',);
                    
                    console.log('values',values);
                    
                    const formData = {
                        ...values,
                        gstDetails:values?.gstDetails?.map((x:any) => ({
                            ...x,
                            filingPeriod:x?.filingPeriod ? moment(
        x?.filingPeriod
      ).format('MM/DD/YYYY') : null
                        }))
                    }

                       dispatch(putfilesLoanLeads({id:data?.leadId,data:formData}))
                    
                    
                  }
                })


                const addRow = () => {

                    const data = {
                        operatingState: '',
      year: '',
      month: '',
      filingPeriod: '',
      gst3BSale: '',
      gstDetails: [] 
                    }

                    let gstDetails = formik?.values?.gstDetails

                    gstDetails.push(data)

                    formik.setFieldValue('gstDetails',gstDetails)

                }

                const deleteRow = (index:any) => {
 let gstDetails = formik?.values?.gstDetails

                    gstDetails.slice(index,1)

                    formik.setFieldValue('gstDetails',gstDetails)
                }


                return {formik,loading,addRow,deleteRow,dirty,setDirty}



}