import * as Yup from 'yup'
export const  LeadFormvalidationSchemas = [
  // Business Details
  Yup.object({
    businessName: Yup.string().required('Business Name is required'),
    businessEntity: Yup.string().required('Business Entity is required'),
    businessVintage: Yup.string().required('Business Vintage is required'),
    natureOfBusiness: Yup.string().required('Nature Of Business is required'),
    product: Yup.string().required('Product Name is required'),
    // businessTurnover: Yup.string().required('Business Turnover is required'),
  }),
  // Business Address
  Yup.object({
    city: Yup.string().required('City is required'),
    state: Yup.string().required('State is required'),
    pincode: Yup.string(),
    addressLine1: Yup.string(),
    addressLine2: Yup.string(),
  }),
  // Contact Details
  Yup.object({
    contactPerson: Yup.string().required('Contact Person Name is required'),
    primaryPhone: Yup.string().required('Phone is required'),
    secondaryPhone: Yup.string(),
    email: Yup.string().email(),
  }),
  // Loan / OD Requirement
  Yup.object({
    loanRequirement: Yup.string(),
    odRequirement: Yup.string(),
  }),
  // Other Details
  Yup.object({
    hadOwnHouse: Yup.string().required('Property Type is required'),
    existingLoanDetails: Yup.string().required('Existing Loan Details are required'),
    leadSource: Yup.mixed().nullable(),
    // sourcedBy: Yup.mixed().required('Sourced By is required'),
    calledFrom: Yup.string().required('Called From is required'),
    leadRemarks: Yup.mixed().nullable(),
    remarks: Yup.string(),
  })
]
