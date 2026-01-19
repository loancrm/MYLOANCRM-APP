import * as yup from 'yup'

export const applicantDetailsSchema = yup.object({
  contactPerson: yup.string().trim().required('Applicant Name is required'),
  primaryPhone: yup.string().matches(/^\+?[0-9]{7,15}$/, 'Invalid phone number format').required('Primary Phone is required'),
  secondaryPhone: yup.string().matches(/^\+?[0-9]{7,15}$/, 'Invalid phone number format'),
  email: yup.string().email('Invalid email format'),
});

export const addressDetailsSchema = yup.object({
  addressLine1: yup.string().trim(),
  addressLine2: yup.string().trim(),
  city: yup.string().trim().required('city is required'),
  state: yup.string().trim(),
  pincode: yup.string().matches(/^\d{6}$/, 'Pincode must be exactly 6 digits').notRequired(),
});

export const employmentDetailsSchema = yup.object({
  companyName: yup.string().trim().required('companyName is required'),
  designation: yup.string().trim().required('designation is required'),
  salary: yup.number().required('Salary is required').typeError('Salary must be a number'),
  jobExperience: yup.string().trim().required('jobExperience is required'),
  companyAddress: yup.string().trim().required('companyAddress is required'),
});

export const loanRequirementSchema = yup.object({
  loanRequirement: yup.string().trim(),
});

const dateRegex = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;
export const otherDetailsSchema = yup.object({
  hadOwnHouse: yup.string().trim().required('hadOwnHouse is required'),
  existingLoanDetails: yup.string().trim().required('existingLoanDetails is required'),
  leadSource: yup.string().trim().required('leadSource is required'),
  sourcedBy: yup.string().trim().required('sourcedBy is required'),
  // createdOn: yup
  //   .string()
  //   .trim()
  //   .matches(dateRegex, "Date must be in the format dd-mm-yyyy")
  //   .required("Created On date is required"), // optional
  calledFrom: yup.string().trim().required('calledFrom is required'),
  remarks: yup.string().trim().required('remarks is required'),
});

