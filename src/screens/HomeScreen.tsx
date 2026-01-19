import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { loanTypeJson } from "../constants/loanType";
import { fetchCallbacks as fetchCallbacksList } from "../features/callbacks/slice";
import {
  fetchCallbacks,
  fetchcreditLedsCount,
  fetchCredits,
  fetchDisbursals,
  fetchdisbursalsLeadsCount,
  fetchDisbursalsMetrics,
  fetchFiles,
  fetchfilesCountSourcedBy,
  fetchFilesInProgressMetrics,
  fetchfilesLeadsCount,
  fetchFilesMetrics,
  fetchFollowupMetrics,
  fetchleadCountSourcedBy,
  fetchLeadMetrics,
  fetchLeads,
  fetchLoanLeadsCount,
  fetchRejections,
  fetchRejectsCount,
  fetchSanctionMetrics,
  fetchSanctions,
  fetchsanctionsLeadsCount,
  fetchUsers,
  fetchUsersActive
} from "../features/dashboard/slice";
import { getFiles } from "../features/files/slice";
import { fetchLeads as fetchLeadsList, fetchLoanLeads } from "../features/leads/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import useDecodedUser from "../hooks/useDecodedUser";
import AuthenticatedLayout from "../layout/authLayout";
import { RootState } from "../store/store";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import IntegrationCard from "../ui/integrationCard";
import StatCard from "../ui/statCard";
import TaskCard from "../ui/taskCard";

function formatIndianShortNumberTS(value: number | string, decimals = 2): string {
  if (!value) return "0";
  const n = Number(value);
  if (isNaN(n)) return "0";
  const abs = Math.abs(n);

  if (abs >= 1e7) return (n / 1e7).toFixed(decimals) + " Cr";
  if (abs >= 1e5) return (n / 1e5).toFixed(decimals) + " L";
  if (abs >= 1e3) return (n / 1e3).toFixed(decimals) + " K";
  return n.toFixed(decimals);
}

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  if (hour < 20) return "Good Evening";
  return "Good Night";
};

const DashboardScreen = () => {
  const loanTypesList = loanTypeJson;
  const [selectedLoan, setSelectedLoan] = useState(loanTypesList[0]);
  const dispatch = useAppDispatch();
  const [selectedSourceBy, setSelectedSourceBy] = useState<any>({ id: "", name: "All" });
  const [from, setFrom] = useState(0);
  const [activeTaskTab, setActiveTaskTab] = useState<"Files" | "Leads" | "Callbacks">("Files");
  const navigation: any = useNavigation();

  const { user, loading } = useDecodedUser();

  const userRole = useMemo(() => {
    return user?.userType ? user?.userType?.toString() : "";
  }, [user, loading]);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchleadCountSourcedBy(user?.id));
      dispatch(fetchfilesCountSourcedBy(user?.id));
    }
  }, [user]);

  const {
    leads,
    files,
    credits,
    active,
    sanctions,
    disbursals,
    rejections,
    LoanLeadsCount,
    filesLeadsCount,
    creditLedsCount,
    sanctionsLeadsCount,
    disbursalsLeadsCount,
    RejectsCount,
    users,
    leadMetrics,
    followupMetrics,
    filesMetrics,
    filesInProgressMetrics,
    sanctionsMetrics,
    disbursalsMetrics,
    metricsLoading,
    metricsError,
    fipllistCount,
    fipList,
    leadsCountSourcedBy,
    filesCountSourcedBy,
  } = useAppSelector((state: RootState) => state.dashboard);

  const { leads: leadsList, leadsLoading } = useAppSelector((state: RootState) => state.leads);
  const { callbacks: callbacksList, callbackloading } = useAppSelector((state: RootState) => state.callback);
  const { filesData, filesDataLoading } = useAppSelector((state: RootState) => state.files);

  useEffect(() => {
    if (selectedLoan?.id === loanTypesList[0]?.id) {
      dispatch(fetchUsersActive());
      dispatch(fetchLeads({ "leadInternalStatus-eq": 1 }));
      dispatch(fetchCallbacks());
      dispatch(fetchCredits({ "leadInternalStatus-eq": 5 }));
      dispatch(
        fetchDisbursals({
          "approvedStatus-eq": "disbursed",
          "fipStatus-eq": "approved",
        })
      );
      dispatch(fetchFiles({ "leadInternalStatus-eq": 3 }));
      dispatch(fetchSanctions({ "fipStatus-eq": "approved" }));
      dispatch(fetchRejections());
      dispatch(fetchUsers());
    } else {
      dispatch(
        fetchLoanLeadsCount({
          "loanType-eq": selectedLoan?.name,
          "leadInternalStatus-eq": 1,
        })
      );
      dispatch(
        fetchfilesLeadsCount({
          "loanType-eq": selectedLoan?.name,
          "leadInternalStatus-eq": 3,
        })
      );
      dispatch(
        fetchcreditLedsCount({
          "loanType-eq": selectedLoan?.name,
          "leadInternalStatus-eq": 5,
        })
      );
      dispatch(
        fetchsanctionsLeadsCount({
          "loanType-eq": selectedLoan?.name,
          "fipStatus-eq": "approved",
        })
      );
      dispatch(
        fetchdisbursalsLeadsCount({
          "loanType-eq": selectedLoan?.name,
          "approvedStatus-eq": "disbursed",
          "fipStatus-eq": "approved",
        })
      );
      dispatch(
        fetchRejectsCount({
          "loanType-eq": selectedLoan?.name,
        })
      );
    }
  }, [selectedLoan]);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    let dataleaedm: any = {
      "leadInternalStatus-eq": 1,
    };

    if (selectedSourceBy?.id !== "") {
      dataleaedm["sourcedBy-eq"] = selectedSourceBy?.id;
    }

    dispatch(fetchLeadMetrics(dataleaedm));

    let fi: any = {};

    if (selectedSourceBy?.id !== "") {
      fi["sourcedBy-eq"] = selectedSourceBy?.id;
    }

    dispatch(fetchFilesMetrics(fi));

    let saction: any = {};

    if (selectedSourceBy?.id !== "") {
      saction["sourcedBy-eq"] = selectedSourceBy?.id;
    }

    dispatch(fetchSanctionMetrics(saction));

    let inproge: any = {};

    if (inproge) {
      inproge["sourcedBy-eq"] = selectedSourceBy?.id;
      inproge["leadInternalStatus-eq"] = 16;
    }

    dispatch(fetchFilesInProgressMetrics(inproge));

    let folow: any = {};

    if (selectedSourceBy?.id !== "") {
      folow["sourcedBy-eq"] = selectedSourceBy?.id;
    }

    dispatch(fetchFollowupMetrics(folow));

    let dis: any = {};

    if (selectedSourceBy?.id !== "") {
      dis["sourcedBy-eq"] = selectedSourceBy?.id;
    }

    dispatch(fetchDisbursalsMetrics(dis));
  }, [selectedLoan, selectedSourceBy]);

  // Fetch tasks data
  useEffect(() => {
    const isBusiness = selectedLoan?.id === loanTypesList[0]?.id;
    const filters: any = { from: 0, count: 10 };

    if (activeTaskTab === "Files") {
      filters["leadInternalStatus-eq"] = 3;
      if (!isBusiness && selectedLoan?.name) {
        filters["loanType-eq"] = selectedLoan.name;
        dispatch(fetchLoanLeads(filters));
      } else {
        dispatch(getFiles(filters));
      }
    } else if (activeTaskTab === "Leads") {
      filters["leadInternalStatus-eq"] = 1;
      if (!isBusiness && selectedLoan?.name) {
        filters["loanType-eq"] = selectedLoan.name;
        dispatch(fetchLoanLeads(filters));
      } else {
        dispatch(fetchLeadsList(filters));
      }
    } else if (activeTaskTab === "Callbacks") {
      dispatch(fetchCallbacksList(filters));
    }
  }, [activeTaskTab, selectedLoan]);

  const isBusiness = selectedLoan?.id === loanTypesList[0]?.id;

  // Get task data based on active tab
  const taskData = useMemo(() => {
    if (activeTaskTab === "Files") {
      // Files data can be an array or have leadDetails property
      const data = filesData?.leadDetails || filesData;
      return Array.isArray(data) ? data : [];
    } else if (activeTaskTab === "Leads") {
      // Leads data is an array
      return Array.isArray(leadsList) ? leadsList : [];
    } else {
      // Callbacks data is an array
      return Array.isArray(callbacksList) ? callbacksList : [];
    }
  }, [activeTaskTab, filesData, leadsList, callbacksList]);

  const taskLoading = activeTaskTab === "Files" ? filesDataLoading : activeTaskTab === "Leads" ? leadsLoading : callbackloading;

  // Calculate stats
  const totalLeads = useMemo(() => {
    if (["1", "5", "4", "2"].includes(userRole?.toString())) {
      return isBusiness ? leads : LoanLeadsCount;
    }
    return leadsCountSourcedBy;
  }, [userRole, isBusiness, leads, LoanLeadsCount, leadsCountSourcedBy]);

  const totalFiles = useMemo(() => {
    if (["1", "5", "4", "2"].includes(userRole?.toString())) {
      return isBusiness ? files : filesLeadsCount;
    }
    return filesCountSourcedBy;
  }, [userRole, isBusiness, files, filesLeadsCount, filesCountSourcedBy]);

  const sanctionAmount = useMemo(() => {
    if (!["1", "5", "4", "2"].includes(userRole?.toString())) return "0";
    return isBusiness
      ? formatIndianShortNumberTS(sanctions?.totalSanctionedAmount || 0)
      : formatIndianShortNumberTS(sanctionsLeadsCount?.totalSanctionedAmount || 0);
  }, [userRole, isBusiness, sanctions, sanctionsLeadsCount]);

  const disbursedAmount = useMemo(() => {
    if (!["1", "5", "4", "2"].includes(userRole?.toString())) return "0";
    return isBusiness
      ? formatIndianShortNumberTS(disbursals?.totalDisbursedAmount || 0)
      : formatIndianShortNumberTS(disbursalsLeadsCount?.totalDisbursedAmount || 0);
  }, [userRole, isBusiness, disbursals, disbursalsLeadsCount]);

  const renderTaskItem = ({ item }: any) => {
    const businessName = item?.businessName || item?.contactPerson || "Business Name";
    const leadId = item?.id ? `BL-${item.id}` : "--";
    const agent = item?.sourcedByUser?.name || item?.sourcedBy?.name || "--";
    const remarks = item?.remarks || item?.fileRemarks || item?.callbackRemarks || "";

    return (
      <TaskCard
        businessName={businessName}
        leadId={leadId}
        agent={agent}
        remarks={remarks}
        onPress={() => {
          if (activeTaskTab === "Files") {
            navigation.navigate("Files");
          } else if (activeTaskTab === "Leads") {
            navigation.navigate("Leads");
          } else {
            navigation.navigate("Callbacks");
          }
        }}
      />
    );
  };

  return (
    <AuthenticatedLayout title="Home">
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* HEADER GREETING */}
        <View style={styles.headerSection}>
          <Text style={styles.greeting}>
            Hello {user?.name || "User"}, {getGreeting()}
          </Text>
        </View>

        {/* OVERVIEW SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Overview</Text>
            {["1", "5", "4", "2"].includes(userRole) && (
              <View style={styles.dropdownContainer}>
                <CustomInlineDropdown
                  selectKey={"id"}
                  options={loanTypesList}
                  value={selectedLoan?.id}
                  onSelect={(value: any) => {
                    const find: any = loanTypesList.find((x) => x.id == value);
                    setSelectedLoan(find);
                  }}
                  placeholder="Select Business"
                  style={styles.dropdown}
                />
                <MaterialCommunityIcons name="calendar-month" size={20} color="#666" style={styles.calendarIcon} />
              </View>
            )}
          </View>

          {/* STAT CARDS */}
          <View style={styles.cardContainer}>
            <StatCard
              label="TOTAL LEADS"
              value={totalLeads || "0"}
              color="green"
              icon="account-group"
              percentage="14%"
              onClick={() => navigation.navigate("Leads")}
            />
            <StatCard
              label="FILES LOADED"
              value={totalFiles || "0"}
              color="blue"
              icon="folder"
              percentage="14%"
              onClick={() => navigation.navigate("Files")}
            />
            {["1", "5", "4", "2"].includes(userRole) && (
              <>
                <StatCard
                  label="SANCTION AMOUNT"
                  value={sanctionAmount}
                  color="purple"
                  icon="check-circle"
                  percentage="14%"
                  onClick={() => navigation.navigate("Sanctions")}
                />
                <StatCard
                  label="DISBURSED AMOUNT"
                  value={disbursedAmount}
                  color="yellow"
                  icon="currency-inr"
                  percentage="14%"
                  onClick={() => navigation.navigate("Disbursals")}
                />
              </>
            )}
          </View>
        </View>

        {/* INTEGRATIONS SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Integrations</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.integrationsContainer}>
            <IntegrationCard
              title="CIBIL SCORE"
              description="Track Credit Health Instantly"
              icon="shield-check"
              colors={{ 
                bg: "#E8F4FD", 
                border: "#90CAF9",
                icon: "#2196F3",
                iconBg: "#BBDEFB"
              }}
              graphicType="cibil"
            />
            <IntegrationCard
              title="BSA"
              description="Bank Statement Analyzer"
              icon="file-document-outline"
              colors={{ 
                bg: "#F3E5F5", 
                border: "#CE93D8",
                icon: "#9C27B0",
                iconBg: "#E1BEE7"
              }}
              graphicType="bsa"
            />
          </View>
        </View>

        {/* MY TASKS SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Tasks</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {/* TABS */}
          <View style={styles.tabsContainer}>
            {(["Files", "Leads", "Callbacks"] as const).map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTaskTab === tab && styles.activeTab]}
                onPress={() => setActiveTaskTab(tab)}
              >
                <Text style={[styles.tabText, activeTaskTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* TASK LIST */}
          {taskLoading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading tasks...</Text>
            </View>
          ) : taskData?.length > 0 ? (
            <FlatList
              data={taskData}
              renderItem={renderTaskItem}
              keyExtractor={(item, index) => `${activeTaskTab}-${item?.id || index}`}
              scrollEnabled={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No {activeTaskTab} found</Text>
                </View>
              }
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No {activeTaskTab} found</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </AuthenticatedLayout>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerSection: {
    padding: 16,
    paddingTop: 8,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "600",
    color: "#141414",
  },
  section: {
    padding: 16,
    paddingTop: 0,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#141414",
  },
  viewAll: {
    fontSize: 14,
    color: "#7A68FF",
    fontWeight: "600",
  },
  dropdownContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dropdown: {
    width: 140,
  },
  calendarIcon: {
    marginLeft: 8,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  integrationsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#7A68FF",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  loadingContainer: {
    padding: 20,
    alignItems: "center",
  },
  loadingText: {
    fontSize: 14,
    color: "#666",
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#999",
  },
});
