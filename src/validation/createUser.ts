import * as Yup from 'yup'

export const UserSchema = Yup.object().shape({
  name: Yup.string().min(3, "Name must be at least 3 characters").required("*Name is required"),
  email: Yup.string().email("Invalid email format").required("*Email is required"),
  phone: Yup.string().matches(/^[6-9]\d{9}$/, "Enter valid 10-digit phone number").required("*Phone is required"),
  joiningDate: Yup.date().required("*Joining date is required").max(new Date(), "Joining date cannot be future"),
  // userImage: Yup.string().url("Must be a valid image URL").required("*User image is required"),
  // addOn: Yup.string().min(2, "AddOn must have at least 2 characters").required("*AddOn is required"),
  // password: Yup.string().min(6, "Password must have at least 6 characters").required("*Password is required"),
  // confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("*Confirm password is required"),
});