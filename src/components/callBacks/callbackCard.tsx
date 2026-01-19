import { RootState } from "@/src/store/store";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconButton, Menu } from "react-native-paper";
import AntDesign from "react-native-vector-icons/AntDesign";

import {
  addCallBackToArchive,
  createLeadFromCallback,
  createLoanLeadFromCallback,
  deleteAnCallBack,
  fetchCallbacks,
  PostUpdateCallBack,
} from "../../features/callbacks/slice";
import { showSnackbar } from "../../features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "../../hooks/hook";

const CallbackCard = React.memo(({ item, navigation, refetch, setLoading }: any) => {
  const dispatch = useAppDispatch();
  const [visible, setVisible] = useState(false);

  const {
    LoanLeadFromCallback,
    LoanLeadFromCallbackLoading,
    LoanLeadFromCallbackError,
    addCallBAckToArchiveLoading,
    addCallBackToArchiveError,
    addCallBackArchive,
    leadFromCallBackLoading,
    leadFromCallBackError,
    leadFromCallBack,
    updateAnCallBackLoading,
    updateAnCallBackError,
    updateAnCallBack,
  } = useAppSelector((state: RootState) => state.callback);

  // ---------------- FULL ORIGINAL LOGIC PRESERVED ---------------- //
  const onClickAddToLead = useCallback(() => {
    const loanType = item?.loanType;
    const employmentStatus = item?.employmentStatus;

    const isBusinessLoan = loanType === "businessLoan";
    const isSelfEmployedHomeLoan =
      loanType === "homeLoan" && employmentStatus === "self-employed";
    const isSelfEmployedLAP =
      loanType === "lap" && employmentStatus === "self-employed";

    const useBusinessName =
      isBusinessLoan || isSelfEmployedHomeLoan || isSelfEmployedLAP;

    const baseFormData: any = {
      ...(useBusinessName
        ? { businessName: item?.businessName }
        : { contactPerson: item?.businessName }),

      primaryPhone: item?.phone,
      referenceNo: item?.callBackId,
    };

    const formData = !isBusinessLoan
      ? {
          ...baseFormData,
          loanType: item.loanType,
          employmentStatus: item.employmentStatus,
        }
      : baseFormData;

    if (isBusinessLoan) {
      dispatch(createLeadFromCallback(formData))
        .then((action) => {
          const id = action.payload.id;

          const callbackFormData = {
            businessName: item.businessName,
            referenceNo: id,
          };

          dispatch(PostUpdateCallBack({ id: item?.id, data: callbackFormData }))
            .then((action) => {
              const payload = action.payload;

              if (payload) {
                dispatch(addCallBackToArchive({ id: item?.id, status: 3 }))
                  .then(() => {
                    dispatch(
                      showSnackbar({ message: "Lead Status Changed Successfully" })
                    );
                    refetch?.();
                    navigation.navigate("EditLeads", {
                      loanType: "businessLoan",
                      leadId: id,
                    });
                  })
                  .catch((err: any) => {
                    dispatch(showSnackbar({ message: err, type: "failure" }));
                  });
              }
            })
            .catch((err: any) =>
              dispatch(showSnackbar({ message: err, type: "failure" }))
            );
        })
        .catch((err: any) =>
          dispatch(showSnackbar({ message: err, type: "failure" }))
        );
    } else {
      dispatch(createLoanLeadFromCallback(formData))
        .then((action) => {
          const id = action.payload.id;

          const callbackFormData = {
            businessName: item.businessName,
            referenceNo: id,
          };

          dispatch(PostUpdateCallBack({ id: item?.id, data: callbackFormData }))
            .then((action) => {
              const payload = action.payload;

              if (payload) {
                dispatch(addCallBackToArchive({ id: item?.id, status: 3 }))
                  .then(() => {
                    dispatch(
                      showSnackbar({ message: "Lead Status Changed Successfully" })
                    );
                    refetch?.();
                    navigation.navigate("EditLeads", {
                      loanType: item.loanType,
                      leadId: item?.id,
                    });
                  })
                  .catch((err: any) => {
                    dispatch(showSnackbar({ message: err, type: "failure" }));
                  });
              }
            })
            .catch((err: any) =>
              dispatch(showSnackbar({ message: err, type: "failure" }))
            );
        })
        .catch((err: any) =>
          dispatch(showSnackbar({ message: err, type: "failure" }))
        );
    }
  }, []);

  const onClickAddToArchive = useCallback(() => {
    dispatch(addCallBackToArchive({ id: item.id, status: 2 }))
      .then(() => {
        dispatch(
          showSnackbar({
            message: "Call Back Added to Archive Successfully...!",
            type: "success",
          })
        );
        dispatch(fetchCallbacks({}));
        refetch?.();
        setVisible(false);
      })
      .catch(console.log);
  }, []);

  const onClickDeleteCallBack = useCallback(() => {
    dispatch(deleteAnCallBack(item.callBackId))
      .then(() => {
        dispatch(
          showSnackbar({
            message: "Call Back Added to Archive Successfully...!",
            type: "success",
          })
        );
        dispatch(fetchCallbacks({}));
        refetch?.();
        setVisible(false);
      })
      .catch(console.log);
  }, []);

  const onClickEdit = useCallback(() => {
    setVisible(false);
    navigation.navigate("EditCallBack", {
      loanType: item?.loanType,
      callBackId: item?.id,
    });
  }, []);

  return (
    <View style={styles.card}>
      {/* ---------------- Header ---------------- */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.businessName}</Text>

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={onClickEdit}>
            <AntDesign name="edit" size={18} color="#333" />
          </TouchableOpacity>

          <Menu
            visible={visible}
            onDismiss={() => setVisible(false)}
            anchor={
              <IconButton
                icon="dots-vertical"
                size={20}
                onPress={() => setVisible(true)}
              />
            }
          >
            <Menu.Item onPress={onClickAddToLead} title="Send To Lead" />
            <Menu.Item onPress={onClickAddToArchive} title="Send To Archive" />
            <Menu.Item onPress={onClickDeleteCallBack} title="Delete" />
          </Menu>
        </View>
      </View>

      {/* ---------------- Body Info ---------------- */}
      <View style={styles.section}>
        <Row label="Loan Type" value={item.loanType} />
        <Row label="Created Date" value={item.date} />
        <Row label="Phone Number" value={item.phone} />
        <Row label="Remarks" value={item.remarks} multiline />
      </View>

      <View style={styles.sectionDivider} />

      {/* ---------------- Footer Info ---------------- */}
      <View style={styles.footerRow}>
        <UserInfo title="Created by" value={item.createdBy} />
        <UserInfo title="Updated by" value={item.lastUpdatedBy} />
      </View>
    </View>
  );
});

const Row = ({ label, value, multiline }: any) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text
      style={[
        styles.value,
        multiline && { maxWidth: 160, textAlign: "right" },
      ]}
    >
      {value}
    </Text>
  </View>
);

const UserInfo = ({ title, value }: any) => (
  <View style={styles.userRow}>
    <AntDesign name="user" size={18} color="#444" />
    <View>
      <Text style={styles.userLabel}>{title}</Text>
      <Text style={styles.userValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginVertical: 10,
    borderWidth: 1.2,
    borderColor: "#d4d4d4",
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 18, fontWeight: "700", color: "#222" },
  actionsRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  section: { marginTop: 10, gap: 6 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  label: { fontSize: 13, fontWeight: "600", color: "#555" },
  value: { fontSize: 13, fontWeight: "500", color: "#222" },
  sectionDivider: {
    height: 1,
    backgroundColor: "#e5e5e5",
    marginVertical: 10,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  userRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  userLabel: { fontSize: 11, color: "#666" },
  userValue: { fontSize: 13, fontWeight: "500", color: "#222" },
});

export default CallbackCard;
