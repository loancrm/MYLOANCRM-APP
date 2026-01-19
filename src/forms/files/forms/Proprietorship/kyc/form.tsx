import CustomSubmitButton from "@/src/ui/customSubmitButton";
import React, { useCallback } from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import CoApplicantKycForm from "./coApplicantsKyc";
import { useKycProprietorship } from "./hook";
import PropriterKycForm from "./propriterKyc";


const KycForm = React.memo(({ data, leadData,refresh}: any) => {

    const {formik,selectFiles,loading,addcoApplicantOtherDocumentsRow,saveKycsSection,dirty,setDirty} = useKycProprietorship(data,leadData,refresh)


    const addkycOtherDocumentsRow = useCallback(() => {
        let data = {
            name: '',
            kycOtherDocuments: [],
        };
        let fileData = { filesData: [], links: [], uploadedFiles: [] };

        let kycOtherDocuments = formik?.values?.kycOtherDocuments;
        kycOtherDocuments.push(data);
        formik?.setFieldValue('kycOtherDocuments', kycOtherDocuments);

        let selectedkycOtherDocuments = formik?.values?.selectedFiles?.kycOtherDocuments;
        selectedkycOtherDocuments.push(fileData);
        formik?.setFieldValue(`selectedFiles.kycOtherDocuments`, selectedkycOtherDocuments);

    }, [formik]);


   

    return (
   <View style={{ flex: 1, backgroundColor: "#fff" }}>
  <KeyboardAwareScrollView
    style={{ flex: 1 }}
    contentContainerStyle={{
      padding: 16,
      paddingBottom: 120, // ensure space above fixed footer
      gap: 20,
    }}
    enableOnAndroid
    keyboardShouldPersistTaps="handled"
    extraScrollHeight={80}
  >
    <PropriterKycForm
      formik={formik}
      leadData={leadData}
      addkycOtherDocumentsRow={addkycOtherDocumentsRow}
      selectedFiles={selectFiles}
      setDirty={setDirty}
    />

    <CoApplicantKycForm
      formik={formik}
      leadData={leadData}
      addkycOtherDocumentsRow={addcoApplicantOtherDocumentsRow}
      selectedFiles={selectFiles}
      setDirty={setDirty}
    />
  </KeyboardAwareScrollView>

  {/* FIXED BOTTOM BUTTON */}
  <View
    style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: "#fff",
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: "#eee",
    }}
  >
    <CustomSubmitButton
      disabled={!formik?.isValid || (!formik?.dirty && !dirty) || loading}
      title="Save"
      onPress={() => saveKycsSection()}
    />
  </View>
</View>

    );
});

export default KycForm;
