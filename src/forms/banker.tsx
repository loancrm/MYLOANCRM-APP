import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useBankers } from "../hooks/useBankersCreate";
import Breadcrumb from "../layout/Breadcrumb";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import UserImageUploadImages from "../ui/userImageUpload";

const CRBankers = React.memo(({bankersId}:any) => {
  const { formik,loading,dirty,setDirty } = useBankers(bankersId);
  const navigation:any = useNavigation()

  // Handle file/image upload for bank image
  const handleImagePick = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
    });

    if (!result.canceled) {
      formik.setFieldValue("imageFiles", result.assets);
    }
  };

  // Add new branch
  const addBranch = () => {
    const details = formik.values.branchDetails || [];
    formik.setFieldValue("branchDetails", [
      ...details,
      { branch: "", contactPerson: "", designation: "", email: "", phone: "" },
    ]);
  };


  console.log('errors',formik?.errors?.branchDetails);
  console.log('valid',formik?.isValid);
  const [accountId, setAccountId] = useState("");
  
useEffect(() => {
    const fetchAccountId = async () => {
      try {
        const token: any = await AsyncStorage.getItem("token");
        if (!token) return;

        const decodedToken: any = jwtDecode(token);
        const id = decodedToken?.user?.accountId || "";

        setAccountId(id);
      } catch (error) {
        console.log("Error decoding token:", error);
      }
    };

    fetchAccountId();
  }, []);
return (
  <View style={{ flex: 1, backgroundColor: "#f8f8f8" }}>

    {/* HEADER */}
    <Breadcrumb
      title={bankersId ? "Edit Lender" : "Create Lender"}
      onBack={() => navigation.navigate("BankersList")}
    />

    {/* MAIN SCROLLABLE FORM */}
    <KeyboardAwareScrollView
      enableOnAndroid
      keyboardOpeningTime={0}
      extraHeight={120}
      extraScrollHeight={120}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        paddingHorizontal: 12,
        paddingBottom: 120, // 👈 IMPORTANT: space for footer button
      }}
    >

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 16,
          marginTop: 12,
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 },
        }}
      >

        {/* ---- FORM FIELDS ---- */}
        <CustomInputField
          label="Bank Name"
          required={true}
          value={formik.values.name}
          onChangeText={formik.handleChange("name")}
          onBlur={formik.handleBlur("name")}
          placeholder="Enter Bank name"
          errorMessage={formik?.errors?.name}
        />

        {/* Image Upload */}
        <UserImageUploadImages
          label="Bank Image"
          formik={formik}
          fileKey="imageFiles"
          index={null}
          accountId={accountId}
          accTypes="*/*"
          setDirty={setDirty}
        />

        {/* Branch Details */}
        {formik.values.branchDetails?.map((branch: any, i: any) => (
          <View key={i} style={{ marginTop: 24 }}>
            <Text style={{ fontWeight: "bold", fontSize: 20 }}>
              {`Branch ${i + 1} Details`}
            </Text>

            <CustomInputField
              label="Branch Name"
              required={true}
              value={branch.branch}
              onChangeText={(val: any) =>
                formik.setFieldValue(`branchDetails.${i}.branch`, val)
              }
              onBlur={formik.handleBlur(`branchDetails.${i}.branch`)}
              placeholder="Enter Branch Name"
              errorMessage={
                formik?.errors?.branchDetails?.[i]?.branch || ""
              }
            />

            <CustomInputField
              label="Contact Person"
              required={true}
              value={branch.contactPerson}
              onChangeText={(val: any) =>
                formik.setFieldValue(`branchDetails.${i}.contactPerson`, val)
              }
              onBlur={formik.handleBlur(`branchDetails.${i}.contactPerson`)}
              placeholder="Enter Person Name"
              errorMessage={
                formik?.errors?.branchDetails?.[i]?.contactPerson || ""
              }
            />

            <CustomInputField
              label="Designation"
              required={true}
              value={branch.designation}
              onChangeText={(val: any) =>
                formik.setFieldValue(`branchDetails.${i}.designation`, val)
              }
              onBlur={formik.handleBlur(`branchDetails.${i}.designation`)}
              placeholder="Enter Designation"
              errorMessage={
                formik?.errors?.branchDetails?.[i]?.designation || ""
              }
            />

            <CustomInputField
              label="Email"
              required={true}
              value={branch.email}
              onChangeText={(val: any) =>
                formik.setFieldValue(`branchDetails.${i}.email`, val)
              }
              onBlur={formik.handleBlur(`branchDetails.${i}.email`)}
              placeholder="Enter Email"
              errorMessage={
                formik?.errors?.branchDetails?.[i]?.email || ""
              }
            />

            <CustomInputField
              label="Phone"
              required={true}
              value={branch.phone}
              onChangeText={(val: any) =>
                formik.setFieldValue(`branchDetails.${i}.phone`, val)
              }
              onBlur={formik.handleBlur(`branchDetails.${i}.phone`)}
              placeholder="Enter Phone Number"
              keyboardType="number-pad"
              errorMessage={
                formik?.errors?.branchDetails?.[i]?.phone || ""
              }
            />
          </View>
        ))}

        <CustomSubmitButton
          title="+ Add Additional Branch Details"
          buttonStyle={{
            marginTop: 16,
            backgroundColor: "#6f5ede",
            padding: 12,
            borderRadius: 8,
            alignSelf: "flex-start",
          }}
          textStyle={{ color: "white" }}
          onPress={addBranch}
          loading={loading}
        />

      </View>
    </KeyboardAwareScrollView>

    {/* ---- FIXED BOTTOM FOOTER ---- */}
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: "row",
        padding: 16,
        backgroundColor: "#fff",
        justifyContent: "center",
        borderTopWidth: 1,
        borderColor: "#eee",
      }}
    >
      <CustomSubmitButton
        title="Go Back"
        variant="outlined"
        onPress={() => navigation.navigate('BankersList')}
      />

      <View style={{ width: 16 }} />

      <CustomSubmitButton
        title={bankersId ? "Update Lender" : "Add Lender"}
        disabled={!formik?.isValid || !formik?.dirty || loading}
        onPress={formik.handleSubmit}
        loading={loading}
      />
    </View>
  </View>
);



});


const styles = StyleSheet.create({
  container: {
    padding: 16,
   
    flexGrow: 1,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  label: {
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 6,
    fontSize: 16,
    color: "#222",
  },
  required: {
    color: "red",
  },
  datePickerButton: {
    height: 44,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  dateText: {
    fontSize: 15,
    color: "#000",
  },
  placeholderText: {
    fontSize: 15,
    color: "#aaa",
  },
  errorText: {
    color: "red",
    marginTop: 4,
    fontSize: 13,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  picker: {
    height: 44,
    width: "100%",
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    minHeight: 80,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    backgroundColor: "#fff",
  },
  goBackButton: {
    backgroundColor: "#ccc",
    marginTop: 12,
  },
  goBackButtonText: {
    color: "#333",
  },
  datePicker: {
    backgroundColor: "white",
  },
});

export default CRBankers;
