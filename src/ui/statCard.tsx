import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StatCard({ label, value, onClick, color, icon, percentage }: any) {
  const cardColors: any = {
    green: { 
      bg: "#F8FDF9", 
      border: "#B2D8B2", 
      iconBg: "#D9F2D9", 
      iconColor: "#4CAF50", 
      text: "#333333", 
      labelColor: "#4CAF50",
      percentageBg: "#F8FDF9",
      percentageBorder: "#B2D8B2",
      percentageText: "#4CAF50"
    },
    blue: { 
      bg: "#E8F4FD", 
      border: "#90CAF9", 
      iconBg: "#BBDEFB", 
      iconColor: "#2196F3", 
      text: "#333333", 
      labelColor: "#2196F3",
      percentageBg: "#E8F4FD",
      percentageBorder: "#90CAF9",
      percentageText: "#2196F3"
    },
    purple: { 
      bg: "#F5E8F8", 
      border: "#CE93D8", 
      iconBg: "#E1BEE7", 
      iconColor: "#9C27B0", 
      text: "#333333", 
      labelColor: "#9C27B0",
      percentageBg: "#F5E8F8",
      percentageBorder: "#CE93D8",
      percentageText: "#9C27B0"
    },
    yellow: { 
      bg: "#FFFDE8", 
      border: "#FFF59D", 
      iconBg: "#FFF9C4", 
      iconColor: "#FBC02D", 
      text: "#333333", 
      labelColor: "#FBC02D",
      percentageBg: "#FFFDE8",
      percentageBorder: "#FFF59D",
      percentageText: "#FBC02D"
    },
  };

  const selectedColor = cardColors[color] || cardColors.green;
  const iconName = icon || "account-group";

  return (
    <TouchableOpacity 
      onPress={onClick}
      style={[styles.card, { backgroundColor: selectedColor.bg, borderColor: selectedColor.border }]}
    >
      {/* Top Row: Icon (left) and Percentage Badge (right) */}
      <View style={styles.topRow}>
        <View style={[styles.iconContainer, { backgroundColor: selectedColor.iconBg }]}>
          <MaterialCommunityIcons name={iconName} size={20} color={selectedColor.iconColor} />
        </View>
        {percentage && (
          <View style={[styles.percentageBadge, { 
            backgroundColor: selectedColor.percentageBg,
            borderColor: selectedColor.percentageBorder 
          }]}>
            <Text style={[styles.percentageText, { color: selectedColor.percentageText }]}>{percentage}</Text>
          </View>
        )}
      </View>

      {/* Main Content: Value and Label */}
      <View style={styles.contentContainer}>
        <Text style={styles.value}>{value}</Text>
        <Text style={[styles.label, { color: selectedColor.labelColor }]}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
    borderWidth: 1,
    minHeight: 120,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  percentageBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 40,
    alignItems: "center",
  },
  percentageText: {
    fontSize: 11,
    fontWeight: "700",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    letterSpacing: 0.5,
    fontWeight: "600",
    textTransform: "uppercase",
  },
});
