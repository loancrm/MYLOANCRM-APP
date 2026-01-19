import React from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

interface Props {
  data: any[];
  from: number;
  limit: number;
  count: number;       // <<< IMPORTANT: coming from API
  loading: boolean;
  onChange: (newFrom: number) => void; // Change offset
}

export default function LeadsTable({
  data,
  from,
  limit,
  count,
  loading,
  onChange
}: Props) {

  const totalPages = Math.ceil(count / limit);
  const currentPage = Math.floor(from / limit) + 1;

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.header}>Lead ID</Text>
        <Text style={styles.header}>Business</Text>
        <Text style={styles.header}>Phone</Text>
      </View>

      {/* Loader */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.cell}>{item.leadId}</Text>
              <Text style={styles.cell}>{item.businessName}</Text>
              <Text style={styles.cell}>{item.primaryPhone}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No leads found</Text>
          }
        />
      )}

      {/* Pagination */}
      <View style={styles.pagination}>
        <TouchableOpacity
          disabled={currentPage <= 1}
          onPress={() => onChange(from - limit)}
        >
          <Text
            style={[
              styles.pageBtn,
              currentPage <= 1 && styles.disabled
            ]}
          >
            Prev
          </Text>
        </TouchableOpacity>

        <Text style={styles.pageText}>
          {currentPage} / {totalPages}
        </Text>

        <TouchableOpacity
          disabled={currentPage >= totalPages}
          onPress={() => onChange(from + limit)}
        >
          <Text
            style={[
              styles.pageBtn,
              currentPage >= totalPages && styles.disabled
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    backgroundColor: "#222",
    padding: 8
  },
  header: { flex: 1, color: "#fff", fontWeight: "700", fontSize: 12 },
  row: {
    flexDirection: "row",
    padding: 8,
    borderBottomColor: "#ddd",
    borderBottomWidth: 1
  },
  cell: { flex: 1, fontSize: 12 },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#999"
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 15,
    gap: 30
  },
  pageBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#007AFF",
    color: "white",
    borderRadius: 5,
    overflow: "hidden"
  },
  disabled: { backgroundColor: "#b5b5b5" },
  pageText: { fontSize: 14, fontWeight: "700" }
});
