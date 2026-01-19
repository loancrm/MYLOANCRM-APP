import React from 'react';
import { Text, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
export default function Monthlysanctions() {
  

const monthlyBars = [
  { month: "Jun 2025", sanction: 6.01, disburse: 6.11 },
  { month: "Jul 2025", sanction: 1.81, disburse: 1.45 },
  { month: "Aug 2025", sanction: 3.75, disburse: 3.86 },
  { month: "Sep 2025", sanction: 2.92, disburse: 2.67 },
  { month: "Oct 2025", sanction: 4.30, disburse: 3.89 },
  { month: "Nov 2025", sanction: 3.48, disburse: 2.01 },
];

const dataset = monthlyBars.flatMap(item => ([
  {
    value: item.sanction,
    label: item.month.slice(0, 3),
    frontColor: "#6A5BE2",
    barWidth: 22,
    spacing: 18,
    labelTextStyle: { fontSize: 10 },
    topLabelComponent: () => (
      <Text style={{ fontSize: 10, color: '#6A5BE2' }}>
        {item.sanction} Cr
      </Text>
    )
  },
  {
    value: item.disburse,
    frontColor: "#A394F7",
    barWidth: 22,
    spacing: 18,
    topLabelComponent: () => (
      <Text style={{ fontSize: 10, color: '#A394F7' }}>
        {item.disburse} Cr
      </Text>
    )
  }
]));

return (
<View style={{ padding: 10 }}>
  <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 10 }}>
    Monthly Sanctions and Disbursals
  </Text>

  {/* Legend */}
  <View style={{ flexDirection: "row", marginBottom: 10 }}>
    <View style={{ flexDirection: "row", alignItems: "center", marginRight: 20 }}>
      <View style={{ width: 12, height: 12, backgroundColor: "#6A5BE2", marginRight: 6 }} />
      <Text>Sanctioned</Text>
    </View>

    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ width: 12, height: 12, backgroundColor: "#A394F7", marginRight: 6 }} />
      <Text>Disbursed</Text>
    </View>
  </View>

  <BarChart
    data={dataset}
    barWidth={22}
    spacing={12}
    hideRules={false}
    yAxisThickness={0}
    xAxisThickness={0}
    noOfSections={7}
    maxValue={7}
    yAxisLabelTexts={["0", "1Cr", "2Cr", "3Cr", "4Cr", "5Cr", "6Cr", "7Cr"]}
    xAxisLabelTextStyle={{ fontSize: 10 }}
    yAxisTextStyle={{ fontSize: 10 }}
  />
</View>
)
}
