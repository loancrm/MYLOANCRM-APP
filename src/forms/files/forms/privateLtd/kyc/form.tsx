import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import FileUploadFieldModified from "@/src/ui/filesUploader2";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from 'react-native-vector-icons/MaterialIcons';
import { usePrivateLtdKyc } from "./hook";

const PrivateLtdKyc = ({ data, leadData, refresh }: any) => {
  const {
    formik,
    addDirectorsKycsRow,
    deleteDirectorsKycsRow,
    loading,
    dirty,
    setDirty,
  } = usePrivateLtdKyc(data, leadData, refresh);

  const [editingValues, setEditingValues] = useState<any>({});

  const handleTextChange = (index: any, field: any, value: any) => {
    setEditingValues((prev: any) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }));
  };

  const handleBlur = (index: any, field: any) => {
    formik.setFieldValue(
      `directorsKycs.${index}.${field}`,
      editingValues[`${index}-${field}`]
    );

    setEditingValues((prev: any) => {
      const updated = { ...prev };
      delete updated[`${index}-${field}`];
      return updated;
    });
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff", flexDirection: "column", gap: 4 }}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
      {/* ADD DIRECTOR BUTTON */}
      <View style={{ flexDirection: "row", alignItems: "flex-end", width: "100%" }}>
        <CustomSubmitButton title="+ Add Director" onPress={addDirectorsKycsRow} />
      </View>

      {/* SAFE MAP */}
      {(formik?.values?.directorsKycs ?? []).map((item: any, index: number) => (
        <View
          key={index}
          style={{
            flex: 1,
            borderWidth: 1,
            borderStyle: "dotted",
            borderColor: "#999",
            padding: 6,
            borderRadius: 8,
            marginTop: 10,
          }}
        >
          {/* HEADER WITH DELETE BUTTON */}
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "800" }}>
              Director - {index + 1} KYCs
            </Text>

            {index !== 0 && (
              <TouchableOpacity
                onPress={() => deleteDirectorsKycsRow(index)}
                style={{ padding: 6 }}
              >
                <Icon name="delete" size={24} color="red" />
              </TouchableOpacity>
            )}
          </View>

          {/* INPUT FIELDS */}
          <View style={{ flex: 1, gap: 4, marginTop: 6 }}>
            {/* NAME */}
            <CustomInputField
              label={`Director - ${index + 1} Name`}
              placeholder="Enter Name"
              value={
                editingValues[`${index}-name`] ??
                formik.values.directorsKycs?.[index]?.name
              }
              onChangeText={(value: any) => handleTextChange(index, "name", value)}
              onBlur={() => handleBlur(index, "name")}
              errorMessage={
                formik.errors?.directorsKycs?.[index]?.name as string
              }
            />

            {/* PAN */}
            <CustomInputField
              label={`Director - ${index + 1} PAN Number`}
              placeholder="Enter PAN Number"
              value={
                editingValues[`${index}-panNumber`] ??
                formik.values.directorsKycs?.[index]?.panNumber
              }
              onChangeText={(value: any) => handleTextChange(index, "panNumber", value)}
              onBlur={() => handleBlur(index, "panNumber")}
              errorMessage={
                formik.errors?.directorsKycs?.[index]?.panNumber as string
              }
            />

            {/* AADHAR */}
            <CustomInputField
              label={`Director - ${index + 1} Aadhar Number`}
              placeholder="Enter Aadhar Number"
              keyboardType={"phone-pad"}
              value={
                editingValues[`${index}-aadharNumber`] ??
                formik.values.directorsKycs?.[index]?.aadharNumber
              }
              onChangeText={(value: any) =>
                handleTextChange(index, "aadharNumber", value)
              }
              onBlur={() => handleBlur(index, "aadharNumber")}
              errorMessage={
                formik.errors?.directorsKycs?.[index]?.aadharNumber as string
              }
            />

            {/* MOBILE */}
            <CustomInputField
              label={`Director - ${index + 1} Mobile Number`}
              placeholder="Enter Mobile Number"
              keyboardType={"phone-pad"}
              value={
                editingValues[`${index}-mobileNumber`] ??
                formik.values.directorsKycs?.[index]?.mobileNumber
              }
              onChangeText={(value: any) =>
                handleTextChange(index, "mobileNumber", value)
              }
              onBlur={() => handleBlur(index, "mobileNumber")}
              errorMessage={
                formik.errors?.directorsKycs?.[index]?.mobileNumber as string
              }
            />

            {/* FILE UPLOADS */}
            <FileUploadFieldModified
              label="Select & Upload Pan Card"
              formik={formik}
              fileKey={"directorpanCard"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            />

            <FileUploadFieldModified
              label="Select & Upload Aadhar Card"
              formik={formik}
              fileKey={"directoraadharCard"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            />

            <FileUploadFieldModified
              label="Select & Upload Director Photo"
              formik={formik}
              fileKey={"directorPhoto"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            />

            <FileUploadFieldModified
              label="Select & Upload Voter ID"
              formik={formik}
              fileKey={"directorvoterId"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            />

            {/* OTHER DOC 1 */}
            <CustomInputField
              label={`Director - ${index + 1} Other Documents`}
              placeholder="Enter Other Documents Name"
              value={
                editingValues[`${index}-directordocName1`] ??
                formik.values.directorsKycs?.[index]?.directordocName1
              }
              onChangeText={(value: any) =>
                handleTextChange(index, "directordocName1", value)
              }
              onBlur={() => handleBlur(index, "directordocName1")}
            />

            <FileUploadFieldModified
              label="Select & Upload Attachments"
              formik={formik}
              fileKey={"directorotherDocuments1"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            />

            {/* OTHER DOC 2 */}
            <CustomInputField
              label={`Director - ${index + 1} Other Documents 2`}
              placeholder="Enter Other Documents"
              value={
                editingValues[`${index}-directordocName2`] ??
                formik.values.directorsKycs?.[index]?.directordocName2
              }
              onChangeText={(value: any) =>
                handleTextChange(index, "directordocName2", value)
              }
              onBlur={() => handleBlur(index, "directordocName2")}
            />

            <FileUploadFieldModified
              label="Select & Upload Attachments"
              formik={formik}
              fileKey={"directorotherDocuments2"}
              index={index}
              leadData={leadData}
              accTypes={"*/*"}
              setDirty={setDirty}
            /> 
          </View>
        </View>
      ))}

      {/* SAVE BUTTON */}
      <CustomSubmitButton
        title="Save"
        disabled={!formik?.isValid || loading || formik?.isSubmitting}
        loading={loading}
        onPress={formik.handleSubmit}
      />
    </KeyboardAwareScrollView>
  );
};

export default PrivateLtdKyc;
