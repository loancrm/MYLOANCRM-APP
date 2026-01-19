import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Placeholder CIBIL Gauge Component
const CibilGauge = () => {
  return (
    <View style={styles.gaugeContainer}>
      <View style={styles.gauge}>
        {/* Green section */}
        <View style={[styles.gaugeSection, styles.gaugeGreen]} />
        {/* Yellow section */}
        <View style={[styles.gaugeSection, styles.gaugeYellow]} />
        {/* Red section */}
        <View style={[styles.gaugeSection, styles.gaugeRed]} />
        {/* Needle */}
        <View style={styles.needleContainer}>
          <View style={styles.needle} />
          <View style={styles.needleTip} />
        </View>
        {/* Center dot */}
        <View style={styles.centerDot} />
      </View>
    </View>
  );
};

// Placeholder BSA Document Component
const BsaDocument = ({ color }: any) => {
  return (
    <View style={styles.documentContainer}>
      {/* Document */}
      <View style={[styles.document, { backgroundColor: color || "#E1BEE7" }]}>
        <View style={styles.documentLine} />
        <View style={[styles.documentLine, { width: "80%" }]} />
        <View style={[styles.documentLine, { width: "70%" }]} />
      </View>
      {/* Dashed lines behind */}
      <View style={styles.dashedLines}>
        <View style={[styles.dashedLine, { top: 10 }]} />
        <View style={[styles.dashedLine, { top: 20 }]} />
        <View style={[styles.dashedLine, { top: 30 }]} />
      </View>
    </View>
  );
};

export default function IntegrationCard({ title, description, icon, colors, image, graphicType }: any) {
  const renderGraphic = () => {
    if (image) {
      return <Image source={image} style={styles.image} resizeMode="contain" />;
    }
    
    if (graphicType === "cibil") {
      return <CibilGauge />;
    }
    
    if (graphicType === "bsa") {
      return <BsaDocument color={colors?.iconBg} />;
    }
    
    return (
      <View style={styles.placeholderImage}>
        <MaterialCommunityIcons 
          name="image-outline" 
          size={40} 
          color={colors?.icon || "#2196F3"} 
        />
      </View>
    );
  };

  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        { 
          backgroundColor: colors?.bg || "#F5F5F5",
          borderColor: colors?.border || "#E0E0E0"
        }
      ]}
    >
      <View style={styles.content}>
        {/* Left Side: Icon, Title, Description */}
        <View style={styles.leftSection}>
          <View style={[styles.iconContainer, { backgroundColor: colors?.iconBg || "#E3F2FD" }]}>
            <MaterialCommunityIcons 
              name={icon} 
              size={20} 
              color={colors?.icon || "#2196F3"} 
            />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>

        {/* Right Side: Image/Graphic */}
        {/* <View style={styles.rightSection}>
          {renderGraphic()}
        </View> */}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 14,
    marginHorizontal: 6,
    minHeight: 140,
    borderWidth: 1,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
  },
  leftSection: {
    flex: 1,
    justifyContent: "flex-start",
    paddingRight: 8,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#141414",
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: "#666",
    lineHeight: 16,
  },
  rightSection: {
    width: 100,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.3,
  },
  // CIBIL Gauge Styles
  gaugeContainer: {
    width: 80,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  gauge: {
    width: 80,
    height: 40,
    position: "relative",
    overflow: "hidden",
  },
  gaugeSection: {
    position: "absolute",
    height: 40,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    bottom: 0,
  },
  gaugeGreen: {
    backgroundColor: "#4CAF50",
    left: 0,
    width: 50,
  },
  gaugeYellow: {
    backgroundColor: "#FFC107",
    left: 50,
    width: 20,
  },
  gaugeRed: {
    backgroundColor: "#F44336",
    right: 0,
    width: 10,
  },
  needleContainer: {
    position: "absolute",
    bottom: 0,
    left: "50%",
    width: 2,
    height: 32,
    transform: [{ rotate: "-25deg" }],
    marginLeft: -1,
  },
  needle: {
    width: 2,
    height: 28,
    backgroundColor: "#333",
  },
  needleTip: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#333",
    position: "absolute",
    top: -3,
    left: -3,
  },
  centerDot: {
    position: "absolute",
    bottom: 0,
    left: "50%",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#333",
    marginLeft: -4,
    zIndex: 10,
  },
  // BSA Document Styles
  documentContainer: {
    width: 80,
    height: 60,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  document: {
    width: 50,
    height: 40,
    borderRadius: 4,
    padding: 8,
    position: "relative",
    zIndex: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  documentLine: {
    height: 2,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.1)",
    marginBottom: 4,
    borderRadius: 1,
  },
  dashedLines: {
    position: "absolute",
    width: 50,
    height: 40,
    zIndex: 1,
  },
  dashedLine: {
    position: "absolute",
    left: 0,
    width: 40,
    height: 1,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#90CAF9",
    opacity: 0.5,
  },
});

