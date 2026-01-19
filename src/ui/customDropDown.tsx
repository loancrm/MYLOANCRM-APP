import React, { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DropdownOption = {
  label: string;
  value: string | number;
};

type DropdownProps = {
  options: any[];
  value: string | number | null;
  onSelect: any;
  placeholder?: string;
  style?: object;
};

const CustomDropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onSelect,
  placeholder = "Select an option",
  style = {},
}) => {
  const [visible, setVisible] = useState(false);

  const selectedLabel =
    options.find(option => option.id === value)?.name || placeholder;

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setVisible(true)}
      >
        <Text style={{...styles.text,color:"#212121"}}>{selectedLabel}</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPressOut={() => setVisible(false)}
        >
          <View style={styles.menu}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => {
                    onSelect(item.id);
                    setVisible(false);
                  }}
                >
                  <Text>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  text: { color: '#333' },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: '#00000044',
    color:'#212121'
  },
  menu: {
    marginHorizontal: 32,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 5,
    paddingVertical: 8,
  },
  menuItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

// Usage Example:
// <Dropdown
//   options={[{ label: 'Apple', value: 'apple' }, { label: 'Banana', value: 'banana' }]}
//   value={selectedValue}
//   onSelect={setSelectedValue}
//   placeholder="Choose fruit"
// />

export default CustomDropdown;
