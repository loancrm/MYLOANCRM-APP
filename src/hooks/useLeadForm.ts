import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import * as Yup from 'yup';
import { clearLeadsCreate, fetchLeadById, fetchLeads, fetchLeadsCount, postCreateLead, postUpdateLead } from "../features/leads/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { fetchUsers } from "../features/users/sllice";
import { RootState } from "../store/store";
import { cleanObject } from "../utills/cleanObject";
import { useAppDispatch, useAppSelector } from "./hook";
import useDecodedUser from "./useDecodedUser";
 
export function useLeadsForm(leadId?:any,from?:any) {
const navigation:any = useNavigation() 
    const dispatch = useAppDispatch()
 const {leadDetails,leadDetailsLoading,leadDetailsError,
createLeadLoading,createLeadError,createLead,
updateLeadLoading,updateLeadError,updateLead

 } = useAppSelector((state:RootState) => state.leads)

 console.log('leadid',leadId);
  const { user, loading:ul } = useDecodedUser();

    const userRole = useMemo(() => {
      return user?.userType ? user?.userType?.toString() : '' 
    },[user, ul ])

     const refreshData = ()  =>{
 
           const fil1 = {
          from:0,
       count:10,
       'leadInternalStatus-eq':1,
       'sourcedBy-eq':['3']?.includes(userRole) ? user?.id : ''

     
       }
 
       
     
 
           dispatch(fetchLeads(cleanObject( fil1)));
    dispatch(fetchLeadsCount(cleanObject( fil1)))
         
     }

 const loading = useMemo(() => {
  return createLeadLoading || updateLeadLoading
 },[createLeadLoading , updateLeadLoading])
 
        useEffect(() => {
            if (leadId) {
                dispatch(fetchLeadById(leadId))
            }
        },[!!leadId])

        useEffect(() => {
            if (createLead) {
                    dispatch(showSnackbar({ message: 'lead Created Successfully...!', type: 'success' }));
                                           dispatch(clearLeadsCreate()) 
                                           refreshData()
                                           setStep(0)
                                             formik.resetForm()
                                             navigation.navigate(from ? from : 'LeadsList')
            }

            if (updateLead) {
                 dispatch(showSnackbar({ message: 'lead Updated Successfully...!', type: 'success' }));
                           dispatch(clearLeadsCreate()) 
                           refreshData()
                             formik.resetForm()
                             navigation.navigate(from ? from : 'LeadsList')
            }

            if (createLeadError || updateLeadError) {
                  dispatch(showSnackbar({ message: 'An Error occured...!', type: 'error' }));
      
            }
        },[createLead,updateLead,createLeadError,updateLeadError])


    const LeadFormvalidationSchemas = [
Yup.object({
 businessName: Yup.string().required('Business Name is required'),
 businessEntity: Yup.string().required('Business Entity is required'),
 businessOperatingSince: Yup.string().required('Business Operating Since is required'),
 natureOfBusiness: Yup.string().required('Nature of Business is required'),
  product: Yup.string().required('Product is required'),
  businessTurnover: Yup.string().required('Business Turnover is required'),
  
}), 

Yup.object({
 addressLine1: Yup.string(),
  addressLine2: Yup.string(),
  city: Yup.string().required('City is required'),
  state: Yup.string(),
  pincode: Yup.string(), 
}), 
Yup.object({
contactPerson: Yup.string().required('Contact Person is required'),
   primaryPhone: Yup.string()
    .required('Primary Phone is required')
    .min(10, 'Primary Phone must be at least 10 digits'),
  secondaryPhone: Yup.string(),
 businessEmail: Yup.string().email('Invalid email address'),
  
}),
Yup.object({
 loanRequirement: Yup.string(),
  odRequirement: Yup.string(),
}),
Yup.object({
 hadOwnHouse: Yup.string().required('Had Own House is required'),
   existingLoanDetails: Yup.string().required('Existing Loan Details is required'),
  leadSource: Yup.string(),
  sourcedBy: Yup.string().required('Sourced By is required'),
  createdOn: Yup.string(),
 calledFrom: Yup.string().required('Called From is required'),
  leadRemarks: Yup.string().required('Lead Remarks are required'),
  remarks: Yup.string().required('Remarks are required'),
})

    ]

    
    const [step,setStep] = useState(0)

      let lead = useMemo(() => {
        if (leadDetails?.length > 0) {
            return leadDetails[0]
        }
        return {}} ,[leadDetails] )

console.log('leaddata',lead)
        
    const defaultValues = useMemo(() => {

        if (lead) {
             return {
             businessName: lead?.businessName || '',
      businessEmail:lead?.businessEmail|| '',
      contactPerson: lead?.contactPerson|| '',
      existingLoanDetails: lead?.existingLoanDetails?.toString() || '',
      primaryPhone: lead?.primaryPhone?.toString() || '',
      secondaryPhone: lead?.secondaryPhone?.toString() || '',
      addressLine1: lead?.addressLine1 || '',
      addressLine2: lead?.addressLine2 || '',
      city: lead?.city || '',
      state: lead?.state || '',
      pincode: lead?.pincode?.toString() || '',
      leadSource: lead?.leadSource || '',
      sourcedBy: lead?.sourcedBy || '',
      businessEntity: lead?.businessEntity || '',
      businessTurnover: lead?.businessTurnover?.toString() || '',
      natureOfBusiness: lead?.natureOfBusiness || '',
      product: lead?.product || '',
      businessOperatingSince: lead?.businessOperatingSince?.toString() || '',
      createdOn:  lead.createdOn
                        ? new Date(moment(lead?.createdOn, "MM/DD/YYYY").format("YYYY-MM-DD"))
                        : null,
      hadOwnHouse: lead?.hadOwnHouse || '',  
      loanRequirement: lead?.loanRequirement?.toString() || '',
      odRequirement: lead?.odRequirement?.toString() || '',
      calledFrom: lead?.calledFrom || '',
      remarks: lead?.remarks || '',
      leadRemarks: lead?.leadRemarks || '', 
        } 
        }     
        
        
        return {
             businessName: '',
      businessEmail: '',
      contactPerson: '',
      existingLoanDetails: '',
      primaryPhone: '',
      secondaryPhone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      leadSource: '',
      sourcedBy: '',
      businessEntity: '',
      businessTurnover: '',
      natureOfBusiness: '',
      product: '',
      businessOperatingSince: '',
      createdOn: '',
      hadOwnHouse: '',
      loanRequirement: '',
      odRequirement: '',
      calledFrom: '',
      remarks: '',
      leadRemarks: '',
        }
    },[lead])

     

    const formik = useFormik({
        initialValues:{
            ...defaultValues 
        },
         enableReinitialize:true,
         validateOnChange:true,
         validateOnMount:true,
          validationSchema: LeadFormvalidationSchemas[step],
        onSubmit:(values:any) => {
            if (step < LeadFormvalidationSchemas.length - 1) {
                  setStep(step + 1)
                }
                else {
                  console.log('mycreatedon',values?.createdOn);
                  
                    if (leadId) {
 dispatch(postUpdateLead({id:leadId, data:{...values,createdOn: values?.createdOn
  ? moment(values?.createdOn).format("YYYY-MM-DD HH:mm:ss")
  : ""
}}))
                    }
                    else {
 dispatch(postCreateLead({...values,createdOn: values?.createdOn
  ? moment(values?.createdOn).format("YYYY-MM-DD HH:mm:ss")
  : ""
}))
                    }
                }
        }
    })

       useEffect(() => {
            dispatch(fetchUsers(0))
        },[dispatch])

      useEffect(() => {
        if (['3']?.includes(userRole)) {

          formik.setFieldValue('sourcedBy',user?.id)

        }
      },[user,userRole])




    return {formik,step,setStep,loading,lead}
}




