import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface InfoCardProps {
  label: string;
  value: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ label, value }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    padding: 6,
    marginRight: 8,    // space right (horizontal gap)
    marginBottom: 8,   // space bottom (vertical gap for wrapping)
    minWidth: 120,     // optional, ensures cards are wide enough in wrap
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    color: "#000",
    fontWeight: "600",
  },
});
