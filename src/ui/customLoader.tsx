import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

export interface LoadingProps {
  size?: "small" | "large";
  color?: string;
}

const CustomLoading: React.FC<LoadingProps> = ({ size = "large", color = "#007AFF" }) => (
  <View style={styles.container}>
    <ActivityIndicator size={size} color={color} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CustomLoading;
