import React from "react";
import { StyleSheet, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useAppSelector } from "../hooks/hook";
import { useCreateCallback } from "../hooks/useCreateCallBack";
import Breadcrumb from "../layout/Breadcrumb";
import { RootState } from "../store/store";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import CustomSubmitButton from "../ui/customSubmitButton";
import CustomInputField from "../ui/customTextField";
import CustomDatePicker from "../ui/reUsbaleDatePicker";
import { convertToTitle } from "../utills/convertTitle";

const CallBackForm = React.memo(({ navigation, loanType, callBackId }: any) => {
  const { activeSubscription } = useAppSelector(
    (state: RootState) => state?.subscription
  );

  const {
    formik,
    users,
    loading,
    isSourcedRole
  } = useCreateCallback(activeSubscription?.accountId, navigation, callBackId, loanType);

  return (
    <View style={styles.screenContainer}>
      
      {/* 🔹 Breadcrumb Header */}
      <Breadcrumb
        title={callBackId ? "Edit Callback" : "Create Callback"}
        subtitle={`(${convertToTitle(loanType)})`}
        onBack={() => navigation.navigate('CallbacksList')}
      />

      {/* 🔹 Form Wrapper */}
      <View style={styles.cardContainer}>
        <KeyboardAwareScrollView
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={80}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Form Fields */}
          <View style={styles.inputViewWrapper}>

            <CustomInputField
              label="Business Name"
              required={true}
              value={formik.values.businessName}
              onChangeText={formik.handleChange("businessName")}
              onBlur={formik.handleBlur("businessName")}
              placeholder="Enter Business Name"
              errorMessage={formik?.errors?.businessName}
            />

            <CustomInputField
              label="Phone"
              required={true}
              value={formik.values.phone}
              onChangeText={formik.handleChange("phone")}
              onBlur={formik.handleBlur("phone")}
              placeholder="Enter Phone"
              keyboardType="number-pad"
              maxLength={10}
              errorMessage={formik?.errors?.phone}
            />

            <CustomDatePicker
              label="Callback date"
              initialDate={
                formik?.values?.date ? new Date(formik?.values?.date) : null
              }
              placeholder="Select callback date"
              onDateChange={(value: any) =>
                formik.setFieldValue("date", value)
              }
              errorMessage={formik?.errors?.date}
            />

      {
      !isSourcedRole &&
      <CustomInlineDropdown
              label="Sourced By"
              selectKey="id"
              options={users || []}
              value={formik?.values?.sourcedBy}
              onSelect={(value: any) =>
                formik?.setFieldValue("sourcedBy", value)
              }
              placeholder="Select Sourced"
              required={true}
              errorMessage={formik?.errors?.sourcedBy}
            />}

            <CustomDatePicker
              label="Created On"
              initialDate={formik?.values?.createdOn || null}
              placeholder="Select Created On"
              onDateChange={(value: any) =>
                formik.setFieldValue("createdOn", value)
              }
              errorMessage={formik?.errors?.createdOn}
            />

            <CustomInputField
              label="Remarks"
              required={true}
              value={formik.values.remarks}
              onChangeText={formik.handleChange("remarks")}
              onBlur={formik.handleBlur("remarks")}
              placeholder="Enter remarks"
              multiline={true}
              errorMessage={formik?.errors?.remarks}
            />

          </View>
        </KeyboardAwareScrollView>
      </View>

      {/* 🔹 Fixed Footer Buttons */}
      <View style={styles.buttonsRow}>
        <CustomSubmitButton
          buttonStyle={{ width: "50%" }}
          variant="outlined"
          title="Cancel"
          onPress={() => navigation.navigate('CallbacksList')}
        />

        <CustomSubmitButton
          buttonStyle={{ width: "50%" }}
          title={callBackId ? "Update" : "Add"}
          loading={loading}
          disabled={!formik?.isValid || !formik?.dirty || loading}
          onPress={() => formik?.handleSubmit()}
        />
      </View>
    </View>
  );
});

export default CallBackForm;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "white",
  },

  cardContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    margin: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  scrollContent: {
    paddingBottom: 120, // prevents last fields from hiding
  },

  inputViewWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#ddd",
    gap: 8,
  },
});
