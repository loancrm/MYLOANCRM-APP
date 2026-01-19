import * as Yup from "yup";

export const CallBackFormValidationSchema = Yup.object().shape({
    businessName: Yup.string().required("Business Name is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be exactly 10 digits")
      .required("Phone is required"),
    date: Yup.string()
      .required("Callback Date is required")
      .test(
        "is-date",
        "Callback Date must be a valid date",
        (value) => !!value && !isNaN(Date.parse(value))
      ),
    // sourcedBy: Yup.string().required("Sourced By is required"),
    createdOn: Yup.string()
      .nullable()
      .test(
        "is-date",
        "Created On must be a valid date",
        (value) => !value || !isNaN(Date.parse(value))
      ),
    remarks: Yup.string().required("Remarks are required"),
    loanType: Yup.string().required(), // assuming fixed value, or you can validate values
    accountId: Yup.string().required(),
  });
