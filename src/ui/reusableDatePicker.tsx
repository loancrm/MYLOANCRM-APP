import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type ReusableDateSelectorProps = {
  initialDate?: Date;
  onDateSelected: (date: Date, dateString: string) => void;
  display?: 'default' | 'spinner' | 'calendar' | 'clock';
};

const ReusableDateSelector: React.FC<ReusableDateSelectorProps> = ({
  initialDate,
  onDateSelected,
  display = 'default',
}) => {
  const [selectedDate, setSelectedDate] = useState<Date>(initialDate || new Date());
  const [showPicker, setShowPicker] = useState(false);

  const handleChange = (event: any, date?: Date) => {
    if (event.type === 'set' && date) {
      setSelectedDate(date);
      const dateString = date.toLocaleDateString(); // Customize as needed
      onDateSelected(date, dateString);
    }
    setShowPicker(false);
  };

  return (
    <View>
      <TouchableOpacity onPress={() => setShowPicker(true)}>
        <Text style={{color:'#212121'}} >{selectedDate ? selectedDate.toLocaleDateString() : 'Select a Date'}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={display}
          onChange={handleChange}
          maximumDate={new Date(2100, 12, 31)} // Optional max date
          minimumDate={new Date(1900, 1, 1)}  // Optional min date
        />
      )}
    </View>
  );
};

export default ReusableDateSelector;
