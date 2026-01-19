import * as Yup from 'yup'
export const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  businessName: Yup.string().required('Business Name is required'),
  emailId: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  mobile: Yup.string()
    .matches(/^\d{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
//   otpCode: Yup.string().when('otpSent', {
//     is: true,
//     then: Yup.string().length(6, 'OTP code must be 6 digits').required('OTP is required'),
//   }),
});