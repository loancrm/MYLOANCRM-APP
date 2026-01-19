import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from "yup";
import { clearLeadsCreate, fetchLoanLeadById, fetchLoanLeads, fetchLoanLeadsCount, postCreateAnLoanLead, postUpdateLoanLead } from "../features/leads/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { RootState } from "../store/store";
import { useAppDispatch, useAppSelector } from "./hook";

export function useLoanLeads(loanType: string,leadId?:any) {
  const dispatch = useAppDispatch();
  const navigation:any = useNavigation()

  const refechData = ()  =>{
    const filters = {
      from:0,
      count:10,
      'leadInternalStatus-eq':1,
      'loanType-eq':loanType
    }
  dispatch(fetchLoanLeads(filters));
    dispatch(fetchLoanLeadsCount(filters))

  }

  const { leadDetails ,updateLead,updateLeadError,updateLeadLoading,createLoanLeadLoading,createLoanLeadError,createLoanLead} = useAppSelector((state: RootState) => state.leads);
  const loading = useMemo(() => {
    return updateLeadLoading || createLoanLeadLoading
  },[updateLeadLoading,createLoanLeadLoading])
       useEffect(() => {
        dispatch(clearLeadsCreate())
          if (leadId) {
              
              dispatch(fetchLoanLeadById(leadId))
          }
      },[!!leadId])
  const [step,setStep] = useState(0)
  let lead = useMemo(() => {
    if (leadDetails?.length > 0) {
      return leadDetails[0];
    }
    return {};
  }, [leadDetails]);



  const LeadFormvalidationSchemas = [
    Yup.object({
      contactPerson: Yup.string().required("Contact Person is required"),
      primaryPhone: Yup.string()
        .required("Primary Phone is required")
        .min(10, "Primary Phone must be at least 10 digits"),
      secondaryPhone: Yup.string(),
      businessEmail: Yup.string().email("Invalid email address"),
    }),
    Yup.object({
     addressLine1: Yup.string(),
      addressLine2: Yup.string(),
      city: Yup.string().required('City is required'),
     
      pincode: Yup.string(),
    }), 

    Yup.object({
      companyName: Yup.string().trim().required('companyName is required'),
      designation: Yup.string().trim().required('designation is required'),
      salary: Yup.number().required('Salary is required').typeError('Salary must be a number'),
      jobExperience: Yup.string().trim().required('jobExperience is required'),
      companyAddress: Yup.string().trim().required('companyAddress is required'),
    }),
    Yup.object({
      loanRequirement: Yup.string().trim(),
    }),
    Yup.object({
      hadOwnHouse: Yup.string().trim().required('hadOwnHouse is required'),
      existingLoanDetails: Yup.string().trim().required('existingLoanDetails is required'),
      leadSource: Yup.string().trim().required('leadSource is required'),
      sourcedBy: Yup.string().trim().required('sourcedBy is required'),
      // createdOn: yup
      //   .string() 
      //   .trim()
      //   .matches(dateRegex, "Date must be in the format dd-mm-yyyy")
      //   .required("Created On date is required"), // optional
      calledFrom: Yup.string().trim().required('calledFrom is required'),
      remarks: Yup.string().trim().required('remarks is required'),
    })
  ];

  const validationSteps = [
    Yup.object({
     businessName: Yup.string().required('Business Name is required'),
     businessEntity: Yup.string().required('Business Entity is required'),
     businessVintage: Yup.string().required('Business Operating Since is required'),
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
      remarks: Yup.string().required('Remarks are required'),
    })

  ]


    useEffect(() => {
  
      if (updateLead) {
                     dispatch(clearLeadsCreate()) 
                     formik.resetForm()
                      dispatch(showSnackbar({ message: 'lead updated Successfully...!', type: 'success' }));
                      refechData()  
                      setStep(0)      
                      navigation.navigate('LeadsList')
      }
  
      if (createLoanLead) {
                     dispatch(clearLeadsCreate()) 
                     formik.resetForm()
                      dispatch(showSnackbar({ message: 'lead created Successfully...!', type: 'success' }));
                     refechData()
                     setStep(0)
                      navigation.navigate('LeadsList')
      }
  
      if (updateLeadError || createLoanLeadError) {
        dispatch(showSnackbar({ message: 'An Error occured...!', type: 'error' }));
      }
  
    },[updateLead,updateLeadError,createLoanLead,createLoanLeadError])
  

   const [validationSchema, setValidationSchema] = useState<any>(
      LeadFormvalidationSchemas[0]
    );
    
     function updateValidationSchema(employmentStatus: string, step: number) {
        if (employmentStatus === "self-employed") {
          setValidationSchema(validationSteps[step]);
        } else {
          setValidationSchema(LeadFormvalidationSchemas[step]);
        }
      }

     
      
      

  const deafaultValue = useMemo(() => {
    return {
        loanType:loanType,
        employmentStatus:lead?.employmentStatus ||  'employed',
      contactPerson: lead?.contactPerson || "",
      primaryPhone: lead?.primaryPhone?.toString() || "",
      secondaryPhone: lead?.secondaryPhone?.toString() || "",
      email: lead?.email || "",
        addressLine1: lead?.addressLine1 || '',
      addressLine2: lead?.addressLine2 || '',
      city: lead?.city || '',
      state: lead?.state || '',
      pincode: lead?.pincode?.toString() || '',

      companyName: lead?.companyName || '',
      designation:lead?.designation || '',
      salary: lead?.salary?.toString() || '',
      jobExperience: lead?.jobExperience?.toString() || '',
      companyAddress: lead?.companyAddress || '',

      loanRequirement:lead?.loanRequirement?.toString() || '',
         cartype: lead?.cartype || '',
newCarQuotation: lead?.newCarQuotation || '',

 propertyType: lead?.propertyType || '', // loan
 propertyValue:lead?.propertyValue || '',// loan
  propertyLocation: lead?.propertyLocation, // loan

  hadOwnHouse:lead?.hadOwnHouse || '',
existingLoanDetails:lead?.existingLoanDetails?.toString() || '',
        leadSource: lead?.leadSource || '',
sourcedBy: lead?.sourcedBy || '',
 createdOn: lead?.createdOn || '',
 calledFrom: lead?.calledFrom || '',
 remarks:lead?.remarks || '',

 businessName:lead?.businessName || '',
 businessEntity:lead?.businessEntity || '',
 businessVintage:lead?.businessVintage || '',
 natureofBusiness:lead?.natureofBusiness || '',
 product:lead?.product || '',
 businessTurnover:lead?.businessTurnover?.toString() || ''

    };
  }, [lead]);

  const temp = {

      parentProfession: '',
      courseType: '',
      countryOfStudy: '',
      loanRequirement: '',  
  }

  const formik = useFormik({
    initialValues:deafaultValue,
    validateOnChange:true,
    validateOnMount:true,
    enableReinitialize:true,
    validationSchema:validationSchema,
    onSubmit:(values:any) => {
         if (step < LeadFormvalidationSchemas.length - 1) {
                  setStep(step + 1)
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
      updateValidationSchema(formik?.values?.employmentStatus,step)
    },[formik?.values?.employmentStatus,step])

  return {formik,step,setStep,loading}

}
