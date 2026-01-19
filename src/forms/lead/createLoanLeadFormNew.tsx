import { useLoanLeads } from "@/src/hooks/useLoanleadsNew";
import CustomRadioButton from "@/src/ui/customRadioButtons";
import CustomSubmitButton from "@/src/ui/customSubmitButton";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import Breadcrumb from "@/src/layout/Breadcrumb";
import Devider from "@/src/ui/devider";
import NewStepProgressBar from "@/src/ui/newStatusBar";
import { useNavigation } from "@react-navigation/native";
import BusinessAddressStep from "./steps/BusinessAddressStep";
import BusinessDetailsStep from "./steps/BusinessDetailsStep";
import ContactDetailsStep from "./steps/ContactDetailsStep";
import LoanRequirementStep from "./steps/LoanRequirementStep";
import OtherDetailsStep from "./steps/otherDetails";
import OtherDetailsNew from "./steps/otherDetailsNew";
import EmploymentDetailsStep from "./stepsLoan/employmentDetailsForm";
import LoanLeadRequirementStep from "./stepsLoan/loanRequirementForm";

const LoanLeadFormNew = React.memo(({ loanType, leadId }: any) => {
  console.log(loanType,'myloan');
  const navigation:any = useNavigation()
  const { formik, step, setStep, loading } = useLoanLeads(loanType, leadId);
  const scrollRef = React.useRef<any>(null);
  const steps = [
    <ContactDetailsStep formik={formik} loanType={true} />,
    <BusinessAddressStep formik={formik} />,
    <EmploymentDetailsStep formik={formik} />,
    <LoanLeadRequirementStep formik={formik} loanType={loanType} />,
    <OtherDetailsStep
      formik={formik}
      propertyType={undefined}
      leadSource={undefined}
      leadRemarks={undefined}
      leadSourceOptions={undefined}
      sourcedByOptions={undefined}
    />,
  ];

  const SelfEmployedSteps = [
    <BusinessDetailsStep formik={formik} lead={true} />,
    <BusinessAddressStep formik={formik} />,
    <ContactDetailsStep formik={formik} />,
    <LoanRequirementStep formik={formik} />,
    <OtherDetailsNew formik={formik} />,
  ];


 const finalSteps =
  ['homeLoan', 'lap', 'carLoan'].includes(loanType)
    ? formik?.values?.employmentStatus === "employed"
      ? steps 
      : SelfEmployedSteps
    : steps;

let showFullHead = ['homeLoan', 'lap', 'carLoan'].includes(loanType)
 

  const currentStepComponent = finalSteps[step];
let steps1 =   formik?.values?.employmentStatus === "self-employed"
              ? [ { icon: "office-building", label: "Business Details" },
  { icon: "navigation-variant", label: "Address Details" },
  { icon: "account", label: "Contact Details" },
  { icon: "finance", label: "Loan Details" },
   { icon: "clipboard-list-outline", label: "Other Details" }]
              : [{ icon: "contacts", label: "Apllicant Details" }
                ,   { icon: "navigation-variant", label: "Address Details" },
                
                { icon: "office-building", label: "Employment Details" },
               { icon: "finance", label: "Loan Details" },
   { icon: "clipboard-list-outline", label: "Other Details" }]
 return (
  <View style={{ flex: 1, backgroundColor: "white" }}>
  <Breadcrumb 
  title={` ${leadId ? 'Edit' : 'Create'} ${loanType}`}
  onBack={() => navigation.navigate('LeadsList')}
/>
    {/* HEADER + STEPS (25%) */}
    <View  style={[
    styles.headerSection,
    { flex: showFullHead ? 0.20 : 0.10 }
  ]}>
      {/* EMPLOYMENT TYPE */}
      {['homeLoan', 'lap', 'carLoan'].includes(formik?.values?.loanType) && (
        <View style={{ marginBottom: 10 }}>
          <Text style={styles.headingLabel}>Select Employment Type</Text>

          <View style={{ flexDirection: "row", gap: 12 }}>
            <CustomRadioButton
              label="Employed"
              selected={formik?.values?.employmentStatus === "employed"}
              onPress={() => {
                formik.resetForm();
                formik.setFieldValue("employmentStatus", "employed");
                setStep(0);
              }}
              value=""
            />

            <CustomRadioButton
              label="Self-Employed"
              selected={formik?.values?.employmentStatus === "self-employed"}
              onPress={() => {
                formik.resetForm();
                formik.setFieldValue("employmentStatus", "self-employed");
                setStep(0);
              }}
              value=""
            />
          </View>
        </View>
      )}

      {/* STEP PROGRESS BAR */}
      <NewStepProgressBar steps={steps1} currentStep={step} />
    </View>

    {/* MAIN FORM CONTAINER (75%) */}
    <View style={[
    styles.formSection,
    { flex: showFullHead ? 0.80 : 0.9 }
  ]}>
      <Text style={styles.sectionTitle}>
        {steps1[step]?.label}
      </Text>

      <Devider />

      <KeyboardAwareScrollView
        ref={scrollRef}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={50}
      >
        <View style={styles.inputWrapper}>
          {currentStepComponent}
        </View>
      </KeyboardAwareScrollView>
    </View>

    {/* BOTTOM BUTTONS */}
    <View style={styles.buttonsRow}>
      <CustomSubmitButton
        title="Previous"
        onPress={() => setStep(step - 1)}
        disabled={step === 0}
      />

      <CustomSubmitButton
        title={step === finalSteps.length - 1 ? "Submit" : "Next"}
        loading={loading}
        onPress={() => formik.handleSubmit()}
        disabled={!formik?.isValid || loading}
      />
    </View>

  </View>
);

});

export default LoanLeadFormNew;

const styles = StyleSheet.create({
  headerSection: {
   
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 4,
    justifyContent: "flex-start",
    borderBottomWidth: 1,
    borderColor: "#2121211a",
    backgroundColor: "white",
  },

  formSection: {
  
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    margin: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#111",
  },

  headingLabel: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },

  inputWrapper: {
    flexDirection: "column",
    gap: 10,
  },

  buttonsRow: {
    height: 70,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "white",
    gap: 10,
  },
});
