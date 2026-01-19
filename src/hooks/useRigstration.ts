import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { clearOtp, clearRegistration, createRegistration, postSendOtp, PostverifyOtp } from "../features/auth/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { RootState } from "../store/store";
import { validationSchema } from "../validation/registration";
import { useAppDispatch, useAppSelector } from "./hook";

export function useRegistration(navigation:any) {

    const dispatch = useAppDispatch();

    const {create,otpSend,verifyOtp,createLoading,error,createError} = useAppSelector((state:RootState) => state?.auth )
    
    const [validOtp,setValidOtp] = useState(false)
    const [showOtp,setShowOtp] = useState(false)

    
    


    useEffect(() => {

        if (otpSend?.message == 'OTP sent successfully') {
            dispatch(showSnackbar({ message: otpSend?.message, type: 'success' }));
           useState(true)
            dispatch(clearOtp())
        }

        if (verifyOtp?.message) {
            dispatch(showSnackbar({ message: otpSend?.message, type: 'success' }));
            setValidOtp(true)
            dispatch(clearOtp())
        }

        if (create?.result) {
             dispatch(showSnackbar({ message: 'Account Created Successfully...!', type: 'success' }));
             dispatch(clearRegistration())
             navigation.navigate('Login');
        }

        if (error) {
            dispatch(showSnackbar({ message: error?.error, type: 'error' }));
        }

        if (createError) {
            dispatch(showSnackbar({ message: 'An Error occured...!', type: 'error' }));
        }


    },[otpSend,verifyOtp,create])

    const deafaultValues = {
          name: '',
            businessName: '',
            emailId: '',
            password: '',
            mobile: '',
            otpCode: '',
      
    }

    const formik:any = useFormik({
        initialValues:deafaultValues,
        validationSchema:validationSchema,
        validateOnChange:true,
        enableReinitialize:true,
        onSubmit:(values:any) => {
            let reqData = values
            delete reqData.otpCode
            dispatch(createRegistration(reqData))
        } 
    })

    console.log(formik?.error);
    

    const handleSendOtp = () => {
        dispatch(postSendOtp({mobile:formik?.values?.mobile}))
    }

    const handleVerifyOtp = () => {
        dispatch(PostverifyOtp({
            mobile:formik?.values?.mobile,
            otp:formik?.values?.otpCode
        }))
    } 

    return {formik,loading:createLoading,error,handleSendOtp,handleVerifyOtp,otpSend,verifyOtp,validOtp,showOtp}

}