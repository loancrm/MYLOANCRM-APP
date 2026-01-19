import React, { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { loanTypeJson } from "../constants/loanType";
import { fetchCallbacks, fetchcreditLedsCount, fetchCredits, fetchDisbursals, fetchdisbursalsLeadsCount, fetchFiles, fetchfilesLeadsCount, fetchLeads, fetchLoanLeadsCount, fetchRejections, fetchRejectsCount, fetchSanctions, fetchsanctionsLeadsCount, fetchUsers, fetchUsersActive } from "../features/dashboard/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import AuthenticatedLayout from "../layout/authLayout";
import { RootState } from "../store/store";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import Monthlysanctions from "./monthlysanctions";
function formatIndianShortNumberTS(value: number | string, decimals = 2): string {
  if (value === null || value === undefined) return '';
  const n = Number(value);
  if (Number.isNaN(n)) return '';

  const abs = Math.abs(n);
  const round = (x: number, d: number) => {
    const p = Math.pow(10, d);
    return Math.round(x * p) / p;
  };

  if (abs >= 1e7) return `${round(n / 1e7, decimals).toFixed(decimals)} cr`;
  if (abs >= 1e5) return `${round(n / 1e5, decimals).toFixed(decimals)} L`;
  if (abs >= 1e3) return `${round(n / 1e3, decimals).toFixed(decimals)} K`;
  return `${round(n, decimals).toFixed(decimals)}`;
}



const DashboardScreen = () => {

  const loanTypesList = loanTypeJson
  const [selectedLoan, setSelectedLoan] = useState(loanTypesList[0]);
    const dispatch = useAppDispatch()
       
    const {
      loading,
      active, 
          leads,
      callbacks,
      disbursals,
      files,
      sanctions,
      rejections,
      users,
      credits,

        LoanLeadsCount,
    filesLeadsCount,
    creditLedsCount,
    sanctionsLeadsCount,
    disbursalsLeadsCount,
    RejectsCount
    } = useAppSelector((state:RootState) => state.dashboard)


useEffect(() => {

  if (selectedLoan?.id == loanTypesList[0]?.id) {
dispatch(fetchUsersActive())
    dispatch(fetchLeads({'leadInternalStatus-eq':1}))
    dispatch(fetchCallbacks())
    dispatch(fetchCredits({'leadInternalStatus-eq':5}))
    dispatch(fetchDisbursals({
      'approvedStatus-eq':'disbursed',
      'fipStatus-eq':'approved'
    }))
    dispatch(fetchFiles({'leadInternalStatus-eq':3}))
    dispatch(fetchSanctions({
      'fipStatus-eq':'approved'
    }))
    dispatch(fetchRejections())
    dispatch(fetchUsers())
  }
else {
  dispatch(fetchLoanLeadsCount({
    "loanType-eq":selectedLoan?.name,
    "leadInternalStatus-eq":1
  }))
  dispatch(fetchfilesLeadsCount({
    "loanType-eq":selectedLoan?.name,
    "leadInternalStatus-eq":3
  }))
  dispatch(fetchcreditLedsCount({
    "loanType-eq":selectedLoan?.name,
    "leadInternalStatus-eq":5
  }))
  dispatch(fetchsanctionsLeadsCount({
    "fipStatus-eq":"approved",
    "loanType-eq":selectedLoan?.name
  }))
  dispatch(fetchdisbursalsLeadsCount({
    "approvedStatus-eq":"disbursed",
     "fipStatus-eq":"approved",
    "loanType-eq":selectedLoan?.name
  }))
  dispatch(fetchRejectsCount({
    'loanType-eq':selectedLoan?.name
  }))

}
    
  },[dispatch,selectedLoan])


  console.log('myleadsCount',LoanLeadsCount);
  

  const cards = [
    { label: "Leads", value: "2675" },
    { label: "Files", value: "172" },
    { label: "Credit", value: "16" },
    { label: "Sanctions", value: "93.10 Cr" },
    { label: "Disbursals", value: "81.14 Cr" },
    { label: "Rejects", value: "1045" },
  ];

  const agentMetrics = [
    { label: "Leads", value: 2675 },
    { label: "Follow Ups", value: 112 },
    { label: "Files", value: 172 },
    { label: "Files In Process", value: 125 },
    { label: "Sanctions", value: 252 },
    { label: "Disbursals", value: 203 },
  ];

  const monthlyBars = [
    { label: "Jun", sanction: 6.01, disburse: 6.11 },
    { label: "Jul", sanction: 1.81, disburse: 1.45 },
    { label: "Aug", sanction: 3.75, disburse: 3.86 },
    { label: "Sep", sanction: 2.92, disburse: 2.67 },
    { label: "Oct", sanction: 4.30, disburse: 3.89 },
    { label: "Nov", sanction: 2.48, disburse: 2.01 },
  ];

  const followUps: any[] = [];

  let isBusiness =  selectedLoan?.id == loanTypesList[0]?.id 

  return (
    <AuthenticatedLayout title="Home">
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <Text style={styles.header}>Good Afternoon, <Text style={styles.admin}>Admin</Text></Text>

  

         <CustomInlineDropdown
          selectKey={'id'}

          options={loanTypeJson || []}
          value={selectedLoan?.id}
          onSelect={(value:any) => {
            
            const find:any = loanTypesList?.find((x:any) => x?.id == value)

            setSelectedLoan(find)} }
          placeholder="Select Business"
          style={styles.dropdown }
        
        />


      {/* Top Cards */}
      <View style={styles.cardContainer}>

            <View  style={styles.statCard}>
            <Text style={styles.statLabel}>Leads</Text>
            <Text style={styles.statValue}>{isBusiness ? leads : LoanLeadsCount}</Text>
          </View>

           <View  style={styles.statCard}>
            <Text style={styles.statLabel}>Files</Text>
            <Text style={styles.statValue}>{isBusiness ? files : filesLeadsCount}</Text>
          </View>

          <View  style={styles.statCard}>
            <Text style={styles.statLabel}>Credit</Text>
            <Text style={styles.statValue}>{isBusiness ? credits : creditLedsCount}</Text>
          </View>

<View  style={styles.statCard}>
            <Text style={styles.statLabel}>Sanctions</Text>
            <Text style={styles.statValue}>{isBusiness ? formatIndianShortNumberTS(sanctions?.totalSanctionedAmount) : formatIndianShortNumberTS(sanctionsLeadsCount?.totalSanctionedAmount)}</Text>
          </View>

          <View  style={styles.statCard}>
            <Text style={styles.statLabel}>Disbursals</Text>
            <Text style={styles.statValue}>{isBusiness ?formatIndianShortNumberTS( disbursals?.totalDisbursedAmount) : formatIndianShortNumberTS(disbursalsLeadsCount?.totalDisbursedAmount)}</Text>
          </View>

          <View  style={styles.statCard}>
            <Text style={styles.statLabel}>Rejects</Text>
            <Text style={styles.statValue}>{isBusiness ? rejections : RejectsCount}</Text>
          </View>
        {cards.map((c, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statLabel}>{c.label}</Text>
            <Text style={styles.statValue}>{c.value}</Text>
          </View>
        ))}
      </View>

      {/* Agent-Based Metrics */}
      <Text style={styles.sectionTitle}>Agent-Based Metrics</Text>
      {/* <BarChart
        data={agentMetrics.map(m => ({ value: m.value, label: m.label }))}
        barWidth={28}
        frontColor="#9B8CF4"
        hideRules
        xAxisLabelTextStyle={{ fontSize: 9 }}
      /> */}

       <BarChart
                barWidth={22}
                noOfSections={3}
                barBorderRadius={4}
                frontColor="#9B8CF4"
               data={agentMetrics.map(m => ({ value: m.value, label: m.label }))}
                yAxisThickness={0}
                xAxisThickness={0}
            />

      {/* Leads Table */}
      <Text style={styles.sectionTitle}>Latest Leads</Text>

      <FlatList
        data={[
          { id: "BL-490561", name: "Omkari's Daily Fresh", sourcedBy: "B.Srikanth" },
          { id: "BL-273196", name: "Sri Sri Enterprises Pvt Ltd", sourcedBy: "P. Bavya" },
          { id: "BL-651238", name: "Sri Venkateshwara Kirana Stores", sourcedBy: "S.Kanupathra" },
        ]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.tableRow}>
            <Text style={styles.cell}>{item.id}</Text>
            <Text style={styles.cell}>{item.name}</Text>
            <Text style={styles.cell}>{item.sourcedBy}</Text>
          </View>
        )}
      />

      {/* Monthly Sanctions & Disbursals */}
   <Monthlysanctions />


      {/* File Followups */}
      <Text style={styles.sectionTitle}>File Followups</Text>

      {followUps.length === 0 ? (
        <Text style={styles.noData}>No Leads Found</Text>
      ) : (
        <FlatList data={followUps} renderItem={() => null} />
      )}

      <View style={{ height: 30 }} />
    </ScrollView>
    </AuthenticatedLayout>
  );
};

export default DashboardScreen;

// --------------------------------------------------------
//                      STYLES
// --------------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 22,
    fontWeight: "600",
  },
  admin: {
    color: "#7A68FF",
    fontWeight: "700",
  },
  dropdown: {
    marginTop: 10,
    width: 160,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    backgroundColor: "#F8F6FF",
    padding: 14,
    borderRadius: 12,
    marginTop: 15,
  },
  statLabel: {
    fontSize: 15,
    color: "#777",
  },
  statValue: {
    marginTop: 5,
    fontSize: 22,
    fontWeight: "700",
    color: "#4B3ED3",
  },
  sectionTitle: {
    marginTop: 25,
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  cell: {
    width: "33%",
    fontSize: 14,
  },
  noData: {
    textAlign: "center",
    color: "#999",
    marginTop: 10,
  },
});
