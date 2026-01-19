import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

interface Props {
  steps: any[];
  currentStep: number;
}

const NewStepProgressBar = ({ steps, currentStep }: Props) => {
  return (
 
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      <View style={styles.container}>
        {steps.map((step: any, idx: number) => {
          const isActive = idx <= currentStep;

          return (
            <View style={styles.stepWrapper} key={idx}>
              {/* CIRCLE */}
              <View
                style={[
                  styles.circle,
                  isActive ? styles.circleActive : styles.circleInactive,
                ]}
              >
                <Icon
                  name={step.icon}
                  size={16}
                  color={isActive ? "#ffffff" : "#7a7a7a"}
                />
              </View>

              {/* LINE */}
              {idx < steps.length - 1 && (
                <View
                  style={[
                    styles.line,
                    idx < currentStep ? styles.activeLine : styles.inactiveLine,
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
    

  );
};

export default NewStepProgressBar;

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: "center",
   
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
  },

  stepWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  circle: {
    width: 25,
    height: 25,
    borderRadius: 19,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },

  circleActive: {
    backgroundColor: "#A78BFA",
    borderColor: "#A78BFA",
  },
  circleInactive: {
    backgroundColor: "#ffffff",
    borderColor: "#bfbfbf",
  },
 
  line: {
    width: 40,
    height: 3,
    borderRadius: 2,
  
  },
  activeLine: {
    backgroundColor: "#A78BFA",
  },
  inactiveLine: {
    backgroundColor: "#d6d6d6",
  },
});
