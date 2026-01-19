import * as Yup from 'yup'
export const SubscriptionSchema = Yup.object().shape({
  accountId: Yup.string()
  .required("Account ID is required"),
  name: Yup.string()
  .required("Name is required"),
  emailId: Yup.string()
  .email("Invalid email")
  .required("Email is required"),
  plan_name: Yup.string()
  .required("Plan name is required"),
  plan_type: Yup.string()
  .required("Plan type is required"),
  price: Yup.number()
  .typeError("Price must be a number")
  .required("Price is required"),
  durationDays: Yup.number()
  .typeError("Duration must be a number")
  .required("Duration is required"),
  auto_renew: Yup.boolean(),
});