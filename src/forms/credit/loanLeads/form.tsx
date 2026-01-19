import {
  fetchCreditLoanLeads,
  fetchCreditLoanLeadsCount,
  fetchleadDataDscr,
  getLoanLeadsData,
  updateleadDataDscr
} from '@/src/features/creditEvaluation/slice';
import { changeLoanLeadStatusSlice, leadStatusClear } from '@/src/features/leads/slice';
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
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function CreditLoanLeads({ leadId, loanType }: any) {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();

  useEffect(() => {
    formik.resetForm();
  }, []);

  const {
    loanLeadsData,
    loanLeadsDataLoading,
    leadDscr,
    leadDscrLoading,
  } = useAppSelector((state: RootState) => state.credit);

  const fetchData = useCallback(() => {
    if (!leadId) return;
    dispatch(getLoanLeadsData(leadId));
    dispatch(fetchleadDataDscr(leadId));
  }, [dispatch, leadId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const leadData = useMemo(() => {
    return Array.isArray(loanLeadsData) && loanLeadsData.length > 0
      ? loanLeadsData[0]
      : undefined;
  }, [loanLeadsData]);

  const refresh = () => {
    const reqData = {
      from: 0,
      count: 10,
      'leadInternalStatus-eq': 5,
      'loanType-eq': leadData?.loanType,
    };
    dispatch(fetchCreditLoanLeads(cleanObject(reqData)));
    dispatch(fetchCreditLoanLeadsCount(cleanObject(reqData)));
  };

  const loading = !!(loanLeadsDataLoading || leadDscrLoading);
  const entity = leadData?.businessEntity;

  const defaultValues = useMemo(
    () => ({
      creditSummary: leadDscr?.creditSummary || "",
    }),
    [leadDscr]
  );

  const formik = useFormik({
    initialValues: defaultValues,
    enableReinitialize: true,
    onSubmit: (values: any) => {
      dispatch(updateleadDataDscr({ id: leadId, data: values }));
    },
  });

  const handleLogin = async (id: any) => {
    try {
      await dispatch(changeLoanLeadStatusSlice({ id, status: 11 })).unwrap();
      dispatch(showSnackbar({ message: "Sent to login", type: "success" }));
      dispatch(leadStatusClear());
      formik.resetForm();
      refresh();
      navigation.navigate("CreditList");
    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.message || "Error occurred", type: "error" }));
      dispatch(leadStatusClear());
    }
  };

  const handleReject = async (id: any) => {
    try {
      await dispatch(changeLoanLeadStatusSlice({ id, status: 10 })).unwrap();
      dispatch(showSnackbar({ message: "Sent to Reject", type: "success" }));
      dispatch(leadStatusClear());
      formik.resetForm();
      refresh();
      navigation.navigate("CreditList");
    } catch (err: any) {
      dispatch(showSnackbar({ message: err?.message || "Error occurred", type: "error" }));
      dispatch(leadStatusClear());
    }
  };

  const onClickEdit = (id: any, type: any) => {

    console.log('redirct');
    console.log(loanType);
    
    

    navigation.navigate("CreditEditLeads", {
      loanType: loanType,
      leadId: id,
      from: "CreditList",
    });
  };


  console.log('loantype',leadData?.loanType);

 
  
  return (
    <View style={{ flex: 1 ,backgroundColor: "#fff" }}>
      <Breadcrumb
        title={`Update Credit Evaluation ${leadData?.loanType}`}
        onBack={() => navigation.navigate("CreditList")}
      />
      <View style={{flex:1,padding:12}} >
      <View style={{   
        flex:1,
        backgroundColor: "#fff",
          borderRadius: 16,
          padding: 16,
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 }, }}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 150 }}
          keyboardShouldPersistTaps="handled"
        >
          <ScrollView
            style={styles.contentScroll}
            contentContainerStyle={[styles.content, { paddingBottom: 150 }]}
            showsVerticalScrollIndicator={false}
          >
            {loading ? (
              <View>
                <ShimmerPlaceHolder style={{ height: 30, width: 200, marginBottom: 20 }} />
                <ShimmerPlaceHolder style={{ height: 400, width: "100%", borderRadius: 12 }} />
              </View>
            ) : (
              <>
                {/* BUSINESS INFO */}
                {["proprietorship", "privateLimited", "partnership", "llp"].includes(entity) && (
                  <View style={styles.card}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.cardTitle}>Business Information</Text>
                      <Icon
                        name="edit"
                        size={22}
                        onPress={() => onClickEdit(leadId, leadData?.loanType)}
                      />
                    </View>

                    <View style={styles.infoWrap}>
                      <InfoCard label="Nature Of Business" value={leadData?.natureOfBusiness} />
                      <InfoCard label="Product" value={leadData?.product} />
                      <InfoCard label="Business Vintage" value={leadData?.businessOperatingSince} />
                      <InfoCard label="Business Entity" value={leadData?.businessEntity} />
                      <InfoCard label="Business TurnOver" value={leadData?.businessTurnover} />
                      <InfoCard label="City" value={leadData?.city} />
                      <InfoCard
                        label="Created On"
                        value={leadData?.createdOn ? moment(leadData?.createdOn).format("MMM Do YY") : ""}
                      />
                    </View>
                  </View>
                )}

                {/* APPLICATION INFO */}
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>Application Information</Text>
                    <Icon
                      name="edit"
                      size={22}
                      onPress={() => onClickEdit(leadId, leadData?.leadType)}
                    />
                  </View>

                  <View style={styles.infoWrap}>
                    <InfoCard label="Applicant Name" value={leadData?.contactPerson} />
                    <InfoCard label="Salary" value={leadData?.salary} />
                    <InfoCard label="Company Name" value={leadData?.companyName} />
                    <InfoCard label="Job Experience" value={leadData?.jobExperience} />
                    <InfoCard label="Designation" value={leadData?.designation} />
                    <InfoCard label="Primary Phone" value={leadData?.primaryPhone} />
                    <InfoCard label="City" value={leadData?.city} />
                  </View>
                </View>

                {/* COMPANY INFO */}
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>Company Information</Text>
                    <Icon
                      name="edit"
                      size={22}
                      onPress={() => onClickEdit(leadId, leadData?.leadType)}
                    />
                  </View>

                  <View style={styles.infoWrap}>
                    <InfoCard label="Company Name" value={leadData?.companyName} />
                    <InfoCard label="Company Id" value={leadData?.companyId} />
                  </View>
                </View>

                {/* CREDIT SUMMARY */}
                {["proprietorship", "privateLimited", "partnership", "llp"].includes(entity) && (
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
                )}
              </>
            )}
          </ScrollView>
        </KeyboardAwareScrollView>
      </View>
      </View>

      {/* FIXED BOTTOM BUTTONS */}
      <View style={styles.footerContainer}>
        <CustomSubmitButton
          variant="contained"
          title="Save"
          onPress={() => formik.handleSubmit()}
        />

        <CustomSubmitButton
          title="Ready to Login"
          onPress={() => handleLogin(leadId)}
          disabled={loading}
          loading={loading}
        />

        <CustomSubmitButton
          title="Reject"
          onPress={() => handleReject(leadId)}
          disabled={loading}
          loading={loading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentScroll: { flex: 1 },
  content: { },

  card: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    marginVertical: 10,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderStyle: "dotted",
    borderColor: "#ccc",
  },

  cardTitle: { fontSize: 16, fontWeight: "600" },

  infoWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },

  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#ddd",
    gap: 10,
  },
});
