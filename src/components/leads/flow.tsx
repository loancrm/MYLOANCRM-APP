import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface StepItem {
  title: string;
  status: "pending" | "done";
  icon: string; // Ionicons name
  date?: string; // Only first item normally has it
}

interface TimelineFlowProps {
  steps: StepItem[];
}

export default function TimelineFlow({ steps }: TimelineFlowProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isCompleted = step.status === "done";

        return (
          <View key={index} style={styles.row}>
            {/* LEFT DATE */}
            <View style={styles.dateBox}>
              {step.date ? (
                <>
                  <Text style={styles.dateText}>{step.date.split(" ")[0]}</Text>
                  <Text style={styles.dateText}>{step.date.split(" ")[1]}</Text>
                </>
              ) : (
                <Text style={styles.pendingText}>Pending</Text>
              )}
            </View>

            {/* CENTER ICON FLOW */}
            <View style={styles.centerBox}>
              {/* Upper Line */}
              {index !== 0 && <View style={styles.line} />}

              {/* Icon Circle */}
              <View
                style={[
                  styles.circle,
                  isCompleted && { backgroundColor: "#5A4FF3" },
                ]}
              >
                <Ionicons
                  name={step.icon as any}
                  size={18}
                  color={isCompleted ? "#fff" : "#5A4FF3"}
                />
              </View>

              {/* Lower Line */}
              {index !== steps.length - 1 && <View style={styles.line} />}
            </View>

            {/* RIGHT TITLE */}
            <View style={styles.titleBox}>
              <Text style={styles.title}>{step.title}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    margin: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  dateBox: {
    width: 70,
  },

  dateText: {
    textAlign: "center",
    fontSize: 12,
    color: "#555",
  },

  pendingText: {
    fontSize: 12,
    textAlign: "center",
    color: "#A0A0A0",
  },

  centerBox: {
    alignItems: "center",
    width: 50,
  },

  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#C8C5F1",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  line: {
    width: 2,
    flex: 1,
    backgroundColor: "#D6D1F5",
  },

  titleBox: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontWeight: "500",
  },
});
