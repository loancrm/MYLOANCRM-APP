import { projectConstantsLocal } from "@/src/constants/projectConstants";
import { getAllBanks, getLeadData } from "@/src/features/logins/slice";
import {
  clearSanctionData,
  getSanctions,
  updateSanction
} from "@/src/features/sanctions/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import Breadcrumb from "@/src/layout/Breadcrumb";
import { RootState } from "@/src/store/store";

import CustomInlineDropdown from "@/src/ui/customInlineDropDown";
import CustomSubmitButton from "@/src/ui/customSubmitButton";
import CustomInputField from "@/src/ui/customTextField";
import CustomDatePicker from "@/src/ui/reUsbaleDatePicker";

import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function SanctionForm({ leadId }: any) {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();

  const { sanctions, sanctionsLoading, update, updateLoading, updateError } =
    useAppSelector((state: RootState) => state.sanction);

  // --------------------------------------------------------
  // LOCAL INITIAL VALUES STATE (Prevents Form Resets)
  // --------------------------------------------------------
  const [initialFormValues, setInitialFormValues] = useState({
    sanctions: [],
  });

  useEffect(() => {
    if (sanctions?.length) {
      setInitialFormValues({
        sanctions: sanctions.map((item: any) => ({
          id: item?.id,
          lan: item?.lan || "",
          program: item?.program || "",
          bankName: item?.bankName || "",
          sanctionedAmount: item?.sanctionedAmount || "",
          disbursedAmount: item?.disbursedAmount || "",
          roi: item?.roi || "",
          tenure: item?.tenure || "",
          processCode: item?.processCode || "",
          productType: item?.productType || "",
          approvalDate: item?.approvalDate || "",
          approvedStatus: item?.approvedStatus || "",
          disbursalDate: item?.disbursalDate || "",
          approvedRemarks: item?.approvedRemarks || "",
        })),
      });
    }
  }, [sanctions]);

  // --------------------------------------------------------
  // FETCH ONCE
  // --------------------------------------------------------
  useEffect(() => {
    dispatch(getAllBanks());
    dispatch(getLeadData(leadId));
    dispatch(getSanctions(leadId));
  }, []);

  const loading = useMemo(() => {
    return sanctionsLoading || updateLoading;
  }, [sanctionsLoading, updateLoading]);

  // --------------------------------------------------------
  // HANDLE UPDATE RESPONSE
  // --------------------------------------------------------
  useEffect(() => {
    if (update?.result) {
      dispatch(showSnackbar({ message: "Saved", type: "success" }));
      dispatch(clearSanctionData());
      navigation.navigate("SanctionsList"); // no refetch here
    }

    if (updateError) {
      dispatch(showSnackbar({ message: updateError, type: "error" }));
      dispatch(clearSanctionData());
    }
  }, [update, updateError]);

  // --------------------------------------------------------
  // FORMIK
  // --------------------------------------------------------
  const formik: any = useFormik({
    enableReinitialize: true,
    initialValues: initialFormValues,

    onSubmit: (values) => {
      const reqData = {
        id: leadId,
        data: values?.sanctions,
      };

      dispatch(updateSanction(reqData)).catch((err: any) =>
        console.log("Submit Error:", err)
      );
    },
  });

  if (sanctionsLoading) {
    return <Text>Loading sanctions...</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Breadcrumb
        title="Sanctions Update"
        onBack={() => navigation.navigate("SanctionsList")}
      />

      <View style={{ flex: 1, padding: 12 }}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 10, paddingBottom: 120 }} // space for fixed button
          enableOnAndroid
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={50}
        >
          {formik.values.sanctions?.map((item: any, index: number) => (
            <View
              key={index}
              style={{
                padding: 15,
                borderWidth: 1,
                borderRadius: 10,
                marginBottom: 20,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
                Sanction Record #{index + 1}
              </Text>

              <CustomInputField
                label="LAN"
                required={true}
                value={item.lan}
                onChangeText={(v: any) =>
                  formik.setFieldValue(`sanctions[${index}].lan`, v)
                }
                placeholder="Enter LAN"
                errorMessage={formik.errors?.sanctions?.[index]?.lan}
              />

              <Text>Surrogate : {item?.program}</Text>
              <Text>Lender : {item?.bankName}</Text>

              <CustomInputField
                label="Sanctioned Amount"
                required={true}
                keyboardType={'numeric'}
                value={item.sanctionedAmount?.toString() || ""}
                onChangeText={(v: any) =>
                  formik.setFieldValue(`sanctions[${index}].sanctionedAmount`, v)
                }
                placeholder="Enter Sanctioned Amount"
                errorMessage={
                  formik.errors?.sanctions?.[index]?.sanctionedAmount
                }
              />

              <CustomInputField
                label="Disbursed Amount"
                required={true}
                keyboardType={'numeric'}
                value={item.disbursedAmount?.toString() || ""}
                onChangeText={(v: any) =>
                  formik.setFieldValue(`sanctions[${index}].disbursedAmount`, v)
                }
                placeholder="Enter Disbursed Amount"
                errorMessage={
                  formik.errors?.sanctions?.[index]?.disbursedAmount
                }
              />

              <CustomInputField
                label="ROI (%)"
                required={true}
                keyboardType="numeric"
                value={item.roi?.toString() || ""}
                onChangeText={(v: any) =>
                  formik.setFieldValue(`sanctions[${index}].roi`, v)
                }
                placeholder="Enter ROI"
                errorMessage={formik.errors?.sanctions?.[index]?.roi}
              />

              <CustomInputField
                label="Tenure"
                required={true}
                keyboardType="numeric"
                value={item.tenure?.toString() || ""}
                onChangeText={(v: any) =>
                  formik.setFieldValue(`sanctions[${index}].tenure`, v)
                }
                placeholder="Enter Tenure"
                errorMessage={formik.errors?.sanctions?.[index]?.tenure}
              />

              <CustomInlineDropdown
                label="Process Code"
                selectKey="id"
                options={projectConstantsLocal.PROCESS_CODES}
                value={item?.processCode}
                onSelect={(val: any) =>
                  formik.setFieldValue(`sanctions[${index}].processCode`, val)
                }
                required={true}
                errorMessage={formik.errors?.sanctions?.[index]?.processCode}
              />

              <CustomInlineDropdown
                label="Product Type"
                selectKey="id"
                options={projectConstantsLocal.PRODUCT_TYPES}
                value={item?.productType}
                onSelect={(val: any) =>
                  formik.setFieldValue(`sanctions[${index}].productType`, val)
                }
                required={true}
                errorMessage={formik.errors?.sanctions?.[index]?.productType}
              />

              <CustomDatePicker
                label="Sanction Date"
                initialDate={item.approvalDate ? new Date(item.approvalDate) : null}
                onDateChange={(date: any) =>
                  formik.setFieldValue(`sanctions[${index}].approvalDate`, date)
                }
                errorMessage={formik.errors?.sanctions?.[index]?.approvalDate}
              />

              <CustomInlineDropdown
                label="Status"
                selectKey="name"
                options={projectConstantsLocal.APPROVALS_STATUS}
                value={item?.approvedStatus}
                onSelect={(val: any) =>
                  formik.setFieldValue(
                    `sanctions[${index}].approvedStatus`,
                    val
                  )
                }
                required={true}
                errorMessage={formik.errors?.sanctions?.[index]?.approvedStatus}
              />

              <CustomDatePicker
                label="Disbursed Date"
                initialDate={
                  item.disbursalDate ? new Date(item.disbursalDate) : null
                }
                onDateChange={(date: any) =>
                  formik.setFieldValue(`sanctions[${index}].disbursalDate`, date)
                }
                errorMessage={formik.errors?.sanctions?.[index]?.disbursalDate}
              />

              <CustomInputField
                label="Remarks"
                required={true}
                value={item.approvedRemarks}
                onChangeText={(v: any) =>
                  formik.setFieldValue(
                    `sanctions[${index}].approvedRemarks`,
                    v
                  )
                }
                placeholder="Enter Remarks"
                multiline={true}
                errorMessage={
                  formik.errors?.sanctions?.[index]?.approvedRemarks
                }
              />
            </View>
          ))}
        </KeyboardAwareScrollView>

        {/* FIXED BOTTOM SAVE BUTTON */}
        <View
          style={{
            position: "absolute",
            bottom: 15,
            left: 0,
            right: 0,
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <CustomSubmitButton
            title="Save"
            buttonStyle={{ width: "100%" }}
            onPress={formik.handleSubmit}
          />
        </View>
      </View>
    </View>
  );
}
