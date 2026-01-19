import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface IGstDetail {
  operatingState: string;
  year: string;
  month: string;
  filingPeriod: string;
  gst3BSale: string;
  gst3BSaleAttachment: string[];
}

export default function GSTReturnsAccordion({
  gstDetails,
}: {
  gstDetails: IGstDetail[];
}) {
  const [open, setOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState<{ [key: string]: boolean }>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const toggleYear = (year: string) => {
    setYearOpen((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const openPreview = (url: string) => {
    if (url.startsWith("http")) setPreviewImage(url);
    else setPreviewImage("https://" + url);
  };

  const ImageIcon = (url: string) => (
    <TouchableOpacity onPress={() => openPreview(url)}>
      <Ionicons name="image-outline" size={28} color="#4A47F5" />
    </TouchableOpacity>
  );

  // Group entries by operating state (future-proof)
  const groupByState = gstDetails.reduce((acc, item) => {
    if (!acc[item.operatingState]) acc[item.operatingState] = [];
    acc[item.operatingState].push(item);
    return acc;
  }, {} as Record<string, IGstDetail[]>);

  return (
    <View style={styles.wrapper}>
      {/* Header */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>GST Returns</Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={22}
          color="#333"
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.body}>
          {Object.keys(groupByState).map((stateName, index) => {
            const gstStateList = groupByState[stateName];

            // Get all unique years for nested accordions
            const years = [
              ...new Set(gstStateList.map((item) => item.year)),
            ];

            const stateTotal = gstStateList.reduce(
              (sum, item) => sum + Number(item.gst3BSale || 0),
              0
            );

            return (
              <View key={index} style={styles.stateBox}>
                <Text style={styles.stateTitle}>State: {stateName}</Text>

                {/* Loop Years */}
                {years.map((yr, idx) => {
                  const items = gstStateList.filter((i) => i.year === yr);

                  const yearTotal = items.reduce(
                    (sum, item) => sum + Number(item.gst3BSale || 0),
                    0
                  );

                  return (
                    <View key={idx} style={styles.yearBox}>
                      {/* Year Header */}
                      <TouchableOpacity
                        style={styles.yearHeader}
                        onPress={() => toggleYear(yr)}
                      >
                        <Ionicons
                          name={yearOpen[yr] ? "chevron-up" : "chevron-down"}
                          size={20}
                          color="#333"
                        />
                        <Text style={styles.yearText}>Year: {yr}</Text>
                      </TouchableOpacity>

                      {/* Year Body */}
                      {yearOpen[yr] && (
                        <View style={styles.yearContent}>
                          {/* Table Header */}
                          <View style={styles.tableHeader}>
                            <Text style={styles.col}>State</Text>
                            <Text style={styles.col}>Year</Text>
                            <Text style={styles.col}>Month</Text>
                            <Text style={styles.col}>Filing</Text>
                            <Text style={styles.col}>3B Sale</Text>
                            <Text style={styles.col}>Attach</Text>
                          </View>

                          {/* GST Rows */}
                          {items.map((item, rowIndex) => (
                            <View style={styles.tableRow} key={rowIndex}>
                              <Text style={styles.col}>{item.operatingState}</Text>
                              <Text style={styles.col}>{item.year}</Text>
                              <Text style={styles.col}>{item.month}</Text>
                              <Text style={styles.col}>{item.filingPeriod}</Text>
                              <Text style={styles.col}>
                                ₹{Number(item.gst3BSale).toLocaleString("en-IN")}
                              </Text>

                              <View style={styles.col}>
  {item.gst3BSaleAttachment?.length > 0 ? (
    item.gst3BSaleAttachment.map((f, i) => (
      <View key={i}>{ImageIcon(f)}</View>
    ))
  ) : (
    <Text style={styles.col}>—</Text>   // ✅ WRAPPED IN <Text>
  )}
</View>

                            </View>
                          ))}

                          {/* Year Total */}
                          <Text style={styles.totalText}>
                            Total ({yr}):{" "}
                            ₹{yearTotal.toLocaleString("en-IN")}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })}

                {/* STATE TOTAL */}
                <Text style={styles.stateTotal}>
                  State Total ({stateName}): ₹{stateTotal.toLocaleString("en-IN")}
                </Text>
              </View>
            );
          })}
        </View>
      )}

      {/* IMAGE PREVIEW MODAL */}
      <Modal visible={!!previewImage} transparent>
        <View style={styles.modalBg}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setPreviewImage(null)}
          />
          <Image
            source={{ uri: previewImage || "" }}
            resizeMode="contain"
            style={styles.previewImage}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#f6f9ff",
    borderWidth: 1,
    borderColor: "#dce3f0",
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 10,
  },
  header: {
    padding: 15,
    backgroundColor: "#e9f0ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: { fontSize: 18, fontWeight: "600" },
  body: { padding: 12 },
  stateBox: { marginBottom: 20 },
  stateTitle: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  yearBox: { backgroundColor: "#fefefe", borderRadius: 8, marginBottom: 10 },
  yearHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eef3ff",
    padding: 10,
    borderRadius: 8,
  },
  yearText: { fontSize: 15, marginLeft: 8, fontWeight: "600" },
  yearContent: { padding: 10 },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#eef2f9",
    padding: 10,
    borderRadius: 6,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  col: { flex: 1, fontSize: 12 },
  totalText: {
    fontWeight: "700",
    fontSize: 14,
    marginTop: 10,
    backgroundColor: "#f4f6fb",
    padding: 8,
    borderRadius: 6,
  },
  stateTotal: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
  },
  previewImage: {
    width: "90%",
    height: "70%",
    alignSelf: "center",
  },
});
