import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./hook";
import { getUserById } from "../features/users/sllice";
import { RootState } from "../store/store";

export function useUserDetails(userId:any) {

    const dispatch = useAppDispatch()

    const {userById,userByIdError,userByIdLoading} = useAppSelector((state:RootState) => state?.users)

    console.log('useid',userId);
    

    useEffect(() => {
        if (userId) {
            dispatch(getUserById(userId))
        }
    },[dispatch])


    return {userById,userByIdError,userByIdLoading}



}