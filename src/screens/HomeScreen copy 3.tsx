import React, { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { loanTypeJson } from "../constants/loanType";
import {
  fetchCallbacks,
  fetchcreditLedsCount,
  fetchCredits,
  fetchDisbursals,
  fetchdisbursalsLeadsCount,
  fetchDisbursalsMetrics,
  fetchFiles,
  fetchFilesInProgressMetrics,
  fetchfilesLeadsCount,
  fetchFilesMetrics,
  fetchFollowupMetrics,
  fetchLeadMetrics,
  fetchLeads,
  fetchLoanLeadsCount,
  fetchRejections,
  fetchRejectsCount,
  fetchSanctionMetrics,
  fetchSanctions,
  fetchsanctionsLeadsCount,
  fetchUsers,
  fetchUsersActive,
  fipleadsCount,
  fipleadslist,
} from "../features/dashboard/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import AuthenticatedLayout from "../layout/authLayout";
import { RootState } from "../store/store";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import StatCard from "../ui/statCard";
import LeadsTable from "./authenticated/fiptable";
import Monthlysanctions from "./monthlysanctions";

function formatIndianShortNumberTS(value: number | string, decimals = 2): string {
  if (!value) return "";
  const n = Number(value);
  if (isNaN(n)) return "";
  const abs = Math.abs(n);

  if (abs >= 1e7) return (n / 1e7).toFixed(decimals) + " cr";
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
  const [selectedSourceBy,setSelectedSourceBy] = useState<any>({id:'',name:'All'})
  const [from,setFrom] = useState(0)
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
    fipList


  } = useAppSelector((state: RootState) => state.dashboard);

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
// metrics
useEffect(() => {
  dispatch(fetchUsers())
},[dispatch])

  useEffect(() => {
  
 let dataleaedm:any = {
'leadInternalStatus-eq':1
    }

    if (selectedSourceBy?.id !== '') {
      dataleaedm['sourcedBy-eq'] = selectedSourceBy?.id
    }

    dispatch(fetchLeadMetrics(dataleaedm))

    let fi:any = {}

    if (selectedSourceBy?.id !== '') {
      fi['sourcedBy-eq'] = selectedSourceBy?.id
    }

    dispatch(fetchFilesMetrics(fi))

    let saction:any = {}

    if (selectedSourceBy?.id !== '') {
      saction['sourcedBy-eq'] = selectedSourceBy?.id
    }

    dispatch(fetchSanctionMetrics(saction))

    let inproge:any = {}

    if (inproge) {
      inproge['sourcedBy-eq'] = selectedSourceBy?.id
      inproge['leadInternalStatus-eq'] = 16
    }


    dispatch(fetchFilesInProgressMetrics(inproge))
   
    let folow:any = {}

    if (selectedSourceBy?.id !== '' ) {
      folow['sourcedBy-eq'] = selectedSourceBy?.id
    }

    dispatch(fetchFollowupMetrics(folow))

    let dis:any = {}

    if (selectedSourceBy?.id !== '') {
      dis['sourcedBy-eq'] = selectedSourceBy?.id
    }

    dispatch(fetchDisbursalsMetrics(dis))
  },[selectedLoan,selectedSourceBy])

useEffect(() => {
  const filter = {
      from:from,
      count:10
  }
  dispatch(fipleadslist(filter))
  dispatch(fipleadsCount(filter))

},[dispatch,from])


  const staticLeads = [
    { id: "BL-490561", name: "Omkari's Daily Fresh", sourcedBy: "B.Srikanth" },
    { id: "BL-273196", name: "Sri Sri Enterprises Pvt Ltd", sourcedBy: "P. Bavya" },
    { id: "BL-651238", name: "Sri Venkateshwara Kirana Stores", sourcedBy: "S.Kanupathra" },
  ];

  const isBusiness = selectedLoan?.id === loanTypesList[0]?.id;

  console.log('allmetrics', leadMetrics,
    followupMetrics,
    filesMetrics,
    filesInProgressMetrics,
    sanctionsMetrics,
    disbursalsMetrics,
    metricsLoading,
    metricsError);
  


    const agentMetrics = useMemo(() => {

      return [
  { value: leadMetrics || 0, label: "Leads", frontColor: "#9B8CF4" },
  { value: followupMetrics || 0, label: "Follow Ups", frontColor: "#FF8A65" },
  { value: filesMetrics || 0, label: "Files", frontColor: "#4DB6AC" },
  { value: filesInProgressMetrics || 0, label: "Files In Process", frontColor: "#9575CD" },
  { value: sanctionsMetrics || 0, label: "Sanctions", frontColor: "#FBC02D" },
  { value: disbursalsMetrics || 0, label: "Disbursals", frontColor: "#64B5F6" },
];

    },[ leadMetrics,
    followupMetrics,
    filesMetrics,
    filesInProgressMetrics,
    sanctionsMetrics,
    disbursalsMetrics,])


    //agent test data
    //  [
    //             { value: 2675, label: "Leads" },
    //             { value: 112, label: "Follow Ups" },
    //             { value: 172, label: "Files" },
    //             { value: 125, label: "Files In Process" },
    //             { value: 252, label: "Sanctions" },
    //             { value: 203, label: "Disbursals" },
    //           ]

  // -------------------------------
  //  MAIN FLATLIST (NO ScrollView)
  // -------------------------------
let activeUser = useMemo(() => {
    return active?.length > 0 ? active[0] : {name:''}
  },[active])
return (
  <AuthenticatedLayout title="Home">
    
    <FlatList
      data={[]}  // EMPTY (we only use header + footer)
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={
        <>
          <View style={{ padding: 16 }}>

            {/* HEADER */}
            <Text style={styles.header}>
             {getGreeting()},
              
            </Text>
            <Text style={{...styles.header,...styles.admin}}>{activeUser?.name}</Text>

            {/* LOAN TYPE DROPDOWN */}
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

            {/* STAT CARDS */}
            <View style={styles.cardContainer}>
              
              <StatCard 
              label='Leads'
              value={isBusiness ? leads : LoanLeadsCount}
              />

               <StatCard 
              label='Files'
              value={isBusiness ? files : filesLeadsCount}
              />

              <StatCard 
              label='Credit'
              value={isBusiness ? credits : creditLedsCount}
              />

              <StatCard 
              label='Sanctions'
              value={isBusiness
                    ? formatIndianShortNumberTS(sanctions?.totalSanctionedAmount || 0)
                    : formatIndianShortNumberTS(sanctionsLeadsCount?.totalSanctionedAmount || 0)}
               
              />

              <StatCard 
              label='Disbursals'
              value= {isBusiness
                    ? formatIndianShortNumberTS(disbursals?.totalDisbursedAmount || 0)
                    : formatIndianShortNumberTS(disbursalsLeadsCount?.totalDisbursedAmount || 0)}
              
              />

             <StatCard 
              label='Rejects'
              value= {isBusiness ? rejections : RejectsCount}
              />

             
            </View>

            {/* AGENT METRICS */}
            <View style={{ marginTop: 25, marginBottom: 10 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                <Text style={styles.sectionTitle}>Agent-Based Metrics</Text>

                <CustomInlineDropdown
                  selectKey={"id"}
                  size={'small'}
                  options={[{ id: "", name: "All" }, ...(users || [])]}
                  value={selectedSourceBy?.id}
                  onSelect={(value: any) => {
                    const find: any = users.find((x: any) => x.id == value);
                    setSelectedSourceBy(find);
                  }}
                  placeholder="All"
                  style={{ width: 140 }}
                />
              </View>
            </View>

           <BarChart
  data={agentMetrics}
  barWidth={26}
  spacing={30}
  noOfSections={4}
  barBorderRadius={6}
  yAxisThickness={0}
  xAxisThickness={0}
  xAxisLabelTextStyle={{ color: "transparent" }}


/>

<View
  style={{
    marginTop: 22,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  }}
>
  {agentMetrics.map((item) => (
    <View
      key={item.label}
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginRight: 18,
        marginBottom: 10,
      }}
    >
      <View
        style={{
          width: 12,
          height: 12,
          backgroundColor: item.frontColor,
          borderRadius: 3,
          marginRight: 6,
        }}
      />
      <Text style={{ fontSize: 13, color: "#333", fontWeight: "500" }}>
        {item.label}
      </Text>
    </View>
  ))}
</View>





            {/* LEADS TABLE */}
            <View style={{ marginTop: 25 }}>
              <LeadsTable
                data={fipList || []}
                count={fipllistCount}
                from={from}
                limit={10}
                loading={metricsLoading}
                onChange={(newFrom) => setFrom(newFrom)}
              />
            </View>

            {/* MONTHLY SANCTIONS */}
            <View style={{ marginTop: 25 }}>
              <Monthlysanctions />
            </View>

          </View>
        </>
      }
      renderItem={() => null}

    />

  </AuthenticatedLayout>
);


};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "600",flexDirection:'column' },
  admin: { color: "#7A68FF", fontWeight: "700" },
  dropdown: { marginTop: 10, width: 160 },
  cardContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  statCard: {
    width: "48%",
    backgroundColor: "#F8F6FF",
    padding: 14,
    borderRadius: 12, 
    marginTop: 15,
  },
  statLabel: { fontSize: 15, color: "#777" },
  statValue: { marginTop: 5, fontSize: 22, fontWeight: "700", color: "#4B3ED3" },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#333" },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingHorizontal: 10,
  },
  cell: { width: "33%", fontSize: 14 },
  noData: { textAlign: "center", color: "#999", marginTop: 10 },
});
