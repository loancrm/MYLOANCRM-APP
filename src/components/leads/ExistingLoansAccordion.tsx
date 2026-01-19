import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface IExistingLoan {
  bankName: string;
  loanType: string;
  emiAmount: string;
  emiClosingDate: string;
}

export default function ExistingLoansAccordion({
  existingLoans,
}: {
  existingLoans: IExistingLoan[];
}) {
  const [open, setOpen] = useState(false);

  const formatAmount = (amt: string) =>
    `₹${Number(amt).toLocaleString("en-IN")}`;

  return (
    <View style={styles.wrapper}>
      {/* Accordion Header */}
      <TouchableOpacity style={styles.header} onPress={() => setOpen(!open)}>
        <Text style={styles.headerText}>Existing Loans</Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={22}
          color="#333"
        />
      </TouchableOpacity>

      {/* Body */}
      {open && (
        <View style={styles.body}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={styles.col}>Bank Name</Text>
            <Text style={styles.col}>Loan Type</Text>
            <Text style={styles.col}>EMI Amount</Text>
            <Text style={styles.col}>EMI Closing Date</Text>
          </View>

          {/* Loan Rows */}
          {existingLoans.map((item, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.col}>{item.bankName}</Text>
              <Text style={styles.col}>{item.loanType}</Text>
              <Text style={styles.col}>{formatAmount(item.emiAmount)}</Text>
              <Text style={styles.col}>{item.emiClosingDate}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#f6f9ff",
    borderColor: "#dde3f0",
    borderWidth: 1,
    borderRadius: 10,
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
    padding: 14,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#eef2f9",
    padding: 10,
    borderRadius: 6,
    marginBottom: 5,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomColor: "#e0e0e0",
    borderBottomWidth: 1,
  },
  col: {
    flex: 1,
    fontSize: 14,
  },
});
