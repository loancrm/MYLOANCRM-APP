import { clearDsr, fetchCreditLeads, fetchCreditLeadsCount, updateleadDataDscr } from '@/src/features/creditEvaluation/slice';
import { changeLeadStatusSlice, leadStatusClear } from '@/src/features/leads/slice';
import { showSnackbar } from '@/src/features/snackBar/slice';
import { useAppDispatch, useAppSelector } from '@/src/hooks/hook';
import Breadcrumb from '@/src/layout/Breadcrumb';
import { RootState } from '@/src/store/store';
import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import InfoCard from '@/src/ui/infoCard';
import { cleanObject } from '@/src/utills/cleanObject';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import moment from 'moment';
import React, { useCallback, useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useCreditLeads } from './hook';

export default function LeadFormsCredit({ leadId }: any) {
  console.log('leadcredits');
  
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();

  const { dsrUpdate, dsrUpdateError } = useAppSelector((state: RootState) => state.credit);
  const { leadData, leadDocuments, leadDscr, loading, refetch } = useCreditLeads(leadId);

  // --------------------- Refresh Function ----------------------
  const refresh = useCallback(() => {
    const filter = {
      from: 0,
      count: 10,
      'leadInternalStatus-eq': 5,
    };
 
    dispatch(fetchCreditLeads(cleanObject(filter)));
    dispatch(fetchCreditLeadsCount(cleanObject(filter)));
  }, [dispatch]);

  // --------------------- Snackbar & Refetch Controls ----------------------
  useEffect(() => {
    if (dsrUpdate?.result) {
      dispatch(showSnackbar({ message: 'Credit summary updated!', type: 'success' }));
      dispatch(clearDsr());
      refetch();
    }

    if (dsrUpdateError) {
      dispatch(showSnackbar({ message: dsrUpdateError, type: 'error' }));
      dispatch(clearDsr());
    }
  }, [dsrUpdate, dsrUpdateError]);

  // --------------------- Form Default Values ----------------------
  const defaultValues = useMemo(() => ({
    creditSummary: leadDscr?.creditSummary || ""
  }), [leadDscr]);

  const formik = useFormik({
    initialValues: defaultValues,
    enableReinitialize: true,
    onSubmit: (values: any) => {
      dispatch(updateleadDataDscr({ id: leadId, data: values }));
    }
  });

  // --------------------- FIXED LOGIN HANDLER ----------------------
  const handleLogin = useCallback(
    async (id: any) => {
      try {
        await dispatch(changeLeadStatusSlice({ id, status: 11 })).unwrap();

        dispatch(showSnackbar({ message: "Sent to login", type: "success" }));
        dispatch(leadStatusClear());

        refresh();
        refetch();

        navigation.navigate("CreditList");
      } catch (err: any) {
        dispatch(showSnackbar({ message: err?.message || "Error occurred", type: "error" }));
        dispatch(leadStatusClear());
      }
    },
    [dispatch, navigation, refresh, refetch]
  );

  // --------------------- FIXED REJECT HANDLER ----------------------
  const handleReject = useCallback(
    async (id: any) => {
      try {
        await dispatch(changeLeadStatusSlice({ id, status: 10 })).unwrap();

        dispatch(showSnackbar({ message: "Sent to Reject", type: "success" }));
        dispatch(leadStatusClear());

        refetch();
        navigation.navigate("CreditList"); // FIXED
      } catch (err: any) {
        dispatch(showSnackbar({ message: "An error occurred", type: "error" }));
        dispatch(leadStatusClear());
      }
    },
    [dispatch, navigation, refetch]
  );

  // --------------------- FIXED EDIT ROUTE ----------------------
  const onClickEdit = (id: any, loanType: any) => {

      console.log('ids',id,loanType);
      

    navigation.navigate("CreditEditLeads", { loanType:'businessLoan', leadId: id ,from:'CreditList'}); // FIXED ROUTE (removed "/")
  };


return (
  <View style={{ flex: 1, backgroundColor: "#fff" }}>

    <Breadcrumb title="Update Credit Evaluation" subtitle={leadData?.loanType}
    onBack={() => navigation.navigate('CreditList')}
    />

    {/* Scrollable Content */}
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 12, paddingBottom: 120 }} // space for fixed buttons
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={60}
    >
      {/* MAIN CARD */}
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 16,
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 },
        }}
      >
        {loading ? (
          <>
            <ShimmerPlaceHolder style={{ height: 30, width: 200, marginBottom: 20 }} />
            <ShimmerPlaceHolder style={{ height: 300, width: "100%", borderRadius: 12 }} />
          </>
        ) : (
          <>
            {/* BUSINESS INFORMATION */}
            <View
              style={{
                padding: 12,
                backgroundColor: "#fff",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#E0E0E0",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingBottom: 6,
                  borderBottomWidth: 1,
                  borderColor: "#ddd",
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "600" }}>Business Information</Text>
                <Icon
                  name="edit"
                  size={22}
                  onPress={() =>
                    onClickEdit(
                      leadData?.leadType ? leadData?.leadId : leadData?.id,
                      leadData?.loanType
                    )
                  }
                />
              </View>

              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                <InfoCard label="Nature Of Business" value={leadData?.natureOfBusiness} />
                <InfoCard label="Product" value={leadData?.product} />
                <InfoCard label="Business Vintage" value={leadData?.businessOperatingSince} />
                <InfoCard label="Business Entity" value={leadData?.businessEntity} />
                <InfoCard label="Business TurnOver" value={leadData?.businessTurnover} />
                <InfoCard label="City" value={leadData?.city} />
                <InfoCard
                  label="Created On"
                  value={
                    leadData?.createdOn
                      ? moment(leadData?.createdOn).format("MMM Do YY")
                      : ""
                  }
                />
              </View>
            </View>

            {/* CREDIT SUMMARY */}
            <CustomInputField
              label="Credit Summary"
              placeholder="Enter credit summary"
              name="creditSummary"
              value={formik.values.creditSummary}
              onChangeText={formik.handleChange("creditSummary")}
              onBlur={formik.handleSubmit}
              multiline
              numberOfLines={6}
            />
          </>
        )}
      </View>
    </KeyboardAwareScrollView>

    {/* FIXED BOTTOM BUTTONS */}
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderColor: "#ccc",
        gap: 10,
      }}
    >
     
      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
        <CustomSubmitButton title="Save" onPress={() =>formik.handleSubmit()} />

        <CustomSubmitButton
          title="Ready to Login"
          onPress={() => {
            formik.handleSubmit();
            handleLogin(leadId);
          }}
        />

        <CustomSubmitButton
          title="Reject"
          onPress={() => handleReject(leadId)}
        />
      </View>
    </View>
  </View>
);


}

// --------------------- STYLES ----------------------
const styles = StyleSheet.create({
  contentScroll: { flex: 1 },
  content: { minHeight: 600 },
});
