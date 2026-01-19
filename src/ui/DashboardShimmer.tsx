import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

const ShimmerBlock = ({ width, height, radius = 10 }: any) => {
  const shimmer = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1300,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const translateX = shimmer.interpolate({
    inputRange: [-1, 1],
    outputRange: [-300, 300],
  });

  return (
    <View
      style={{
        width,
        height,
        borderRadius: radius,
        backgroundColor: "#e8e8e8",
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          ...StyleSheet.absoluteFillObject,
          transform: [{ translateX }],
        }}
      >
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.6)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
};

export default function DashboardShimmer() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <ShimmerBlock width={"40%"} height={20} radius={6} />
      <View style={{ height: 20 }} />
      <ShimmerBlock width={"60%"} height={35} radius={8} />

      <View style={{ height: 30 }} />

      {/* SIX CARDS */}
      <View style={styles.grid}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <ShimmerBlock key={i} width={"48%"} height={85} radius={12} />
        ))}
      </View>

      <View style={{ height: 40 }} />

      {/* AGENT-METRICS LABEL */}
      <ShimmerBlock width={"50%"} height={22} radius={6} />

      <View style={{ height: 20 }} />

      {/* GRAPH */}
      <ShimmerBlock width={"100%"} height={200} radius={12} />

      <View style={{ height: 80 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
});
