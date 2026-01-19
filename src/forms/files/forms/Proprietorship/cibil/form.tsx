import CustomSubmitButton from '@/src/ui/customSubmitButton';
import CustomInputField from '@/src/ui/customTextField';
import UploadPreviewContainer from '@/src/ui/uploadPreviewContainer';
import React from 'react';
import {
    ScrollView,
    Text,
    View
} from 'react-native';
import { usePropriterCibil } from './hook';

export default function PropriterShipCibilForm({ data, leadData, refresh }: any) {
  const { formik, selectFiles } = usePropriterCibil(data, leadData, refresh);

  return (
   
        <View style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={{
              padding: 10,
              paddingBottom: 120, // 👈 ensures last field isn't hidden by keyboard
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={{ fontSize: 16, fontWeight: '800' }}>Proprietor Details</Text>

            <View style={{ gap: 6, marginTop: 6 }}>
              <CustomInputField
                label="Applicant Name"
                placeholder="Enter Applicant Name"
                value={formik.values.applicantName}
                onChangeText={formik.handleChange('applicantName')}
                onBlur={formik.handleBlur('applicantName')}
                errorMessage={formik?.errors?.applicantName}
              />

              <CustomInputField
                label="PAN Number"
                placeholder="Enter PAN Number"
                value={formik.values.pan}
                onChangeText={formik.handleChange('pan')}
                onBlur={formik.handleBlur('pan')}
                errorMessage={formik?.errors?.pan}
              />

              <CustomInputField
                label="Aadhaar Number"
                placeholder="Enter Aadhaar Number"
                value={formik.values.aadhaar}
                onChangeText={formik.handleChange('aadhaar')}
                onBlur={formik.handleBlur('aadhaar')}
                errorMessage={formik?.errors?.aadhaar}
              />

              <CustomInputField
                label="Email"
                placeholder="Enter Email"
                value={formik.values.email}
                onChangeText={formik.handleChange('email')}
                onBlur={formik.handleBlur('email')}
                errorMessage={formik?.errors?.email}
              />

              <CustomInputField
                label="CIBIL Score"
                keyboardType="phone-pad"
                placeholder="Enter CIBIL Score"
                value={formik.values.cibilScore}
                onChangeText={formik.handleChange('cibilScore')}
                onBlur={formik.handleBlur('cibilScore')}
                errorMessage={formik?.errors?.cibilScore}
              />

            <UploadPreviewContainer 
            label='Applicant Photo'
            files={formik?.values?.selectedFiles?.['cibilReport']?.links || []}
            old={formik?.values?.selectedFiles?.['cibilReport']?.uploadedFiles ||[]}
            onUploadPress={() => selectFiles('cibilReport', '*/*')}
            onDelete={() => {
                let selectedFiles:any = formik?.values?.selectedFiles

                selectedFiles['cibilReport'].links = []

                formik.setFieldValue('selectedFiles',selectedFiles)
                formik.setFieldTouched('selectedFiles',true)
            }}

           />

             
            </View>

            {/* Co-Applicant Section */}
            <Text style={{ fontSize: 16, fontWeight: '800', marginTop: 16 }}>
              Co-Applicant Details
            </Text>

            <View style={{ flex: 1, gap: 4, marginTop: 6 }}>
              {formik.values.coApplicantCibil.map((coApplicant: any, index: number) => (
                <View key={index} style={{ marginBottom: 16 }}>
                  <CustomInputField
                    label={`Co-Applicant Name #${index + 1}`}
                    placeholder="Enter Co-Applicant Name"
                    value={formik.values.coApplicantCibil[index]?.name}
                    onChangeText={formik.handleChange(`coApplicantCibil.${index}.name`)}
                    onBlur={formik.handleBlur(`coApplicantCibil.${index}.name`)}
                    errorMessage={formik.errors.coApplicantCibil?.[index]?.name}
                  />

                  <CustomInputField
                    label="Co-Applicant PAN Number"
                    placeholder="Enter PAN Number"
                    value={formik.values.coApplicantCibil[index]?.panNumber}
                    onChangeText={formik.handleChange(`coApplicantCibil.${index}.panNumber`)}
                    onBlur={formik.handleBlur(`coApplicantCibil.${index}.panNumber`)}
                    errorMessage={formik.errors.coApplicantCibil?.[index]?.panNumber}
                  />

                  <CustomInputField
                    label="Co-Applicant Aadhar Number"
                    keyboardType="phone-pad"
                    placeholder="Enter Aadhar Number"
                    value={formik.values.coApplicantCibil[index]?.aadharNumber}
                    onChangeText={formik.handleChange(`coApplicantCibil.${index}.aadharNumber`)}
                    onBlur={formik.handleBlur(`coApplicantCibil.${index}.aadharNumber`)}
                    errorMessage={formik.errors.coApplicantCibil?.[index]?.aadharNumber}
                  />

                  <CustomInputField
                    label="Co-Applicant Mobile Number"
                    keyboardType="phone-pad"
                    placeholder="Enter Mobile Number"
                    value={formik.values.coApplicantCibil[index]?.mobileNumber}
                    onChangeText={formik.handleChange(`coApplicantCibil.${index}.mobileNumber`)}
                    onBlur={formik.handleBlur(`coApplicantCibil.${index}.mobileNumber`)}
                    errorMessage={formik.errors.coApplicantCibil?.[index]?.mobileNumber}
                  />

                  <CustomInputField
                    label="Co-Applicant Cibil Score"
                    keyboardType="phone-pad"
                    placeholder="Enter cibilScore"
                    value={formik.values.coApplicantCibil[index]?.cibilScore}
                    onChangeText={formik.handleChange(`coApplicantCibil.${index}.cibilScore`)}
                    onBlur={formik.handleBlur(`coApplicantCibil.${index}.cibilScore`)}
                    errorMessage={formik.errors.coApplicantCibil?.[index]?.cibilScore}
                  />

                 

                <UploadPreviewContainer 
            label='Applicant Photo'
            files={formik?.values?.selectedFiles?.['coApplicantCibilReport'][index]?.links || []}
          old={formik?.values?.selectedFiles?.['coApplicantCibilReport'][index]?.uploadedFiles ||[]}
            
            onUploadPress={() => selectFiles('coApplicantCibilReport', '*/*',index)}
            onDelete={() => {
                let selectedFiles:any = formik?.values?.selectedFiles

                selectedFiles['coApplicantCibilReport'][index].links = []

                formik.setFieldValue('selectedFiles',selectedFiles)

            }}

           />

                </View>
              ))}
            </View>

            <View style={{ marginTop: 20 }}>
              <CustomSubmitButton
                title="Save"
                disabled={!formik?.isValid || formik?.isSubmitting || !formik?.dirty}
                onPress={() => formik?.handleSubmit()}
              />
            </View>
          </ScrollView>
        </View>
   
  );
}
