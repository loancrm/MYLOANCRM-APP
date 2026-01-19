import { useLeadsForm } from "@/src/hooks/useLeadForm";
import Breadcrumb from "@/src/layout/Breadcrumb";
import CustomSubmitButton from "@/src/ui/customSubmitButton";
import Devider from "@/src/ui/devider";
import NewStepProgressBar from "@/src/ui/newStatusBar";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import BusinessAddressStep from "./steps/BusinessAddressStep";
import BusinessDetailsStep from "./steps/BusinessDetailsStep";
import ContactDetailsStep from "./steps/ContactDetailsStep";
import LoanRequirementStep from "./steps/LoanRequirementStep";
import OtherDetailsNew from "./steps/otherDetailsNew";

const CreateLeadsFormNew = React.memo(({ leadId,from }: any) => {
  const { formik, step, setStep,loading } = useLeadsForm(leadId,from);
  const navigation:any = useNavigation()
  const scrollRef = React.useRef<any>(null);
React.useEffect(() => {
  scrollRef.current?.scrollToPosition(0, 0, true);
}, [step]);

    const stepsList= [
      { icon: "office-building", label: "Business Details" },
  { icon: "navigation-variant", label: "Address Details" },
  { icon: "account", label: "Contact Details" },
  { icon: "finance", label: "Loan Details" },
   { icon: "clipboard-list-outline", label: "Other Details" }]

  const steps = [
    <BusinessDetailsStep formik={formik} />,
    <BusinessAddressStep formik={formik} />,
    <ContactDetailsStep formik={formik} />,
    <LoanRequirementStep formik={formik} />,
    <OtherDetailsNew formik={formik} />,
  ];



  return (
  

<View style={{ flex: 1, backgroundColor: "white" }}>
      <Breadcrumb 
  title={ leadId ? "Edit Business Loan" :"Create Business Loan"}
  onBack={() => navigation.navigate(from ? from : 'LeadsList')}
/>
  {/* head */}
  <View style={styles.headingWaraper}>
          <NewStepProgressBar
            steps={stepsList}
            currentStep={step}
          />
       
  </View> 
 
  <View style={{
     backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    margin: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    flexDirection:'column',
    flex: 0.75
  }} >
    <Text style={{
 
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#111",
  
    }} >
      {
        stepsList[step]?.label
      }

          </Text>

          <Devider />

   <KeyboardAwareScrollView
            // style={{flex: 0.75 }}
             ref={scrollRef}
            enableOnAndroid
            keyboardShouldPersistTaps="handled"
            extraScrollHeight={50}
          >
<View style={styles.inputViewWraper}>

  {steps[step]}
</View>
</KeyboardAwareScrollView>

  </View>

  {/* body */}


{/* buttons */}
<View style={styles.buttonsRow}>
   <CustomSubmitButton
   variant='outlined'
            title="Previous"
            onPress={() => setStep(step - 1)}
            buttonStyle={{width:'50%'}}
            disabled={step === 0}
          />

          <CustomSubmitButton
            loading={loading}
            title={step === steps.length - 1 ? "Submit" : "Next"}
            onPress={() => formik.handleSubmit()}
            buttonStyle={{width:'50%'}}
            disabled={!formik?.isValid || loading}
          />
</View>


</View>

   

  );
});


const styles = StyleSheet.create({
  headingWaraper: {
    flex: 0.12,
    display:'flex',
    alignItems:'center',
    flexDirection:'row',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: '#2121211a',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#18181B',
  },
  inputViewWraper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 100, // give padding so last fields not hidden by buttons
  },
  buttonsRow: {
    flex: 0.1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: 'white',
    borderTopWidth: 1,
    gap:4,
    borderColor: '#ddd',
  },
});
export default CreateLeadsFormNew;
