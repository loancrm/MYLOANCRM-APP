import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import { showSnackbar } from "../features/snackBar/slice"
import { clearCreate, createUsers, getUserById, getUserRoles, postUpdateAnUser } from "../features/users/sllice"
import { RootState } from "../store/store"
import { generateRandomNumberString } from "../utills/randomIdGenerator"
import { UserSchema } from "../validation/createUser"
import { useAppDispatch, useAppSelector } from "./hook"

export function useCreateUser(navigation: any,userId?:string) {
const dispatch = useAppDispatch()
    const {updateUser,updateUSerError,userRoles,create,createLoading,createError,userById,updateUserLoading} = useAppSelector((state:RootState) => state?.users)
    const [showPicker, setShowPicker] = useState(false)
    const [dirty,setDirty] = useState(false)
    useEffect(()=> {
            dispatch(getUserRoles())
    },[dispatch])
    


    const loading = useMemo(() => {
        return createLoading || updateUserLoading
    },[createLoading,updateUserLoading])  

    useEffect(() => {

        if (userId) {
            dispatch(getUserById(userId))
        }

    },[dispatch,userId]) 

    useEffect(() => {
        if (create) {
             dispatch(showSnackbar({ message: 'user Created Successfully...!', type: 'success' }));
             dispatch(clearCreate()) 
             formik.resetForm()
            navigation.navigate('UsersList')  
        }

        if (updateUser) {
            dispatch(showSnackbar({ message: 'user Updated Successfully...!', type: 'success' }));
             dispatch(clearCreate()) 
             formik.resetForm()
             navigation.navigate('UsersList') 
        }

        if (createError || updateUSerError) {
             dispatch(showSnackbar({ message: 'An Error occured...!', type: 'error' }));
        }

    },[create,createError,updateUser,updateUSerError,])

   const defaultValues = {
    userId: '',
    name: "",
    email: "",
    phone: "",
    joiningDate: new Date(),
    userImage: [],
    userType: ''
};

const initialData = useMemo(() => {
    if (userId && userById) {
        return {
          userId: userById?.userId,
    name: userById?.name,
    email: userById?.email,
    phone: userById?.phone,
    joiningDate: userById?.joiningDate,
    userImage: userById?.userImage?.length > 0 ?userById?.userImage : [] ,
    userType: userById?.userType
        };
    }
    return defaultValues;
}, [userId, userById]);

const formik: any = useFormik({
    initialValues: initialData,
    validationSchema: UserSchema,
    enableReinitialize: true,
    onSubmit: (values: any) => {

        if (userId) {

            dispatch(postUpdateAnUser({id:userId,data:values}))
        }
        else {
        dispatch(createUsers(values))
        }
    }
});


  
    


    useEffect(() => {
       const uid = generateRandomNumberString() 

       formik.setFieldValue('userId',uid)
    },[])



    return { formik ,userRoles,dirty, setDirty,loading}


}