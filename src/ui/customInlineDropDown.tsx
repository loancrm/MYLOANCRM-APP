import React, { useRef, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  FlatList,
  Keyboard,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { convertToTitle } from '../utills/convertTitle';

const CustomInlineDropdown = ({
  selectKey,
  options,
  value,
  onSelect,
  placeholder = "Select an option",
  style = {},
  count = 0,
  label = "",
  labelStyle = {},
  required = false,
  errorMessage = "This field is required",
  size = "medium",
}: any) => {

  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const [touched, setTouched] = useState(false);

  const toggleRef = useRef<any>(null);

  const sizeStyles: any = {
    small: { padding: 8, fontSize: 12, borderRadius: 6 },
    medium: { padding: 12, fontSize: 14, borderRadius: 8 },
    large: { padding: 16, fontSize: 16, borderRadius: 10 },
  };

  const currentSize = sizeStyles[size] ?? sizeStyles.medium;

  const onToggleDropdown = () => {
    setTouched(true);
    Keyboard.dismiss();

    if (!dropdownVisible && toggleRef.current) {
      if (Platform.OS === 'web') {
        const rect = toggleRef.current.getBoundingClientRect();
        setDropdownPosition({
          top: rect.top + rect.height,
          left: rect.left,
          width: rect.width,
        });
        setDropdownVisible(true);
      } else {
        toggleRef.current.measureInWindow(
          (x: number, y: number, width: number, height: number) => {
            setDropdownPosition({ top: y + height, left: x, width });
            setDropdownVisible(true);
          }
        );
      }
    } else {
      setDropdownVisible(false);
    }
  };

  const isError = required && touched && !value;
  const selectedLabel =
    options.find((option: any) => option[selectKey] === value)?.name || placeholder;

  return (
    <View style={[styles.container, style]}>
      {label !== "" && (
        <Text style={[styles.label, labelStyle]}>
          {convertToTitle(label)}
          {required && <Text style={{ color: 'red' }}> *</Text>}
        </Text>
      )}

      {/* 🔑 REF ON VIEW */}
      <View ref={toggleRef}>
        <TouchableOpacity
          style={[
            styles.dropdown,
            {
              padding: currentSize.padding,
              borderRadius: currentSize.borderRadius,
            },
            isError && { borderColor: 'red' },
          ]}
          onPress={onToggleDropdown}
        >
          <View style={styles.row}>
            <Text
              style={{
                fontSize: currentSize.fontSize,
                color: value ? '#212121' : '#a3a3a3',
              }}
            >
              {convertToTitle(selectedLabel)}
              {count > 0 && ` (${count})`}
            </Text>

            <Icon
              name={dropdownVisible ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              size={currentSize.fontSize + 6}
              color="#555"
            />
          </View>
        </TouchableOpacity>
      </View>

      {isError && <Text style={styles.errorText}>{errorMessage}</Text>}

      <Modal transparent visible={dropdownVisible} animationType="fade">
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setDropdownVisible(false)}
        />

        <View
          style={[
            styles.dropdownMenu,
            {
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
            },
          ]}
        >
          <FlatList
            data={options}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onSelect(item[selectKey]);
                  setDropdownVisible(false);
                }}
              >
                <Text>{convertToTitle(item.name)}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  label: { marginBottom: 6, fontSize: 14, fontWeight: '500' },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: { color: 'red', fontSize: 12, marginTop: 4 },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  dropdownMenu: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 200,
    elevation: 10,
  },
  menuItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default CustomInlineDropdown;
