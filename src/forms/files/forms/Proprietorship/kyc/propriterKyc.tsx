import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import FileUploadFieldModified from "@/src/ui/filesUploader2";
import { pickAndUploadFiles } from "@/src/utills/fileUploader";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';
const PropriterKycForm = React.memo(({ formik, leadData, addkycOtherDocumentsRow,selectedFiles,setDirty }: any) => {
  const handleUpload: any = async (type: any, leadId: any, accountId: any) => {
    const result: any = await pickAndUploadFiles({ type, leadId, accountId });

    if (result.success) {
      formik?.setFieldValue(`selectedFiles.${type}`, result?.uploaded[0]);
      Alert.alert("✅ Upload Successful", "Files uploaded successfully!");
    } else {
      Alert.alert("❌ Upload Failed", result.error || "Something went wrong");
    }
  };

  const deleteDocumentRow = (index: number) => {
    const updatedDocs = [...(formik.values.kycOtherDocuments || [])];
    updatedDocs.splice(index, 1);
    formik.setFieldValue('kycOtherDocuments', updatedDocs);

    const updatedSelectedFiles = [...(formik.values.selectedFiles?.kycOtherDocuments || [])];
    updatedSelectedFiles.splice(index, 1);
    formik.setFieldValue('selectedFiles.kycOtherDocuments', updatedSelectedFiles);
  };

  const onDelete = (type:any, index:any) => {

    
    let selectedFiles = formik?.values?.selectedFiles

    selectedFiles[type]?.links?.filter((_:any,i:any) =>  index !== i )

    formik?.setFieldValue('selectedFiles',selectedFiles)

  }

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 16, fontWeight: '800' }}>Proprietor KYCs</Text>
      <View style={{ flex: 1, gap: 4, marginTop: 6 }}>

        <CustomInputField
          label="Applicant Name"
          placeholder="Enter Applicant Name"
          value={formik.values.applicantName}
          onChangeText={formik.handleChange("applicantName")}
          onBlur={formik.handleBlur("applicantName")}
          errorMessage={formik?.errors?.applicantName}
        />

        <CustomInputField
          label="PAN Number"
          placeholder="Enter PAN Number"
          value={formik.values.pan}
          onChangeText={formik.handleChange("pan")}
          onBlur={formik.handleBlur("pan")}
          errorMessage={formik?.errors?.pan}
        />

        <CustomInputField
          label="Aadhaar Number"
          keyboardType='phone-pad'
          placeholder="Enter Aadhaar Number"
          value={formik.values.aadhaar} // Fix from applicantPan to applicantAadhaar
          onChangeText={formik.handleChange("aadhaar")}
          onBlur={formik.handleBlur("aadhaar")}
          errorMessage={formik?.errors?.aadhaar}
        />

        <FileUploadFieldModified 
                  label=' Pan Card'
                  formik={formik}
                  fileKey={'panCard'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 


        <FileUploadFieldModified 
                  label=' Aadhaar Card'
                  formik={formik}
                  fileKey={'aadharCard'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 
       
      <FileUploadFieldModified 
                  label='Applicant Photo'
                  formik={formik}
                  fileKey={'applicantPhoto'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 

<FileUploadFieldModified 
                  label=' Voter Id'
                  formik={formik}
                  fileKey={'voterId'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 
    

    



        <CustomSubmitButton
          title="+ Add Additional Documents"
          onPress={addkycOtherDocumentsRow}
        />

        <Text>Additional Documents: {formik?.values?.kycOtherDocuments?.length || 0}</Text>

        {/* Map Additional Documents */}
        {
          formik?.values?.kycOtherDocuments?.map((doc: any, index: number) =>
            <View
              key={`doc-${index}`}
              style={{
                flexDirection: 'column',
                borderWidth: 1,
                borderColor: '#2121211a',
                borderRadius: 10,
                padding: 10,
                marginVertical: 6,
                position: 'relative',
                gap:4
              }}
            >
              <View style={{flexDirection:'row',justifyContent:'flex-end'}} >
                          <TouchableOpacity style={ {
    
    backgroundColor: 'rgba(249, 11, 11, 0.6)',
    borderRadius: 15,
    padding: 5,
  
  }} onPress={() => deleteDocumentRow(index)}
                >
        <Icon name="delete" size={24} color="white" />
      </TouchableOpacity>

              </View>
              

              <CustomInputField
                label="Other Document Name"
                placeholder="Enter Document Name"
                value={formik.values.kycOtherDocuments[index]?.name || ''}
                onChangeText={(text:any) => {
                  const updatedDocs = [...formik.values.kycOtherDocuments];
                  updatedDocs[index] = { ...updatedDocs[index], name: text };
                  formik.setFieldValue('kycOtherDocuments', updatedDocs);
                }}
                errorMessage={formik?.errors?.kycOtherDocuments?.[index]?.name}
              />


<FileUploadFieldModified 
                  label='Upload Document File'
                  formik={formik}
                  fileKey={'kycOtherDocuments'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 

              {/* Upload button for each additional document's files */}
        



            </View>
          )
        }

      </View>
    </View>
  );
});

export default PropriterKycForm;
