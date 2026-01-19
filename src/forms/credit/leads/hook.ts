import { fetchLeadData, fetchLeadDataDocuments, fetchleadDataDscr } from "@/src/features/creditEvaluation/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useEffect, useMemo } from "react";

export function useCreditLeads(leadId:any) {
    const dispatch = useAppDispatch()
    const {leadData:lead,leadDataLoading,leadDataError,
        leadDocuments,leadDocumentsLoading,
        leadDscr,leadDscrLoading
    } = useAppSelector((state:RootState) => state.credit)

    const fetchData = ()=> {
          dispatch(fetchLeadData(leadId))
        dispatch(fetchLeadDataDocuments(leadId))
        dispatch(fetchleadDataDscr(leadId))
    }

    useEffect(() => {
      fetchData()
    },[!!leadId])

    const leadData:any = useMemo(() => {
        if (Array.isArray(lead) && lead?.length > 0 ) {
             return lead[0]
        }
        else {
            return {}
        }
       
    },[lead,leadId])

   

    const loading = useMemo(() => {
        return leadDataLoading || leadDocumentsLoading || leadDscrLoading
    },[leadDataLoading,leadDocumentsLoading,leadDscrLoading])


    return {leadData,leadDocuments,leadDscr,loading,refetch:fetchData}

}