import { projectConstantsLocal } from "@/src/constants/projectConstants";
import { getAllBanks, getApprovedLogins, getLoanLeads } from "@/src/features/logins/slice";
import { clearSanctionData, getloanSanctionsList, getloanSanctionsListCount, putPlapApproved } from "@/src/features/sanctions/slice";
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
import React, { useEffect, useMemo } from "react";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";


export default function SanctionLoanForm({ leadId,loanType }: any) {
  const dispatch = useAppDispatch();

  console.log('myleadId',leadId);
  

    const navigation:any = useNavigation()
 
    const {approvedLogins,approvedLoginsLoading,loanLeadData,loanLeadDataLoading} = useAppSelector((state:RootState) => state.logins)

    const {update,updateError} = useAppSelector((state:RootState)=>state.sanction)


  console.log('savelogins',approvedLogins);
  

  const refetch = () => {

    const filters = {
         from:0,
        count:10,
        'loanType-eq':loanType,
        'employmentStatus-eq':'employed'
    }

  
              dispatch(getloanSanctionsListCount(filters));
          dispatch(getloanSanctionsList(filters))

  }
  const loading = useMemo(( ) => {
    return approvedLoginsLoading || loanLeadDataLoading
  },[approvedLoginsLoading,loanLeadDataLoading])

  useEffect(() => {
    if (update?.result) {
        dispatch(showSnackbar({message:'saved',type:'success'}))
        dispatch(clearSanctionData())
        refetch()
        navigation.navigate('SanctionsList')
    }
    if (updateError) {
        dispatch(showSnackbar({message:updateError,type:'error'}))
        dispatch(clearSanctionData())
    }
  },[update,updateError])

  useEffect(() => {
    dispatch(getAllBanks());
    dispatch(getApprovedLogins(leadId));
    dispatch(getLoanLeads(leadId));
  }, [dispatch,leadId]);

  // ---------- FORMIK ----------
const formik: any = useFormik({
  enableReinitialize: true,
initialValues: {
  sanctions: Array.isArray(approvedLogins)
    ? approvedLogins
        .filter((lead: any) => lead && typeof lead === "object")  // prevent null items
        .map((lead: any) => ({
          id: lead?.id ?? "",
          loanType: lead?.loanType ?? "",
          employmentStatus: lead?.employmentStatus ?? "",
          businessName: lead?.businessName ?? "",
          businessEntity: lead?.businessEntity ?? "",
          businessVintage: lead?.businessVintage ?? "",
          natureofBusiness: lead?.natureofBusiness ?? "",
          product: lead?.product ?? "",
          businessTurnover: lead?.businessTurnover ?? "",
          contactPerson: lead?.contactPerson ?? "",
          designation: lead?.designation ?? "",
          employmentType: lead?.employmentType ?? "",
          salary: lead?.salary ?? "",
          companyName: lead?.companyName ?? "",
          jobExperience: lead?.jobExperience ?? "",
          primaryPhone: lead?.primaryPhone ?? "",
          secondaryPhone: lead?.secondaryPhone ?? "",
          email: lead?.email ?? "",
          gender: lead?.gender ?? "",
          officialEmailId: lead?.officialEmailId ?? "",
          addressLine1: lead?.addressLine1 ?? "",
          addressLine2: lead?.addressLine2 ?? "",
          city: lead?.city ?? "",
          state: lead?.state ?? "",
          pincode: lead?.pincode ?? "",
          companyAddress: lead?.companyAddress ?? "",
          loanRequirement: lead?.loanRequirement ?? "",
          sanctionedAmount: lead?.sanctionedAmount ?? "",
          disbursedAmount: lead?.disbursedAmount ?? "",
          approvalDate: lead?.approvalDate ?? "",
          disbursalDate: lead?.disbursalDate ?? "",
          approvedRemarks: lead?.remarks ?? "",
          approvedStatus: lead?.leadInternalStatus ?? "",
          processCode: lead?.processCode ?? "",
          productType: lead?.productType ?? "",
          lan: lead?.customId ?? "",
        }))
    : [],
},



  onSubmit: (values) => {
    const reqData = {
      id: leadId,
      data: values?.sanctions,
    };

    dispatch(putPlapApproved(reqData));
  },
});


  if (loading) {
    return <Text>Loading sanctions...</Text>;
  }

  return (
   <View style={{flex:1}} >
    <Breadcrumb 
    title="Sanctions Update"
    subtitle={`(${loanType})`}
    onBack={()=> navigation.navigate('SanctionsList')}
    />
    <View style={{flex:1,padding:12,flexDirection:'column',gap:4}} >
     <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 10 }}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
    >
      { formik.values.sanctions?.length > 0 && formik.values.sanctions?.map((item: any, index: number) => (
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

          {/* LAN */}
          <CustomInputField
            label="LAN"
            required={true}
            value={item.lan}
            onChangeText={formik.handleChange(`sanctions[${index}].lan`)}
            onBlur={formik.handleBlur(`sanctions[${index}].lan`)}
            placeholder="Enter LAN"
            errorMessage={formik?.errors?.sanctions?.[index]?.lan}
          />

       
          {/* Bank */}
          <Text>Lender : {item?.bankName}</Text>

          {/* Sanctioned Amount */}
          <CustomInputField
            label="Sanctioned Amount"
            required={true}
            keyboardType={'numeric'}
            value={item.sanctionedAmount?.toString() || ""}
            onChangeText={formik.handleChange(
              `sanctions[${index}].sanctionedAmount`
            )}
            onBlur={formik.handleBlur(
              `sanctions[${index}].sanctionedAmount`
            )}
            placeholder="Enter Sanctioned Amount"
            errorMessage={
              formik?.errors?.sanctions?.[index]?.sanctionedAmount
            }
          />

          {/* Disbursed Amount */}
          <CustomInputField
            label="Disbursed Amount"
            required={true}
            keyboardType={'numeric'}
            value={item.disbursedAmount?.toString() || ""}
            onChangeText={formik.handleChange(
              `sanctions[${index}].disbursedAmount`
            )}
            onBlur={formik.handleBlur(
              `sanctions[${index}].disbursedAmount`
            )}
            placeholder="Enter Disbursed Amount"
            errorMessage={
              formik?.errors?.sanctions?.[index]?.disbursedAmount
            }
          />

          {/* ROI */}
          <CustomInputField
            label="ROI (%)"
            required={true}
            keyboardType="numeric"
            value={item.roi?.toString() || ""}
            onChangeText={formik.handleChange(`sanctions[${index}].roi`)}
            onBlur={formik.handleBlur(`sanctions[${index}].roi`)}
            placeholder="Enter ROI"
            errorMessage={formik?.errors?.sanctions?.[index]?.roi}
          />

          {/* Tenure */}
          <CustomInputField
            label="Tenure"
            required={true}
            keyboardType="numeric"
            value={item.tenure?.toString() || ""}
            onChangeText={formik.handleChange(`sanctions[${index}].tenure`)}
            onBlur={formik.handleBlur(`sanctions[${index}].tenure`)}
            placeholder="Enter Tenure"
            errorMessage={formik?.errors?.sanctions?.[index]?.tenure}
          />

          {/* Process Code */}
          <CustomInlineDropdown
            label={"Process Code"}
            selectKey="id"
            options={projectConstantsLocal.PROCESS_CODES || []}
            value={item?.processCode}
            onSelect={(val:any) => formik.setFieldValue(`sanctions[${index}].processCode`, val)}
            placeholder="Select Process Code"
            required={true}
            errorMessage={formik?.errors?.sanctions?.[index]?.processCode}
          />

          {/* Product Type */}
          <CustomInlineDropdown
            label={"Product Type"}
            selectKey="id"
            options={projectConstantsLocal.PRODUCT_TYPES || []}
            value={item?.productType}
            onSelect={(val:any) => formik.setFieldValue(`sanctions[${index}].productType`, val)}
            placeholder="Select Product Type"
            required={true}
            errorMessage={formik?.errors?.sanctions?.[index]?.productType}
          />

          {/* Sanction Date */}
          <CustomDatePicker
            label="Sanction Date"
            initialDate={
              item.approvalDate ? new Date(item.approvalDate) : null
            }
            placeholder="Select Sanction Date"
            onDateChange={formik.handleChange(
              `sanctions[${index}].approvalDate`
            )}
            errorMessage={formik?.errors?.sanctions?.[index]?.approvalDate}
          />

          {/* Status */}
          <CustomInlineDropdown
            label={"Status"}
            selectKey="name"
            options={projectConstantsLocal.APPROVALS_STATUS || []}
            value={item?.approvedStatus}
            onSelect={formik.handleChange(
              `sanctions[${index}].approvedStatus`
            )}
            placeholder="Select Status"
            required={true}
            errorMessage={formik?.errors?.sanctions?.[index]?.approvedStatus}
          />

          {/* Disbursal Date */}
          <CustomDatePicker
            label="Disbursed Date"
            initialDate={
              item.disbursalDate ? new Date(item.disbursalDate) : null
            }
            placeholder="Select Disbursed Date"
            onDateChange={formik.handleChange(
              `sanctions[${index}].disbursalDate`
            )}
            errorMessage={formik?.errors?.sanctions?.[index]?.disbursalDate}
          />

          {/* Remarks */}
          <CustomInputField
            label="Remarks"
            required={true}
            value={item.approvedRemarks}
            onChangeText={formik.handleChange(
              `sanctions[${index}].approvedRemarks`
            )}
            onBlur={formik.handleBlur(
              `sanctions[${index}].approvedRemarks`
            )}
            placeholder="Enter Remarks"
            multiline={true}
            errorMessage={
              formik?.errors?.sanctions?.[index]?.approvedRemarks
            }
          />
        </View>
      ))}

      {/* BUTTON */}

    </KeyboardAwareScrollView>
          <CustomSubmitButton
        title="Save"
        buttonStyle={{ width: "100%" }}
        onPress={formik.handleSubmit}
      />
    </View>
   </View>
  );
}


const styles = {
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#6C63FF",
    color: "white",
    padding: 15,
    textAlign: "center",
    borderRadius: 10,
    fontSize: 16,
    marginTop: 20,
  },
};
