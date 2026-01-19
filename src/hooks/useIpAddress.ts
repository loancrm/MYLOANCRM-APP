import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect, useMemo } from "react";
import * as Yup from "yup";
import { clearIpAddress, createIpAddress, fetchIpAddress, fetchIpAddressById, updateIpAddress } from "../features/ipAddress/slice";
import { showSnackbar } from "../features/snackBar/slice";
import { RootState } from "../store/store";
import { useAppDispatch, useAppSelector } from "./hook";

export interface IpAddressFormValues {
    ipAddressName: string;
    ipAddress: string;
}

export function useIpAddress(ipAddressId: any) {
    const dispatch = useAppDispatch()
    const navigation = useNavigation()
    const {create,createLoading,createError,update,updateLoading,updateError,ipaddress,ipaddressLoading} = useAppSelector((state:RootState) => state.ipaddress)

    const loading = useMemo(() => {
        return createLoading || updateLoading || ipaddressLoading 
    },[createLoading , updateLoading , ipaddressLoading])

    const refreshListData = () => {
          dispatch(fetchIpAddress({}))
    }

    useEffect(() => {
        dispatch(fetchIpAddressById(ipAddressId))
    },[ipAddressId])


    
    


    useEffect(() => {

        if (create) {
            dispatch(showSnackbar({message:'ip address created successfully...!',type:'success'}))
            dispatch(clearIpAddress())
            refreshListData()
            navigation.goBack()
        }

        if (update) {
            dispatch(showSnackbar({message:'ip address updated successfully...!',type:'success'}))
            dispatch(clearIpAddress())
            refreshListData()
            navigation.goBack()
        }

        if (createError || updateError) {
            dispatch(showSnackbar({message:createError || updateError,type:'error'}))
        }

    },[create,createError,update,updateError])

    const initialValue = useMemo(() => {

        return {
            ipAddressName: ipaddress?.ipAddressName || '',
        ipAddress: ipaddress?.ipAddress || ''
        }
    },[ipaddress])

    const validationSchema = Yup.object({
        ipAddressName: Yup.string().required("Name is required"),
        ipAddress: Yup.string()
            // .matches(
            //     /^(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)$/,
            //     "Invalid IP address"
            // )
            .required("IP Address is required"),
    });

    const formik = useFormik({
          enableReinitialize: true,
        initialValues: initialValue,
        validationSchema,
        onSubmit: (values) => {
           
            if (ipAddressId) {
                dispatch(updateIpAddress({id:ipAddressId,data:values}))
            }
            else {
                dispatch(createIpAddress(values))
            }
        },
      
    });

    return {formik,loading};
}
