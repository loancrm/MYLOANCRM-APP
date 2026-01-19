import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import FileUploadFieldModified from "@/src/ui/filesUploader2";
import React from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { usePropriterFinancials } from "./hook";

export default function PropritorFinanceForm({ data, leadData, refresh }: any) {
  const { formik,loading,dirty,setDirty} = usePropriterFinancials(
    data,
    leadData,
    refresh
  );


  const handleDelete = (key:any,  index:any) => {

    console.log('deletehandle');
    

          let selectedFiles: any = formik?.values?.selectedFiles;

          if (selectedFiles[key][index].links?.length > 0){

          selectedFiles[key][index].links = []
        }
        else if (selectedFiles[key][index].uploadedFiles?.length > 0) {
          selectedFiles[key][index].uploadedFiles = []
        }

          formik.setFieldValue("selectedFiles", selectedFiles);
          formik.setFieldTouched("selectedFiles", true);
        }

  return (
    <KeyboardAwareScrollView
              style={{ flex: 1, backgroundColor: "#fff" ,flexDirection:'column',gap:4}}
              contentContainerStyle={{ flexGrow: 1 }}
              enableOnAndroid
              keyboardShouldPersistTaps="handled"
              extraScrollHeight={50}
            >
    
    <View style={{ flex: 1 }}>
      <CustomInputField
        label="Assessment Year"
        placeholder="Enter Year"
        keyboardType={"phone-pad"}
        value={formik.values.financialReturns[0]?.pastIncomeTax}
        onChangeText={formik.handleChange(`financialReturns.${0}.pastIncomeTax`)}
        onBlur={formik.handleBlur(`financialReturns.${0}.pastIncomeTax`)}
        errorMessage={  (formik?.errors?.financialReturns && formik?.errors?.financialReturns?.length > 0) && formik?.errors?.financialReturns[0]?.pastIncomeTax}
      />


 <FileUploadFieldModified 
                  label='Attachments'
                  formik={formik}
                  fileKey={'pastIncomeReturns'}
                  index={0}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

    

         <CustomInputField
        label="Assessment Year"
        placeholder="Enter Year"
        keyboardType={"phone-pad"}
        value={formik.values.financialReturns[0]?.presentIncomeTax}
        onChangeText={formik.handleChange(`financialReturns.${0}.presentIncomeTax`)}
        onBlur={formik.handleBlur(`financialReturns.${0}.presentIncomeTax`)}
        errorMessage={(formik?.errors?.financialReturns && formik?.errors?.financialReturns?.length > 0 ) && formik?.errors?.financialReturns[0]?.presentIncomeTax}
      />


<FileUploadFieldModified 
                  label='Attachments'
                  formik={formik}
                  fileKey={'presentIncomeReturns'}
                  index={0}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />


      <CustomSubmitButton 
      title="Save"
      disabled={loading || !formik?.isValid}
        loading={loading}
      onPress={() => formik?.handleSubmit()}
      />
    </View>
    </KeyboardAwareScrollView>
  );
}
