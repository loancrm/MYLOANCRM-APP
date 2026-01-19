import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type RadioButtonProps = {
  label: string;
  value: string;
  selected: boolean;
  onPress: (value: string) => void;
};

const CustomRadioButton: React.FC<RadioButtonProps> = ({ label, value, selected, onPress }) => {
  return (
    <TouchableOpacity style={styles.radioButtonContainer} onPress={() => onPress(value)}>
      <View style={[styles.radioCircle, selected && styles.selectedRadioCircle]} />
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

export default CustomRadioButton


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 20,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#777',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRadioCircle: {
    backgroundColor: '#444',
  },
  radioLabel: {
    marginLeft: 8,
    fontSize: 16,
  },
});
