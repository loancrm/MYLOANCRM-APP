import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

interface ICurrentStatement {
  name: string;
  from: string;
  to: string;
  password: string;
  currentAccountStatements?: string[];
}

interface IOdStatement {
  name: string;
  from: string;
  to: string;
  odlimit: string;
  password: string;
  odAccountStatements?: string[];
  odSactionLetter?: string[];
}

export default function BankStatementsAccordion({
  currentAccountStatements,
  odAccountStatements,
}: {
  currentAccountStatements: ICurrentStatement[];
  odAccountStatements: IOdStatement[];
}) {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handlePreview = (url: string) => {
    if (url.startsWith("http")) setPreviewImage(url);
    else setPreviewImage("https://" + url);
  };

  const renderImageIcon = (url: string) => (
    <TouchableOpacity onPress={() => handlePreview(url)}>
      <Ionicons name="image-outline" size={30} color="#4A47F5" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.mainBox}>
      {/* HEADER */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>Bank Statements</Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={22}
          color="#333"
        />
      </TouchableOpacity>

      {open && (
        <View style={{ padding: 10 }}>
          {/* CURRENT ACCOUNT */}
          <Text style={styles.sectionTitle}>Current Account Statements</Text>

          <View style={styles.tableHeader}>
            <Text style={styles.col}>Bank Name</Text>
            <Text style={styles.col}>From</Text>
            <Text style={styles.col}>To</Text>
            <Text style={styles.col}>Password</Text>
            <Text style={styles.col}>Files</Text>
          </View>

          {currentAccountStatements?.map((item, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={styles.col}>{item.name}</Text>
              <Text style={styles.col}>{item.from}</Text>
              <Text style={styles.col}>{item.to}</Text>
              <Text style={styles.col}>{item.password}</Text>
              <View style={styles.col}>
                {item.currentAccountStatements?.map((file, i) =>
                  renderImageIcon(file)
                )}
              </View>
            </View>
          ))}

          {/* OD SECTION */}
          <Text style={[styles.sectionTitle, { marginTop: 15 }]}>
            OD Statements
          </Text>

          <View style={styles.tableHeader}>
            <Text style={styles.col}>Bank</Text>
            <Text style={styles.col}>From</Text>
            <Text style={styles.col}>To</Text>
            <Text style={styles.col}>Password</Text>
            <Text style={styles.col}>Files</Text>
            <Text style={styles.col}>OD Limit</Text>
            <Text style={styles.col}>Sanction</Text>
          </View>

          {odAccountStatements?.map((item, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={styles.col}>{item.name}</Text>
              <Text style={styles.col}>{item.from}</Text>
              <Text style={styles.col}>{item.to}</Text>
              <Text style={styles.col}>{item.password}</Text>

              <View style={styles.col}>
                {item.odAccountStatements?.map((file, i) =>
                  renderImageIcon(file)
                )}
              </View>

              <Text style={styles.col}>{item.odlimit}</Text>

              <View style={styles.col}>
                {item.odSactionLetter?.map((file, i) =>
                  renderImageIcon(file)
                )}
              </View>
            </View>
          ))}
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
            style={styles.previewImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBox: {
    backgroundColor: "#f6f9ff",
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 10,
    borderColor: "#dde3f0",
    borderWidth: 1,
  },
  header: {
    padding: 15,
    backgroundColor: "#e9f0ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginVertical: 8,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#eef2f9",
    padding: 10,
    borderRadius: 6,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomColor: "#e5e5e5",
    borderBottomWidth: 1,
  },
  col: {
    flex: 1,
    fontSize: 13,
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
