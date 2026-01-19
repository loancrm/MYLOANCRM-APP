import {
  clearDisbState,
  getDisbursed,
  putDisbursals,
} from "@/src/features/disbursals/slice";
import { getAllBanks, getLeadData } from "@/src/features/logins/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import Breadcrumb from "@/src/layout/Breadcrumb";
import { RootState } from "@/src/store/store";

import CustomSubmitButton from "@/src/ui/customSubmitButton";
import UploadAndPreviewFiles from "@/src/ui/fileUploader3";
import { useNavigation } from "@react-navigation/native";

import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function Disbursalsdetails({ leadId }: any) {
  const dispatch = useAppDispatch();

  const {
    banksDataLoading,
    leadData,
    leadDataLoading,
  } = useAppSelector((state: RootState) => state.logins);

  const {
    updateDisbursal,
    updateDisbursalLoading,
    updateDisbursalError,
    disbursed,
    disbursedLoading,
  } = useAppSelector((state: RootState) => state.disb);

  const [dirty, setDirty] = useState(false);

  // --------------------------
  // FETCH DATA ONLY ONCE
  // --------------------------
 // Load new data when leadId changes
useEffect(() => {
  dispatch(getAllBanks());
  dispatch(getLeadData(leadId));
  dispatch(getDisbursed(leadId));

  return () => {
    dispatch(clearDisbState());
  };
}, [leadId]);

// Reset form when leadId changes
useEffect(() => {
  formik.resetForm();
}, [leadId]);


  // --------------------------
  // DEFAULT VALUES BUILDER
  // --------------------------
  const defaultValues = useMemo(() => {
    if (Array.isArray(disbursed) && disbursed.length > 0) {
      return {
        disbursalDetails: disbursed.map((x: any) => ({
          ...x,
          sanctionedLetter: x?.sanctionedLetter || [],
          repaymentSchedule: x?.repaymentSchedule || [],
        })),
      };
    }

    return {
      disbursalDetails: [
        {
          id: "",
          sanctionedLetter: [],
          repaymentSchedule: [],
        },
      ],
    };
  }, [disbursed]);

  // --------------------------
  // FORMIK
  // --------------------------
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: defaultValues,

    onSubmit: (values: any) => {
      const req = values.disbursalDetails.map((x: any) => ({
        id: x?.id,
        sanctionedLetter: x?.sanctionedLetter || [],
        repaymentSchedule: x?.repaymentSchedule || [],
      }));

      dispatch(putDisbursals({ id: leadId, data: req }));
    },
  });

  const navigation:any = useNavigation()

  // --------------------------
  // UPDATE STATUS HANDLING
  // --------------------------
  useEffect(() => {
    if (updateDisbursal?.result) {
      dispatch(showSnackbar({ message: "Saved", type: "success" }));
      dispatch(getDisbursed(leadId)); // reload only, no clearing
    }

    if (updateDisbursalError) {
      dispatch(showSnackbar({ message: updateDisbursalError, type: "error" }));
    }
  }, [updateDisbursal, updateDisbursalError]);

  const lead = useMemo(() => {
    return Array.isArray(leadData) && leadData.length > 0
      ? leadData[0]
      : {};
  }, [leadData]);

  const loading = disbursedLoading || banksDataLoading || leadDataLoading;

  if (loading) return <Text>Loading...</Text>;

  return (
    <View style={{flex:1}} >
      <Breadcrumb 
      title="Disbursals Details"
      onBack={() => navigation.navigate('DisbursalsList')}
      />
      <View style={{flex:1,padding:12,flexDirection:'column', gap:4}} >
<KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.container}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
      <View style={{ flex: 1 }}>
        {formik.values.disbursalDetails.map((x: any, index: number) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>Disbursal Details</Text>

            <Row label="Sanction Date" value={x?.approvalDate} />
            <Row label="Disbursed Date" value={x?.disbursalDate} />
            <Row label="LAN" value={x?.lan} />
            <Row label="Surrogate" value={x?.program} />
            <Row label="Lender" value={x?.bankName} />
            <Row label="Process Code" value={x?.processCode} />
            <Row label="Product Type" value={x?.productType} />
            <Row label="ROI" value={x?.roi} />
            <Row label="Tenure" value={x?.tenure} />
            <Row label="Sanctioned Amount" value={x?.sanctionedAmount} />
            <Row label="Disbursed Amount" value={x?.disbursedAmount} />

            <View style={styles.divider} />

            <UploadAndPreviewFiles
              label="Sanctioned Letter"
              formik={formik}
              fileKey="sanctionedLetter"
              index={index}
              leadData={lead}
              accTypes="*/*"
              setDirty={setDirty}
              mainkey="disbursalDetails"
            />

            <UploadAndPreviewFiles
              label="Repayment Schedule"
              formik={formik}
              fileKey="repaymentSchedule"
              index={index}
              leadData={lead}
              accTypes="*/*"
              setDirty={setDirty}
              mainkey="disbursalDetails"
            />
          </View>
        ))}
      </View>

      
    </KeyboardAwareScrollView>
    <CustomSubmitButton title="Save" onPress={() =>formik.handleSubmit()} />
    </View>
    </View>
    
  );
}

const Row = ({ label, value }: any) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}:</Text>
    <Text style={styles.value}>{value || "-"}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#222",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  value: {
    fontSize: 14,
    color: "#000",
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 16,
  },
});
