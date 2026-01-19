import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskCard({ businessName, leadId, agent, remarks, onPress }: any) {
  const initials = businessName
    ?.split(" ")
    .map((word: string) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 2) || "BN";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.leftSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.businessName}>{businessName || "Business Name"}</Text>
          <Text style={styles.leadId}>{leadId || "--"}</Text>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.agentLabel}>Agent</Text>
        <Text style={styles.agentName}>{agent || "--"}</Text>
      </View>
      {remarks && (
        <View style={styles.remarksContainer}>
          <Text style={styles.remarksLabel}>Remarks:</Text>
          <Text style={styles.remarksText}>{remarks}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E7E6FB",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E7E6FB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#7A68FF",
  },
  content: {
    flex: 1,
  },
  businessName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#141414",
    marginBottom: 4,
  },
  leadId: {
    fontSize: 13,
    color: "#666",
  },
  rightSection: {
    alignItems: "flex-end",
    marginBottom: 10,
  },
  agentLabel: {
    fontSize: 12,
    color: "#9A9A9A",
    marginBottom: 4,
  },
  agentName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#141414",
  },
  remarksContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E7E6FB",
  },
  remarksLabel: {
    fontSize: 12,
    color: "#9A9A9A",
    marginBottom: 4,
  },
  remarksText: {
    fontSize: 13,
    color: "#333",
    lineHeight: 18,
  },
});

