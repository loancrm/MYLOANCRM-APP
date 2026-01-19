import React, { useEffect, useMemo } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
// import { BarChart } from "react-native-chart-kit";
import { fetchUsers } from "../features/dashboard/slice";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import AuthenticatedLayout from "../layout/authLayout";
import { RootState } from "../store/store";

const screenWidth = Dimensions.get("window").width;

export default function HomeScreen({ navigation }: any) {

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
  } = useAppSelector((state:RootState) => state.dashboard)

  useEffect(() => {
    // dispatch(fetchUsersActive())
    // dispatch(fetchLeads())
    // dispatch(fetchCallbacks())
    // dispatch(fetchDisbursals())
    // dispatch(fetchFiles())
    // dispatch(fetchSanctions())
    // dispatch(fetchRejections())
    dispatch(fetchUsers())
  },[dispatch])

  const stats = useMemo(() => {

    return [
    { label: "TOTAL LEADS", value: leads || 0 },
    { label: "FILES", value: files || 0 },
    { label: "SANCTIONS", value: sanctions || 0 },
    { label: "DISBURSALS", value: disbursals || 0 },
    { label: "REJECTS", value: rejections || 0 },
    { label: "USERS", value: users?.length || 0 },
  ]

  },[leads,files,sanctions,disbursals,rejections,users]) 

  const data = {
    labels: ["Leads", "F/U", "Files", "InProc", "Sanc", "Disb"],
    datasets: [
      {
        data: [2495, 3000, 173, 2500, 87, 78],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(76, 83, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(85, 85, 85, ${opacity})`,
    barPercentage: 0.5,
    propsForBackgroundLines: {
      strokeWidth: 1,
      stroke: "#e3e3e3",
      strokeDasharray: "0",
    },
  };

  let activeUser = useMemo(() => {
    return active?.length > 0 ? active[0] : {name:''}
  },[active])

  const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  if (hour < 20) return "Good Evening";
  return "Good Night";
};


  return (
    <AuthenticatedLayout title="Home">
      <ScrollView style={styles.container}>
        <View style={{ marginBottom: 20 }}>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.username}>{activeUser?.name || ''}...</Text>
        </View>

        <View style={styles.cardWrapper}>
          {stats.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardLabel}>{item.label}</Text>
              <Text style={styles.cardValue}>
                {typeof item.value === "number"
                  ? item.value.toLocaleString()
                  : item.value}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>AGENT BASED METRICS</Text>
       {/* <BarChart
  data={data}
  width={screenWidth - 32}
  height={220}
  chartConfig={chartConfig}
  verticalLabelRotation={20}
  fromZero={true}
  showValuesOnTopOfBars={true}
  style={{ borderRadius: 12 }}
  yAxisLabel=""
  yAxisSuffix=""
/> */}

        </View>
      </ScrollView>
    </AuthenticatedLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f4f4',
  },

  greeting: {
    fontSize: 22,
    color: '#333',
    fontWeight: '600',
  },

  username: {
    fontSize: 22,
    color: '#6C63FF',
    fontWeight: '700',
  },

  // Cards
  cardWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },

  cardLabel: {
    fontSize: 12,
    letterSpacing: 0.5,
    color: '#6F6F6F',
    marginBottom: 8,
  },

  cardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },

  // Chart
  chartContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 10,
    borderRadius: 12,
    elevation: 2,
  },

  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 16,
    color: '#555',
  },

});
