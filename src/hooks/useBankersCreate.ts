import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from "yup";
import { clearBankersState, createBanker, fetchBanker, fetchBankerById, fetchBankerCount, updateBanker } from "../features/bankers/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { RootState } from "../store/store";
import { cleanObject } from "../utills/cleanObject";
import { useAppDispatch, useAppSelector } from "./hook";

export function useBankers(bankersId: any) {
  const navigation:any = useNavigation();
  const dispatch = useAppDispatch()
  const [dirty,setDirty] = useState(false)
  const  {create,createLoading,createError,banker,bankerLoading,bankerError,update,updateLoading,updateError} = useAppSelector((state:RootState) => state.bankers)

  useEffect(() => {
    formik?.resetForm()
     dispatch(clearBankersState())
  },[])

  useEffect(() => {
    
        formik?.resetForm()
      dispatch(clearBankersState())
      dispatch(fetchBankerById(bankersId))
  
  },[bankersId])
  
  const loading = useMemo(() => {
    return createLoading || bankerLoading || updateLoading
  },[createLoading,bankerLoading,updateLoading])

  
  const fetchBankersData = () => {
    const filters = {
            from:0,
            count:10,
            'bankerInternalStatus-eq':1,
            'bankerInternalStatus-or':null,
            'name-like':''
        }

     dispatch(fetchBanker(cleanObject(filters)))
            dispatch(fetchBankerCount(cleanObject(filters)))
  }
  
  useEffect(() =>{

    if (create) {
      dispatch(showSnackbar({message:'banker created successfully...!',type:'success'}))
      formik?.resetForm()
      dispatch(clearBankersState())
      fetchBankersData()
      navigation.navigate('BankersList')
    }

     if (update) {
      dispatch(showSnackbar({message:'banker updated successfully...!',type:'success'}))
      formik?.resetForm()
      dispatch(clearBankersState())
       fetchBankersData()
      navigation.goBack()
    }

    if (createError || updateError) {
      dispatch(showSnackbar({message:'AN error occured...!',type:'error'}))
    }

  },[create,createError,update,updateError])


  // Default values for the form
  const defaultValues = useMemo(() => {
    return {
      name: banker?.name || "",
      imageFiles: banker?.imageFiles ||  [],
      branchDetails: banker?.branchDetails ||  [
        {
          branch: "",
          contactPerson: "",
          designation: "",
          email: "",
          phone: "",
        },
      ],
    };
  }, [banker]);

  // Validation schema using Yup
  const validationSchema = Yup.object({
    name: Yup.string().required("Banker name is required"),
    // imageFiles: Yup.array().min(1, "At least one image is required"),
    branchDetails: Yup.array()
      .of( 
        Yup.object({
          branch: Yup.string().required("Branch name is required"),
          contactPerson: Yup.string().required("Contact person is required"),
          designation: Yup.string().required("Designation is required"),
          email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
          phone: Yup.string()
            .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
            .required("Phone number is required"),
        })
      )
      .min(1, "At least one branch detail is required"),
  });

  // Initialize Formik
  const formik:any = useFormik({
    enableReinitialize: true,
    initialValues: defaultValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {

      if (bankersId) {
        dispatch(updateBanker({id:bankersId,data:values}))
      }
      else {
      dispatch(createBanker(values))
}
    },
  });



  return { formik ,loading,dirty,setDirty};
}
