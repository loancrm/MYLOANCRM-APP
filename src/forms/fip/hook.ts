import { clearUpdate, getFipbyId, getFipCount, getFipData, getPFipCount, getPFipData, updateplFIPDetails } from "@/src/features/fip/slice";
import { getAllBanks, getLeadData, getLoanLeads } from "@/src/features/logins/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useMemo } from "react";

export function useFip(leadId: any,loanType?:any) {

    const dispatch = useAppDispatch()
    const navigate: any = useNavigation()

    const refresh = () => {

        if (loanType) {
            const filters = {
                from:0,
      count:10,
            'loanType-eq': loanType,
      'employmentStatus-eq':'employed',
            }

            dispatch(getPFipCount(filters))
              dispatch(getPFipData(filters))
        } else {

        const filters = {
from:0,
      count:10,
        }

         dispatch(getFipCount(filters))
            dispatch(getFipData(filters))
}
    }

    const { banksDataLoading, leadData:ld,loanLeadData,loanLeadDataLoading, leadDataLoading } = useAppSelector((s: RootState) => s.logins)
    const { fipData, fipDataLoading, update, updateError } = useAppSelector((s: RootState) => s.fip)
    let leadData = useMemo(() => {
        return loanType ? loanLeadData : ld
    },[ld,loanLeadData])
    const loading = fipDataLoading || leadDataLoading || banksDataLoading;
   useEffect(() => {

    if (!loanType) {

    dispatch(clearUpdate())
        dispatch(getAllBanks())
        dispatch(getLeadData(leadId))
        dispatch(getFipbyId(leadId))}
        else {
           dispatch(clearUpdate())
        dispatch(getAllBanks())
        dispatch(getLoanLeads(leadId))
          dispatch(getFipbyId(leadId))  
        } 
    }, [dispatch,leadId,loanType])
    useEffect(() => {
        formik.resetForm()
    },[])

    useEffect(() => {
        if (update) {
            dispatch(showSnackbar({ message: 'Files In Process info Saved Successfully', type: 'success' }))
            dispatch(clearUpdate())
            refresh()
            formik.resetForm()
            navigate.navigate('fipList')
        }
        if (updateError) {
            dispatch(showSnackbar({ message: updateError, type: 'error' }))
            dispatch(clearUpdate())
        }
    }, [update, updateError])

    useEffect(() => {
        dispatch(getAllBanks())
        dispatch(getLeadData(leadId))
        dispatch(getFipbyId(leadId))
    }, [dispatch,leadId])


    console.log('leaddatamain',fipData);
    
    // Prevent formik initialization until data is ready
    const safeFipArray = Array.isArray(fipData) ? fipData : [];

    const defaultValues = useMemo(() => ({
        fipDetails: safeFipArray
    }), [safeFipArray]);


    const formik:any = useFormik({
        initialValues: defaultValues,
        enableReinitialize: true,
        onSubmit: (values: any) => {

            const loanType = leadData?.[0]?.loanType;

            const formData = values.fipDetails.map((detail: any) => ({
                id: detail.id,
                fipStatus: detail.fipStatus,
                loginDate: detail.loginDate
                    ? moment(detail.loginDate).format('YYYY-MM-DD')
                    : null,
                fipRemarks: detail.fipRemarks,
            }));

            dispatch(updateplFIPDetails({ id: leadId, data: formData }))
        }
    });

    return { formik, loading };
}
