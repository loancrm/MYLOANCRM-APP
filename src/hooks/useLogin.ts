
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { AppDispatch } from '../store/store';

import { useFormik } from 'formik';
import { jwtDecode } from 'jwt-decode';
import { loginUser } from '../features/auth/slice';
import { showSnackbar } from '../features/snackBar/slice';
export function useLogin(navigation:any) {
  const dispatch: AppDispatch = useDispatch();
  const { token ,error,loading} = useSelector((state: any) => state.auth);

   
  
  
  useEffect(() => {
  const storeTokenAndNavigate = async () => {
    if (token) {
      await AsyncStorage.setItem("token", token);
         const decodedToken:any = jwtDecode(token);

         
         const accountId = decodedToken?.user?.accountId || ''

     
         

      await AsyncStorage.setItem('accountId',accountId)
      navigation.replace("Home");

    }
  };

  storeTokenAndNavigate();

}, [token]);


useEffect(() => {
  if (error){
    console.log('this error trigerred',error);
    
       dispatch(showSnackbar({ message:error, type: 'error' }));
    }
},[error])
    const LoginSchema = Yup.object().shape({
      username: Yup.string()
        .required("Email or phone number is required")
        .test(
          "is-email-or-phone",
          "Enter a valid email or phone number",
          (value) => {
            if (!value) return false;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^[0-9]{10}$/;
            return emailRegex.test(value) || phoneRegex.test(value);
          }
        ),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    });


      const formik:any = useFormik({
        initialValues: { username: "", password: "" },
        validationSchema: LoginSchema,
        enableReinitialize:true,
        validateOnChange:true,
        validateOnMount:true,
        onSubmit: async (values:any) => {

    
            
       
            dispatch(loginUser(values))
            
         
        },
      });

    return {formik,loading}
}