import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface TabItem {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

interface Props {
  tabs: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
}

const TabsSelector: React.FC<Props> = ({ tabs, activeKey, onChange }) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = tab.key === activeKey;

        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={[styles.tab, active && styles.activeTab]}
          >
            <Ionicons
              name={tab.icon}
              size={18}
              color={active ? "#4b55ff" : "#6b6b6b"}
            />
            <Text style={[styles.label, active && styles.activeLabel]}>
              {tab.label}
            </Text>

            {active && <View style={styles.underline} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TabsSelector;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    paddingBottom: 8,
  },
  tab: {
    paddingBottom: 6,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  label: {
    marginLeft: 6,
    fontSize: 15,
    color: "#6b6b6b",
    fontWeight: "500",
  },
  activeTab: {},
  activeLabel: {
    color: "#4b55ff",
  },
  underline: {
    position: "absolute",
    bottom: -2,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#4b55ff",
    borderRadius: 6,
  },
});
