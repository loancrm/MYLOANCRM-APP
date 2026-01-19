import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect } from "react";
import { showSnackbar } from "../features/snackBar/slice";
import { getSubs, postSubscription } from "../features/subscriptions/slice";
import { RootState } from "../store/store";
import { decodedCookie } from "../utills/getDecodedToken";
import { useAppDispatch, useAppSelector } from "./hook";

export const usePostSubscriptionForm = (plan:any) => {
  const dispatch = useAppDispatch()
   const user = decodedCookie()?.user || null;
  const {create,error} = useAppSelector((state:RootState) => state.subscription)

  const navigation:any = useNavigation()

  useEffect(()=> {
    if (create?.result) {
 dispatch(showSnackbar({ message: 'Subscripbed Successfully...!', type: 'success' }));
  dispatch(getSubs(user?.accountId))
 navigation.navigate('Home');
    }
    if (error) {
 dispatch(showSnackbar({ message: error?.error, type: 'failure' }));
    }
  },[create,error])

    

  const formik:any = useFormik({
    initialValues: {
      accountId: user?.accountId,
      name: "",
      emailId: "",
      plan_name: "",
      plan_type: "",
      price: 0,
      durationDays: "",
      auto_renew: 1,
    },
    // validationSchema: SubscriptionSchema,
    onSubmit:(values:any) => {
     
      dispatch(postSubscription(values))
    },
  });


 useEffect(() => {
  if (user && plan) {
    formik.setValues((prevValues:any) => ({
      ...prevValues,
      accountId: user.accountId || prevValues.accountId,
      name: user.name || prevValues.name,
      emailId: user.email || prevValues.emailId,
      plan_name: plan.plan_name || prevValues.plan_name,
      plan_type: plan.plan_type || prevValues.plan_type,
      price: plan.price || prevValues.price,
      durationDays: plan.duration_days || prevValues.durationDays,
      auto_renew: 1,
    }));
  }
}, [plan, user]);


  return {formik};
};
