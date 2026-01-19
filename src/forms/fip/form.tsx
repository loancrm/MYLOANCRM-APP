import { projectConstantsLocal } from "@/src/constants/projectConstants";
import Breadcrumb from "@/src/layout/Breadcrumb";
import CustomInlineDropdown from "@/src/ui/customInlineDropDown";
import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import CustomDatePicker from "@/src/ui/reUsbaleDatePicker";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFip } from "./hook";

export default function FipForm({ leadId, loanType }: any) {
  const { formik, loading } = useFip(leadId, loanType); 
  const navigation: any = useNavigation();
  const fipDetails = formik?.values?.fipDetails || [];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      
      {/* Breadcrumb Header */}
      <Breadcrumb
        title="Files In Progress Update"
        onBack={() => navigation.navigate("fipList")}
      />

      {/* Scrollable Form Content */}
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 14, paddingBottom: 120 }}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={50}
      >
        {fipDetails.length === 0 && (
          <Text style={{ fontSize: 16, color: "grey", textAlign: "center" }}>
            No FIP Details Found
          </Text>
        )}

        {fipDetails.map((item: any, index: number) => {
          const errors = formik?.errors?.fipDetails?.[index] || {};

          return (
            <View
              key={index}
              style={{
                marginBottom: 24,
                padding: 14,
                backgroundColor: "#f9f9f9",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#eaeaea",
              }}
            >
              {!loanType && (
                <Text style={{ fontSize: 15, fontWeight: "600", marginBottom: 6 }}>
                  Surrogate: {item?.program || "-"}
                </Text>
              )}

              <Text style={{ fontSize: 15, fontWeight: "600", marginBottom: 12 }}>
                Leader: {item?.bankName || "-"}
              </Text>

              {/* Login Date */}
              <CustomDatePicker
                label="Login Date"
                initialDate={item?.loginDate ? new Date(item.loginDate) : null}
                placeholder="Select login date"
                onDateChange={(val: any) =>
                  formik.setFieldValue(`fipDetails.${index}.loginDate`, val)
                }
                errorMessage={errors?.loginDate}
              />

              {/* FIP Status */}
              <CustomInlineDropdown
                label="Status"
                selectKey={"name"}
                options={projectConstantsLocal.BANKSSAVED_STATUS}
                value={item?.fipStatus}
                onSelect={(val: any) =>
                  formik.setFieldValue(`fipDetails.${index}.fipStatus`, val)
                }
                errorMessage={errors?.fipStatus}
              />

              {/* Remarks */}
              <CustomInputField
                label="Remarks"
                value={item?.fipRemarks}
                onChangeText={(val: any) =>
                  formik.setFieldValue(`fipDetails.${index}.fipRemarks`, val)
                }
                multiline
                errorMessage={errors?.fipRemarks}
              />
            </View>
          );
        })}
      </KeyboardAwareScrollView>

      {/* FIXED BOTTOM SAVE BUTTON */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 14,
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderColor: "#eee",
        }}
      >
        <CustomSubmitButton
          title="Save"
          loading={loading}
          disabled={loading}
          onPress={formik?.handleSubmit}
        />
      </View>
    </View>
  );
}
