import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CustomDatePicker = ({
  label,
  initialDate,
  mode = "date",
  placeholder,
  onDateChange,
  errorMessage,
  required
}: any) => {

  const [showPicker, setShowPicker] = useState(false);

const [date, setDate] = useState<Date | null>(
  initialDate ? new Date(initialDate) : null
);

useEffect(() => {
  if (initialDate) {
    setDate(new Date(initialDate));  // always convert to Date()
  }
}, [initialDate]);

  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPicker(Platform.OS === "ios");
    if (selectedDate) {
      setDate(selectedDate);
      onDateChange(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}{required ? "*" : ""}</Text>}

      <TouchableOpacity
        style={[styles.dateButton, errorMessage ? styles.dateButtonError : null]}
        onPress={() => setShowPicker(true)}
      >
        <Text style={[styles.dateText, !date && styles.placeholder]}>
         {date instanceof Date ? date.toDateString() : placeholder}
 
        </Text>
      </TouchableOpacity>

      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

      {showPicker && (
        <DateTimePicker
          value={date || new Date()}
          mode={mode}
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: "#333",
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  dateButtonError: {
    borderColor: "red",  // highlight red on error
  },
  dateText: {
    fontSize: 16,
    color: "#000",
  },
  placeholder: {
    color: "#2121211a",
    fontStyle: "italic",
  },
  errorText: {
    marginTop: 5,
    color: "red",
    fontSize: 12,
  },
});

export default CustomDatePicker;
