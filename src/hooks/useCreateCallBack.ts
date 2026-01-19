import { useFormik } from "formik";
import moment from "moment-timezone";

import { useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";
import {
  clearCallbackCreate,
  fetchCallback,
  fetchCallbacks,
  fetchCallbacksFilterCount,
  PostcreateCallBack,
  PostUpdateCallBack
} from "../features/callbacks/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { fetchUsers } from "../features/users/sllice";
import { RootState } from "../store/store";
import { CallBackFormValidationSchema } from "../validation/callbackForm";
import { useAppDispatch, useAppSelector } from "./hook";
import useDecodedUser from "./useDecodedUser";

export function useCreateCallback(accountId: any, navigation: any, callBackId: any, loanType: any) {
  const dispatch = useAppDispatch();

  const { users } = useAppSelector((state: RootState) => state?.users);

  const {
    CallBackDetails,
    callbackloading,
    callbackError,
    createCallback,
    createCallBackError,
    createCallbackLoading,
    updateAnCallBack,
    updateAnCallBackError,
    updateAnCallBackLoading
  } = useAppSelector((state: RootState) => state?.callback);
  const { user, loading: uLoading } = useDecodedUser();
    const userRole = useMemo(() => (user?.userType ? user.userType.toString() : ""), [user, uLoading]);
  const isSourcedRole = ["3"].includes(userRole);

  // -------- FETCH USERS + CLEAR STATE --------
  useEffect(() => {
    dispatch(fetchUsers(0));
    dispatch(clearCallbackCreate());
  }, [dispatch]);

  // -------- COMBINED LOADING --------
  const loading = useMemo(
    () => createCallbackLoading || updateAnCallBackLoading,
    [createCallbackLoading, updateAnCallBackLoading]
  );


  // -------- INITIAL VALUES (SQL DATE FORMAT) --------
  const initialValues = useMemo(() => ({



    businessName: CallBackDetails?.businessName || "",
    phone: CallBackDetails?.phone ? CallBackDetails?.phone?.toString() : "",

    // Convert to always "YYYY-MM-DD"
   date: CallBackDetails?.date
 || "",


   createdOn:CallBackDetails?.createdOn|| '',

    sourcedBy:     CallBackDetails?.sourcedBy || (isSourcedRole && user?.id) ?  user.id  : '',
    remarks: CallBackDetails?.remarks || "",
    loanType: CallBackDetails?.loanType || loanType,
    accountId: CallBackDetails?.accountId || accountId,
  }), [CallBackDetails, accountId, loanType]);


  // -------- FORMIK --------
  const formik: any = useFormik({
    initialValues,
    validationSchema: CallBackFormValidationSchema,
    enableReinitialize: true,
    validateOnMount: true,

    onSubmit: (values: any) => {
      const payload = {
        ...values,
        createdOn:  moment(values.createdOn)
          .tz('Asia/Kolkata') // Convert to IST
          .set({
            hour: moment().tz('Asia/Kolkata').hour(), // Set the current hour in IST
            minute: moment().tz('Asia/Kolkata').minute(), // Set the current minute in IST
            second: moment().tz('Asia/Kolkata').second(), // Set the current second in IST
            millisecond: moment().tz('Asia/Kolkata').millisecond(), // Set the current millisecond in IST
          })
          .utc()
          .format('YYYY-MM-DD HH:mm:ss') || '',
      };

      if (callBackId) {
        dispatch(PostUpdateCallBack({ id: callBackId, data: payload }));
      } else {
        dispatch(PostcreateCallBack(payload));
      }
    },
  });


  // -------- FETCH CALLBACK DETAILS WHEN EDITING --------
  useEffect(() => {
    if (callBackId) dispatch(fetchCallback(callBackId));
  }, [callBackId]);

  const refetchData = () => {
     const data = {
      from:0,
      count:10,
      'loanType-eq': loanType,
      'callbackInternalStatus-eq': 1,
    }
      dispatch(
        fetchCallbacks(data)
      )
dispatch(
        fetchCallbacksFilterCount(data)
      )
  }

  // -------- HANDLE SUCCESS + ERRORS --------
  useEffect(() => {
    if (createCallback) {
      dispatch(showSnackbar({ message: "Callback Created Successfully!", type: "success" }));
      dispatch(clearCallbackCreate());
     refetchData()
      formik.resetForm();
      navigation.goBack()
    }

    if (updateAnCallBack) {
      dispatch(showSnackbar({ message: "Callback Updated Successfully!", type: "success" }));
      dispatch(clearCallbackCreate());
       refetchData()
      formik.resetForm();
      navigation.goBack()
    }

    if (createCallBackError || updateAnCallBackError) {
      dispatch(showSnackbar({ message: "An Error Occurred!", type: "error" }));
      dispatch(clearCallbackCreate());
    }
  }, [createCallback, updateAnCallBack, createCallBackError, updateAnCallBackError]);


  // -------- DATE PICKER HANDLING --------
  const [showCallbackDatePicker, setShowCallbackDatePicker] = useState(false);
  const [showCreatedOnPicker, setShowCreatedOnPicker] = useState(false);

  const handleDateChange = (event: any, selectedDate: Date | undefined, field: string) => {
    if (Platform.OS === "android") {
      setShowCallbackDatePicker(false);
      setShowCreatedOnPicker(false);
    }

    if (selectedDate) {
      const sqlDate = moment(selectedDate).format("YYYY-MM-DD");
      formik.setFieldValue(field, sqlDate);
    }
  };


  return {
    formik,
    users,
    callbackloading,
    callbackError,
    showCallbackDatePicker,
    setShowCallbackDatePicker,
    showCreatedOnPicker,
    setShowCreatedOnPicker,
    handleDateChange,
    loading,
    isSourcedRole
  };
}
