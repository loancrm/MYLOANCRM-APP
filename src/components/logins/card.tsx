import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function LoginsCard({ item, selectedValue }: any) {

  const navigation: any = useNavigation();

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('CreateLogin', {
          leadId: item?.loanType ? item?.leadId : item?.id,
          loanType:item?.loanType
        })
      }
      style={styles.card}
      activeOpacity={0.8}
    >
      {/* Lead ID + Custom ID */}
      <View style={styles.row}>
        <Text style={styles.leadId}>#{item?.leadId || '--'}</Text>
        {item?.customId ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item?.customId}</Text>
          </View>
        ) : null}
      </View>

      {/* Business Name */}
      <Text style={styles.businessName}>{item?.businessName}</Text>

      {/* Contact Person */}
      <View style={styles.row}>
        <Text style={styles.label}>Contact:</Text>
        <Text style={styles.value}>{item?.contactPerson || '--'}</Text>
      </View>

      {/* Phone */}
      <View style={styles.row}>
        <Text style={styles.label}>Phone:</Text>
        <Text style={styles.value}>{item?.primaryPhone}</Text>
      </View>

      {/* City */}
      <View style={styles.row}>
        <Text style={styles.label}>City:</Text>
        <Text style={styles.value}>{item?.city || '--'}</Text>
      </View>

      {/* Status */}
      <View style={styles.statusBox}>
        <Text style={styles.statusText}>
          Status: {item?.leadInternalStatus}
        </Text>
      </View>

      {/* Last Updated */}
      <Text style={styles.updatedOn}>
        Updated: {item?.lastUpdatedOn
          ? new Date(item?.lastUpdatedOn).toLocaleDateString()
          : '--'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  leadId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  businessName: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
    color: '#111',
  },
  label: {
    fontSize: 13,
    color: '#666',
    width: 70,
  },
  value: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  updatedOn: {
    marginTop: 6,
    fontSize: 11,
    color: '#777',
    textAlign: 'right',
  },
  statusBox: {
    marginTop: 8,
    backgroundColor: '#eef7ff',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2a75f3',
  },
  tag: {
    backgroundColor: '#eee',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 10,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#444',
  },
});
