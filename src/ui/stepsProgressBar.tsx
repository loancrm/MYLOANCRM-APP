import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

interface Props {
    steps:any,
    currentStep:any
}

const StepProgressBar:React.FC<Props> = React.memo(({ steps, currentStep }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ alignItems: 'center', flexGrow: 1, paddingHorizontal: 8 }}
  >
    <View style={styles.container}>
      {steps.map((label:any, idx:any) => (
        <React.Fragment key={label}>
          <View style={{ alignItems: 'center', minWidth: 30 }}>
            <View style={[styles.circle, idx <= currentStep ? styles.active : styles.inactive]}>
              <Text style={[styles.stepText, idx <= currentStep ? styles.activeText : styles.inactiveText]}>
                {idx + 1}
              </Text>
            </View>
            <Text style={styles.labelText}>{label}</Text>
          </View>
          {idx < steps.length - 1 && (
            <View style={[styles.line, idx < currentStep ? styles.activeLine : styles.inactiveLine]} />
          )}
        </React.Fragment>
      ))}
    </View>
  </ScrollView>
));


export default StepProgressBar

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: 20,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 16,
    backgroundColor: '#d4d4d4',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  active: {
    backgroundColor: '#3182ce',
    borderColor: '#3182ce',
  },
  inactive: {
    backgroundColor: '#f1f5f9',
    borderColor: '#d4d4d4',
  },
  stepText: {
    fontWeight: '700',
    fontSize: 8,
  },
  activeText: {
    color: '#fff',
  },
  inactiveText: {
    color: '#374151',
  },
  line: {
    width: 30,
    height: 4,
    backgroundColor: '#d4d4d4',
    marginHorizontal: 2,
    borderRadius: 2,
  },
  activeLine: {
    backgroundColor: '#3182ce',
  },
  inactiveLine: {
    backgroundColor: '#d4d4d4',
  },
  labelText: {
  marginTop: 4,
  fontSize: 12,
  color: '#374151',
  textAlign: 'center',
  maxWidth: 60, // Adjust for your layout
}

});
