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

interface IFinancialReturns {
  pastIncomeTax: string;
  pastIncomeReturns: string[];
  presentIncomeTax: string;
  presentIncomeReturns: string[];
}

export default function FinancialsAccordion({
  financialReturns,
}: {
  financialReturns: IFinancialReturns[];
}) {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const openPreview = (url: string) => {
    if (url.startsWith("http")) setPreviewImage(url);
    else setPreviewImage("https://" + url);
  };

  const renderImage = (url: string) => (
    <TouchableOpacity onPress={() => openPreview(url)} style={{ marginLeft: 5 }}>
      <Ionicons name="image-outline" size={32} color="#4A47F5" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrapper}>
      {/* HEADER */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>Financials</Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={22}
          color="#333"
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.body}>
          {financialReturns.map((item, index) => (
            <View key={index}>
              {/* Past Year */}
              <Text style={styles.yearText}>Year: {item.pastIncomeTax}</Text>

              <View style={styles.fileRow}>
                {item.pastIncomeReturns?.map((file, i) => (
                  <View key={i}>{renderImage(file)}</View>
                ))}
              </View>

              {/* Present Year */}
              <Text style={[styles.yearText, { marginTop: 20 }]}>
                Year: {item.presentIncomeTax}
              </Text>

              <View style={styles.fileRow}>
                {item.presentIncomeReturns?.map((file, i) => (
                  <View key={i}>{renderImage(file)}</View>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* IMAGE PREVIEW */}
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
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dde3f0",
    marginVertical: 10,
    overflow: "hidden",
  },
  header: {
    padding: 14,
    backgroundColor: "#e9f0ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
  },
  body: {
    padding: 15,
  },
  yearText: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },
  fileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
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
    borderRadius: 10,
  },
});
