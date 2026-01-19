import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import FileUploadFieldModified from "@/src/ui/filesUploader2";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const CoApplicantKycForm = React.memo(({formik,leadData,addkycOtherDocumentsRow,selectedFiles,setDirty}:any) => {
    
  const onDelete = (type:any, index:any) => {
    console.log('delete clicked');
    
    let selectedFiles = formik?.values?.selectedFiles

    selectedFiles[type]?.links?.filter((_:any,i:any) =>  index !== i )

    formik?.setFieldValue('selectedFiles',selectedFiles)

  }

     const deleteDocumentRow = (index: number) => {
      const updatedDocs = [...(formik.values.coApplicantOtherDocuments || [])];
      updatedDocs.splice(index, 1);
      formik.setFieldValue('coApplicantOtherDocuments', updatedDocs);
  
      const updatedSelectedFiles = [...(formik.values.selectedFiles?.coApplicantOtherDocuments || [])];
      updatedSelectedFiles.splice(index, 1);
      formik.setFieldValue('selectedFiles.coApplicantOtherDocuments', updatedSelectedFiles);
    };
      

  return (
        <View
        style={{flex:1}}
        >
<Text style={{fontSize:16,fontWeight:800}} >Co-Applicant KYCs</Text>
                <View style={{flex:1,gap:4,marginTop:6}} >
                 <CustomInputField
                label="Co-Applicant Name "
              placeholder="Enter Co-Applicant Name"
        value={formik.values.coApplicantName}
        onChangeText={formik.handleChange('coApplicantName')}
        onBlur={formik.handleBlur('coApplicantName')}
        errorMessage={formik?.errors?.coApplicantName}
                />

                 <CustomInputField
                label="Relation With Applicant "
              placeholder="Enter Relation With Applicant "
        value={formik.values.applicantRelation}
        onChangeText={formik.handleChange('applicantRelation')}
        onBlur={formik.handleBlur('applicantRelation')}
        errorMessage={formik?.errors?.applicantRelation}
                />

                <FileUploadFieldModified 
                  label='Co Applicant Photo'
                  formik={formik}
                  fileKey={'coApplicantPhoto'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />

               <FileUploadFieldModified 
                  label='Co-Applicant Pan Card'
                  formik={formik}
                  fileKey={'coApplicantPan'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 




<FileUploadFieldModified 
                  label='Co-Applicant Aadhar Card'
                  formik={formik}
                  fileKey={'coApplicantAadhaar'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  /> 
                        
<FileUploadFieldModified 
                  label='Co-Applicant Voter Id'
                  formik={formik}
                  fileKey={'coApplicantVoterId'}
                  index={null}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />
                        
                      

                       
                       



                           <CustomSubmitButton
          title="+ Add Additional Documents"
          onPress={addkycOtherDocumentsRow}
        />

         <Text>Additional Documents: {formik?.values?.coApplicantOtherDocuments?.length || 0}</Text>

        {/* Map Additional Documents */}
        {
          formik?.values?.coApplicantOtherDocuments?.map((doc: any, index: number) =>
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
                value={formik.values.coApplicantOtherDocuments[index]?.name || ''}
                onChangeText={(text:any) => {
                  const updatedDocs = [...formik.values.coApplicantOtherDocuments];
                  updatedDocs[index] = { ...updatedDocs[index], name: text };
                  formik.setFieldValue('coApplicantOtherDocuments', updatedDocs);
                }}
                errorMessage={formik?.errors?.coApplicantOtherDocuments?.[index]?.name}
              />

              {/* Upload button for each additional document's files */}
             
             <FileUploadFieldModified 
                  label='Upload Document File'
                  formik={formik}
                  fileKey={'coApplicantOtherDocuments'}
                  index={index}
                  leadData={leadData}
                  accTypes={'*/*'}
                  setDirty={setDirty}

                  />
             
     

            </View>
          )
        }

 

                </View>
        </View>
    )
})

export default CoApplicantKycForm