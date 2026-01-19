import { changeLeadStatusSlice, fetchLeads, fetchLeadsCount, fetchLoanLeads, fetchLoanLeadsCount } from "@/src/features/leads/slice";
import { clearLogin, getAllBanks, getLeadData, getLoanLeadData, postLogins } from "@/src/features/logins/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect, useMemo } from "react";

export function useLogins(leadId: any,loanType?:any) {
  const dispatch = useAppDispatch();
  const navigate: any = useNavigation();

  const {
    banksData,
    leadData,
    saveLoginsError,
    saveLogins,
    banksDataLoading,
    leadDataLoading,
  } = useAppSelector((state: RootState) => state.logins);

  const programs: any[] = [
    { name: "Income Surrogate", id: "INCOME", imageUrl: "../../../assets/images/programs/income.png" },
    { name: "Banking Surrogate", id: "BANKING", imageUrl: "../../../assets/images/programs/banking.png" },
    { name: "GST Surrogate", id: "GST", imageUrl: "../../../assets/images/programs/gst.png" },
    { name: "DOD Surrogate", id: "OD", imageUrl: "../../../assets/images/programs/od1.png" },
  ];

  // -----------------------------------------
  // FIXED: Loading State
  // -----------------------------------------
  const loading = useMemo(() => {
    return leadDataLoading || banksDataLoading;
  }, [leadDataLoading, banksDataLoading]);

  // -----------------------------------------
  // FIXED: Refresh Function (No stale filters)
  // -----------------------------------------
  const refresh = () => {

    if (loanType) {
const filters = {
      from: 0,
      count: 10,
      "leadInternalStatus-eq": 11,
         'loanType-eq':loanType
    };

       dispatch(fetchLoanLeads(filters));
                 dispatch(fetchLoanLeadsCount(filters))

    }
    else {
      console.log('non-loantyperefetch');
      
    const filters = {
      from: 0,
      count: 10,
      "leadInternalStatus-eq": 11,
    };

    dispatch(fetchLeads(filters));
    dispatch(fetchLeadsCount(filters));}
  };

  // -----------------------------------------
  // Fetch banks + lead data ONLY once
  // -----------------------------------------
  console.log('loginhook',leadId,loanType);
  useEffect(() => {
  formik.resetForm();
}, [leadId]);

  useEffect(() => {
  dispatch(clearLogin());          // <-- VERY IMPORTANT
  dispatch(getAllBanks());

  if (loanType) {
    dispatch(getLoanLeadData(leadId));
  } else {
    dispatch(getLeadData(leadId));
  }
}, [leadId, loanType]);

  

  // -----------------------------------------
  // Formik Setup
  // -----------------------------------------
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      selectedBanks: [],
      selectedProgram: "",
    },

    onSubmit: (values: any) => {
      if (!leadData || leadData.length === 0) {
        dispatch(showSnackbar({ message: "Lead data not loaded", type: "error" }));
        return;
      }

      const bankIds = values.selectedBanks.map((b: any) => b.id);
      const bankNames = values.selectedBanks.map((b: any) => b.name);

      const baseLead = leadData[0];


      let formData:any = {

      }

      if (!loanType){
       formData = {
        bankId: bankIds,
        leadId: leadId,
        businessName: baseLead.businessName,
        Program: values.selectedProgram,
        Banks: bankNames,
      };

      if (["homeLoan", "lap", "carLoan"].includes(baseLead.loanType)) {
        formData.loanType = baseLead.loanType;
        formData.employmentStatus = baseLead.employmentStatus;
      }

      ;}

      else {
        formData = {
          Banks:bankNames,
          bankId:bankIds,
          employmentStatus:baseLead.employmentStatus,
          leadId:leadId,
          loanType:loanType
        }
      }
      dispatch(postLogins(formData))
    },
  });

  // -----------------------------------------
  // FIXED: Handle Save Success / Error Properly
  // -----------------------------------------
  useEffect(() => {
    if (saveLogins?.result) {
      dispatch(showSnackbar({ message: "Logins saved", type: "success" }));

      dispatch(clearLogin());
      dispatch(changeLeadStatusSlice({ id: leadId, status: 12 }));

      refresh();
      formik.resetForm();

      navigate.navigate("LoginsList");
    }

    if (saveLoginsError) {
      dispatch(showSnackbar({ message: saveLoginsError, type: "error" }));
      dispatch(clearLogin());
    }
  }, [saveLogins, saveLoginsError]);

 const baseLead = leadData?.[0] ?? null;

return { formik, loading, banksData, programs, baseLead };
}
