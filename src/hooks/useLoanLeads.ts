import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { clearLeadsCreate, fetchLoanLeadById, postCreateAnLoanLead, postUpdateLoanLead } from "../features/leads/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { fetchUsers } from "../features/users/sllice";
import { RootState } from "../store/store";
import { LeadFormvalidationSchemas } from "../validation/leadForm";
import { addressDetailsSchema, applicantDetailsSchema, employmentDetailsSchema, loanRequirementSchema, otherDetailsSchema } from "../validation/loanLeads";
import { useAppDispatch, useAppSelector } from "./hook";


const intialValuesForPersonalLoan = {
  "accountId": "",
  "loanType": "",
  "employmentStatus": "",
  "businessName": "",
  "businessEntity": "",
  "businessVintage": "",
  "natureofBusiness": "",
  "product": "",
  "businessTurnover": "",
  "contactPerson": "", // applicant deatils required
  "designation": "", // Employment Details required
  "salary": "", // Employment Details required
  "companyName": "", // Employment Details required
  "jobExperience": "",// Employment Details required
  "primaryPhone": "", // applicant details required
  "secondaryPhone": "", // applicant details not required
  "email": "",     // applicant details not required 
  "addressLine1": "", // address details no required
  "addressLine2": "", // address details no required
  "city": "", // address details required
  "state": "", //address details   not required
  "pincode": "", //address details   not required
  "companyAddress": "",// Employment Details required
  "loanRequirement": "", // Loan Requirement not required
  "propertyType": "", // Other Details required
  "propertyValue": "", // 
  "propertyLocation": "",
  "hadOwnHouse": "",
  "existingLoanDetails": "",// Other Details required
  "calledFrom": "", // Other Details required
  "referenceNo": "",
  "aadharNumber": "",
  "panNumber": "",
  "aadharCard": "",
  "panCard": "",
  "photo": "",
  "voterId": "",
  "coApplicantName": "",
  "coApplicantRelation": "",
  "coApplicantPancard": "",
  "coApplicantAadharcard": "",
  "coApplicantPhoto": "",
  "coApplicantVoterId": "",
  "gstCertificate": "",
  "companyId": "",
  "cibilScore": "",
  "cibilReport": "",
  "residenceProof": "",
  "otherDocuments": "",
  "existingLoans": "",
  "financialReturns": "",
  "paySlips": "",
  "bankStatements": "",
  "saleAgreement": "",
  "saleDeed": "",
  "gstDetails": "",
  "sourcedBy": "", // Other Details required
  "sourcedByName": "",// Other Details required need ti check in teh backend
  "leadSource": "", // Other Details not requred
  "leadInternalStatus": "",
  "lastLeadInternalStatus": "",
  "remarks": "", // Other Details required
  "createdOn":'' // other details not required
 

}


const intialValuesForHomeLoan = {
  "accountId": "",
  "loanType": "",
  "employmentStatus": "", // Select Employment Type tabs
  "businessName": "",
  "businessEntity": "",
  "businessVintage": "",
  "natureofBusiness": "",
  "product": "",
  "businessTurnover": "",
  "contactPerson": "", // applicant deatils required /
  "designation": "", // Employment Details required /
  "salary": "", // Employment Details required /
  "companyName": "", // Employment Details required /
  "jobExperience": "",// Employment Details required /
  "primaryPhone": "", // applicant details required /
  "secondaryPhone": "", // applicant details not required /
  "email": "",     // applicant details not required /
  "addressLine1": "", // address details no required /
  "addressLine2": "", // address details no required /
  "city": "", // address details required /
  "state": "", //address details   not required /
  "pincode": "", //address details   not required /
  "companyAddress": "",// Employment Details required /
  "loanRequirement": "", // Loan Requirement not required /
  "propertyType": "", // Other Details required /
  "propertyValue": "", // 
  "propertyLocation": "",
  "hadOwnHouse": "",
  "existingLoanDetails": "",// Other Details required /
  "calledFrom": "", // Other Details required /
  "referenceNo": "",
  "aadharNumber": "",
  "panNumber": "",
  "aadharCard": "",
  "panCard": "",
  "photo": "",
  "voterId": "",
  "coApplicantName": "",
  "coApplicantRelation": "",
  "coApplicantPancard": "",
  "coApplicantAadharcard": "",
  "coApplicantPhoto": "",
  "coApplicantVoterId": "",
  "gstCertificate": "",
  "companyId": "",
  "cibilScore": "",
  "cibilReport": "",
  "residenceProof": "",
  "otherDocuments": "",
  "existingLoans": "",
  "financialReturns": "",
  "paySlips": "",
  "bankStatements": "",
  "saleAgreement": "",
  "saleDeed": "",
  "gstDetails": "",
  "sourcedBy": "", // Other Details required /
  "sourcedByName": "",// Other Details required need ti check in teh backend
  "leadSource": "", // Other Details not requred /
  "leadInternalStatus": "",
  "lastLeadInternalStatus": "",
  "remarks": "", // Other Details required /
   "createdOn":'' // other details not required /
 

}


const intialValuesForMortageLoadns = {
 
  "loanType": "",
  "employmentStatus": "", // Select Employment Type tabs
  "businessName": "",
  "businessEntity": "",
  "businessVintage": "",
  "natureofBusiness": "",
  "product": "",
  "businessTurnover": "",
  "contactPerson": "", // applicant deatils required /
  "designation": "", // Employment Details required /
  "salary": "", // Employment Details required /
  "companyName": "", // Employment Details required /
  "jobExperience": "",// Employment Details required /
  "primaryPhone": "", // applicant details required /
  "secondaryPhone": "", // applicant details not required /
  "email": "",     // applicant details not required /
  "addressLine1": "", // address details no required /
  "addressLine2": "", // address details no required /
  "city": "", // address details required /
  "state": "", //address details   not required /
  "pincode": "", //address details   not required /
  "companyAddress": "",// Employment Details required /
  "loanRequirement": "", // Loan Requirement not required /
  "propertyType": "",  //it comes in loan requiremet in mortage
  "propertyValue": "", // loan requiremtns in mortage
  "propertyLocation": "", // loadn requirement in mortage
  "hadOwnHouse": "",// Other Details required /
  "existingLoanDetails": "",// Other Details required /
  "calledFrom": "", // Other Details required /
 

  
  "sourcedBy": "", // Other Details required /
  "sourcedByName": "",// Other Details required need ti check in teh backend
  "leadSource": "", // Other Details not requred /
  "leadInternalStatus": "",
  "lastLeadInternalStatus": "",
  "remarks": "", // Other Details required /
   "createdOn":'' // other details not required /
 

}


export function useLoanLeads(navigation:any, loanType:any,leadId:any) {


  
  

 const dispatch = useAppDispatch()
  const [currentStep,setCurrentStep] = useState(0)
   const [validationSchema, setValidationSchema] = useState<any>(
    applicantDetailsSchema
  );
const {users} = useAppSelector((state:RootState) => state?.users)
const {updateLead,updateLeadError, createLoanLead,leadDetails,createLeadLoading,createLoanLeadError} = useAppSelector((state:RootState) => state.leads)
useEffect(() => { 
    dispatch(fetchUsers(0))
  },[dispatch])

  useEffect(() => {

    if (updateLead) {
                   dispatch(clearLeadsCreate()) 
                   formik.resetForm()
                    dispatch(showSnackbar({ message: 'lead created Successfully...!', type: 'success' }));
      
                             navigation.navigate('Leads')
    }

    if (createLoanLead) {
                   dispatch(clearLeadsCreate()) 
                   formik.resetForm()
                    dispatch(showSnackbar({ message: 'lead created Successfully...!', type: 'success' }));
                             navigation.navigate('Leads')
    }

    if (updateLeadError || createLoanLeadError) {
      dispatch(showSnackbar({ message: 'An Error occured...!', type: 'failure' }));
    }

  },[updateLead,updateLeadError,createLoanLead,createLoanLeadError])


    useEffect(() => {
        if (leadId) {
            dispatch(fetchLoanLeadById(leadId))
        }
    },[!!leadId])

        let lead = useMemo(() => {
            if (leadDetails?.length > 0) {
                return leadDetails[0]
            }
            return {}} ,[leadDetails] )
      
            


  const stepSchemas = [
  applicantDetailsSchema,
  addressDetailsSchema,
  employmentDetailsSchema,
  loanRequirementSchema,
  otherDetailsSchema,
];
 

function getValidationSchema(step: number) {
  return stepSchemas[step];
}

  function updateValidationSchema(employmentStatus: string, step: number) {
    if (employmentStatus === "self-employed") {
      setValidationSchema(LeadFormvalidationSchemas[step]);
    } else {
      setValidationSchema(getValidationSchema(step));
    }
  }





  const formik = useFormik({
    initialValues:{
      "loanType": lead?.loanType || loanType,
  "employmentStatus": lead?.employmentStatus || '', // Select Employment Type tabs
  "businessName": lead?.businessName || '',
  "businessEntity": lead?.businessEntity || '',
  "businessVintage": lead?.businessVintage || '',
  "natureofBusiness": lead?.natureofBusiness || '',
  "product": lead?.product || '',
  "businessTurnover": lead?.businessTurnover || '',
  "contactPerson": lead?.contactPerson || '', // applicant deatils required /
  "designation": lead?.designation || '', // Employment Details required /
  "salary": lead?.salary?.toString() || '', // Employment Details required /
  "companyName": lead?.companyName || '', // Employment Details required /
  "jobExperience": lead?.jobExperience?.toString() || '',// Employment Details required /
  "primaryPhone": lead?.primaryPhone?.toString() || '', // applicant details required /
  "secondaryPhone": lead?.secondaryPhone?.toString() || "", // applicant details not required /
  "email": lead?.email || "",     // applicant details not required /
  "addressLine1": lead?.addressLine1 || "", // address details no required /
  "addressLine2": lead?.addressLine2 || "", // address details no required /
  "city": lead?.city || "", // address details required /
  "state": lead?.state || "", //address details   not required /
  "pincode": lead?.pincode || "", //address details   not required /
  "companyAddress": lead?.companyAddress || "",// Employment Details required /
  "loanRequirement": lead?.loanRequirement?.toString() || "", // Loan Requirement not required /
  "propertyType": lead?.propertyType || "",  //it comes in loan requiremet in mortage
  "propertyValue": lead?.propertyValue || "", // loan requiremtns in mortage
  "propertyLocation": lead?.propertyLocation || "", // loadn requirement in mortage
  "hadOwnHouse": lead?.hadOwnHouse ||   "",// Other Details required /
  "existingLoanDetails": lead?.existingLoanDetails || '',// Other Details required /
  "calledFrom": lead?.calledFrom || '', // Other Details required /
 

  
  "sourcedBy": lead?.sourcedBy || "", // Other Details required /
  "sourcedByName": lead?.sourcedByName || "",// Other Details required need ti check in teh backend
  "leadSource": lead?.leadSource || "", // Other Details not requred /
  "leadInternalStatus": lead?.leadInternalStatus || "",
  "lastLeadInternalStatus": lead?.lastLeadInternalStatus || "",
  "remarks": lead?.remarks ||  "", // Other Details required /
   "createdOn":(lead?.createdOn ? lead?.createdOn?.split('T')[0] : null) || null  // other details not required /
     

    }, 
      validationSchema: 
        validationSchema
,

    enableReinitialize:true,
  validateOnChange: true,
  validateOnBlur: true,
    onSubmit:(values:any) => {
    
    
   

       if (currentStep < stepSchemas.length - 1) {
        
            setCurrentStep(currentStep + 1)
          }
          else {
            if (leadId) {
                 dispatch(postUpdateLoanLead({id:leadId, data:values}))
                   
              }
              else {
              dispatch(postCreateAnLoanLead(values))
          }
          }


    }
  })


    useEffect(() => {
    updateValidationSchema(formik?.values?.employmentStatus,currentStep)
  },[formik?.values?.employmentStatus,currentStep])





  return {formik,currentStep,setCurrentStep,users}

}