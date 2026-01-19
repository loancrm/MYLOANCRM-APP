import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { getLeadProfile } from "../features/files/slice";
import { RootState } from "../store/store";
import { useAppDispatch, useAppSelector } from "./hook";

export function leadProfile(leadId:any) {
const navigation = useNavigation()
const dispatch = useAppDispatch()
const {leadProfileData,leadProfileDataLoading,leadProfileDataError} = useAppSelector((state:RootState) => state.files)


useEffect(() => {
    dispatch(getLeadProfile(leadId))
},[leadId])


return {leadProfileData,loading:leadProfileDataLoading}


}