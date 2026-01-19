import { Colors } from "@/src/thems/color";
import React, { useCallback, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconButton, Menu } from "react-native-paper";
import AntDesign from "react-native-vector-icons/AntDesign";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import {
  changeLeadStatusSlice,
  changeLoanLeadStatusSlice,
  fetchLeads,
  fetchLeadsCount,
  fetchLoanLeads,
  fetchLoanLeadsCount,
  PostaddLeadToFiles,
} from "../../features/leads/slice";
import { showSnackbar } from "../../features/snackBar/slice";
import { useAppDispatch } from "../../hooks/hook";

const LeadsCard = React.memo(
  ({ item, navigation, loanType, refetch, setLoading, from, count, selectedValue }: any) => {
    const dispatch = useAppDispatch();
    const [visible, setVisible] = useState(false);

    const refreshData = useCallback(
      (type: any) => {
        const fil1 = {
          from,
          count,
          "leadInternalStatus-eq": 1,
        };

        const fil2 = {
          from,
          count,
          "leadInternalStatus-eq": 1,
          "loanType-eq": type,
        };

        if (type) {
          dispatch(fetchLoanLeads(fil2));
          dispatch(fetchLoanLeadsCount(fil2));
        } else {
          dispatch(fetchLeads(fil1));
          dispatch(fetchLeadsCount(fil1));
        }
      },
      [from, count, dispatch]
    );

    const onClickAddToArchive = useCallback(
      async (id: any, status: number, type: any) => {
        try {
          if (!item?.loanType) {
            await dispatch(changeLeadStatusSlice({ id, status }));
            dispatch(
              showSnackbar({
                message: "Lead Added to Archive Successfully...!",
                type: "success",
              })
            );
          } else {
            await dispatch(changeLoanLeadStatusSlice({ id, status }));
            dispatch(
              showSnackbar({
                message: "Lead Added to Archive Successfully...!",
                type: "success",
              })
            );
          }

          refreshData(type);
          setVisible(false);
        } catch (err) {
          console.log(err);
        }
      },
      [dispatch, item?.loanType, refreshData]
    );

    const onClickAddToFollowup = useCallback(
      async (id: any, status: number, type: any) => {
        try {
          await dispatch(
            item?.loanType
              ? changeLoanLeadStatusSlice({ id, status })
              : changeLeadStatusSlice({ id, status })
          );

          dispatch(
            showSnackbar({
              message: "Lead Added to Follow-up Successfully...!",
              type: "success",
            })
          );

          refreshData(type);
          setVisible(false);
        } catch (err) {
          console.log(err);
        }
      },
      [dispatch, item?.loanType, refreshData]
    );

    const onClickAddLeadToFiles = useCallback(
      async (id: any, status: number, type: any) => {
        try {
          const reqData = { id, status };

          if (!item?.loanType) {
            await dispatch(changeLeadStatusSlice(reqData));
            await dispatch(PostaddLeadToFiles(reqData));

            dispatch(
              showSnackbar({
                message: "Lead Added to files Successfully...!",
                type: "success",
              })
            );

            refreshData(type);
            setVisible(false);
            // navigation.navigate("LeadFileForm", { leadId: id });
          } else {
            await dispatch(changeLoanLeadStatusSlice(reqData));

            dispatch(
              showSnackbar({
                message: "Lead Added to files Successfully...!",
                type: "success",
              })
            );

            refreshData(type);
            setVisible(false);
            // navigation.navigate("LoanLeadFileForm", { leadId: id, loanType: item?.loanType });
          }
        } catch (err) {
          console.log(err);
        }
      },
      [dispatch, navigation, refreshData, item?.loanType]
    );

    const onClickEdit = useCallback(() => {
      setVisible(false);

      navigation.navigate("EditLeads", {
        loanType: loanType,
        leadId: item?.loanType ? item?.leadId : item?.id,
        from:'LeadsList'
      });
    }, [navigation, loanType, item]);

    const view = (id: any, loanType: any) => {
      setVisible(false);
      navigation.navigate("LeadDetails", { leadId: id, loanType });
    };

    return (
      <View style={styles.itemContainer}>
        <View style={styles.headers}>
          <Text style={styles.title}>
            {!item?.loanType ? item.businessName : item?.contactPerson}
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <TouchableOpacity onPress={onClickEdit}>
              <AntDesign name="edit" size={20} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                view(!item?.loanType ? item?.id : item?.leadId, item?.loanType)
              }
            >
              <Icon name="file-eye-outline" size={20} color="white" />
            </TouchableOpacity>

            {/* ⭐ STABLE ANCHOR FIX */}
            <Menu
              visible={visible}
              onDismiss={() => setVisible(false)}
              anchor={
                <View collapsable={false}>
                  <IconButton
                    icon="dots-vertical"
                    size={24}
                    onPress={() => setVisible(true)}
                  />
                </View>
              }
            >
              <Menu.Item
                onPress={() =>
                  onClickAddToArchive(
                    item?.loanType ? item?.leadId : item?.id,
                    2,
                    item?.loanType
                  )
                }
                title="Send to archive"
              />

              <Menu.Item
                onPress={() =>
                  onClickAddToFollowup(
                    item?.loanType ? item?.leadId : item?.id,
                    16,
                    item?.loanType
                  )
                }
                title="Send to follow up"
              />

              <Menu.Item
                onPress={() =>
                  onClickAddLeadToFiles(
                    item?.loanType ? item?.leadId : item?.id,
                    3,
                    item?.loanType
                  )
                }
                title="Send to files"
              />
            </Menu>
          </View>
        </View>

        <View style={styles.detailsSec}>
          <Text>Contact Person: {item.contactPerson}</Text>

          <View style={styles.phoneContainer}>
            <Image
              source={require("../../../assets/phone.png")}
              style={styles.phoneIcon}
            />
            <Text style={styles.phoneText}>{item.primaryPhone}</Text>
          </View>

          <View style={styles.placeDetails}>
            <Text>City: {item.city}</Text>
            <Text>State: {item.state}</Text>
          </View>
        </View>
      </View>
    );
  }
);

export default LeadsCard;

const styles = StyleSheet.create({
  itemContainer: {
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: Colors.p2,
    elevation: 3,
    overflow: "hidden",
  },
  headers: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.p2,
    paddingHorizontal: 16,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#fff",
    textTransform: "capitalize",
  },
  phoneContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  phoneIcon: {
    height: 16,
    width: 16,
  },
  phoneText: {
    fontWeight: "300",
    color: "#141414ff",
    paddingLeft: 8,
  },
  placeDetails: {
    paddingTop: 3,
    paddingBottom: 3,
  },
  detailsSec: {
    backgroundColor: "#f4f6f6",
    padding: 16,
    borderRadius: 10,
  },
});
