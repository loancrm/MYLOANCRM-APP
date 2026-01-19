import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface UserInfoRowProps {
  label: string;
  email: string;
}

export const UserInfoRow = ({ label, email }: UserInfoRowProps) => {
  const initial = email?.charAt(0)?.toUpperCase() || "?";

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.rowBox}>
        <View style={styles.circle}>
          <Text style={styles.circleText}>{initial}</Text>
        </View>

        <Text style={styles.emailText}>{email}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: "#6F6F6F",
    marginBottom: 6,
    fontWeight: "500",
  },

  rowBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#D4D4F0",
    borderRadius: 10,
  },

  circle: {
    width: 32,
    height: 32,
    backgroundColor: "#BCB4FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  circleText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  emailText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
});
