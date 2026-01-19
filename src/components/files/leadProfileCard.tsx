import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';



interface Props {
  loading: boolean;
  leadProfileData?: any;
}

export const LeadProfileCard: React.FC<Props> = ({ loading, leadProfileData }) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!leadProfileData) {
    return (
      <View style={styles.center}>
        <Text>No data found</Text>
      </View>
    );
  }



  

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{leadProfileData?.leadData?.businessName || 'Lead Name'}</Text>
      <View style={styles.row}>
        <Text style={styles.status}>Status: {leadProfileData?.leadData?.leadInternalStatus || 'N/A'}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.info}>{leadProfileData?.leadData?.phone || ''}</Text>
        <Text style={styles.info}>{leadProfileData?.leadData?.city || ''}</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.item}>
          <Text style={styles.label}>Business Entity</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.businessEntity}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Business Vintage</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.businessOperatingSince}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Nature Of Business</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.natureOfBusiness}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Product</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.product}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Turnover</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.businessTurnover}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Contact Person</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.contactPerson}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Property Type?</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.hadOwnHouse}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Existing Loan Details</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.existingLoanDetails}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Called From</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.calledFrom}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Lead Source</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.leadSource}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Last Updated</Text>
          <Text style={styles.value}>{new Date( leadProfileData?.leadData?.lastUpdatedOn)?.toISOString()?.split('T')[0]}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Remarks</Text>
          <Text style={styles.value}>{leadProfileData?.leadData?.remarks}</Text>
        </View>


      </View>

      <View style={{flexDirection:'column',marginTop:1}} >
            <View style={{padding:1,backgroundColor:'#2121211a',borderRadius:'12px'}} >
                <Text>{leadProfileData?.leadData?.sourcedBy}</Text>
            </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  status: {
    borderRadius: 6,
    backgroundColor: '#f1f3fa',
    color: '#5456c2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 14,
    alignSelf: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  info: {
    fontSize: 14,
    color: '#6b7280',
  },
  section: {
    backgroundColor: '#f7f9fc',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  item: {
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    color: '#7c8893',
  },
  value: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '500',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
});
