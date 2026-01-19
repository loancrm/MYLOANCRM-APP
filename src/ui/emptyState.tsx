import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function EmptyState({
  title = "No Leads Found",
  subtitle = "Tap + to add a new lead",
  icon = "file-search-outline",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <MaterialCommunityIcons name={icon} size={60} color="#6C6C6C" />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 80,
    alignItems: "center",
  },

  iconWrapper: {
    height: 110,
    width: 110,
    borderRadius: 20,
    backgroundColor: "#f2f2f7",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    marginTop: 18,
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#777",
  },
});
