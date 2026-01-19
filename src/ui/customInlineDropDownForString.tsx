import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
  findNodeHandle,
} from 'react-native';

const CustomInlineDropdownForString = ({
  options,
  value,
  onSelect,
  placeholder = "Select an option",
  style = {},
  count = 0,
}: any) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<any>({ top: 0, left: 0, width: 0 });
  const [openAbove, setOpenAbove] = useState(false);
  const toggleRef: any = useRef<any>(null);

  const screenHeight = Dimensions.get('window').height;
  const dropdownHeight = Math.min(options.length * 44, 200);

  const selectedLabel = options.find((option: any) => option === value) || placeholder;

  const toggleDropdown = () => {
    if (!dropdownVisible && toggleRef.current) {
      const nodeHandle = findNodeHandle(toggleRef.current);
      if (nodeHandle !== null) {
        UIManager.measureInWindow(nodeHandle, (pageX, pageY, width, height) => {
          // Calculate if dropdown should open above or below toggle
          const spaceBelow = screenHeight - (pageY + height);
          const openAboveDropdown: any = spaceBelow < dropdownHeight;
          setOpenAbove(openAboveDropdown);

          setDropdownPosition({
            top: openAboveDropdown ? undefined : pageY + height,
            left: pageX,
            width,
            bottom: openAboveDropdown ? screenHeight - pageY : undefined,
          });
          setDropdownVisible(true);
        });
      } else {
        // fallback if nodeHandle is null, just show dropdown
        setDropdownVisible(true);
      }
    } else {
      setDropdownVisible(false);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        ref={toggleRef}
        style={styles.dropdown}
        onPress={toggleDropdown}
        activeOpacity={0.8}
      >
        <View style={styles.labelContainer}>
          <Text style={{...styles.text,color:"#212121"}}>
            {selectedLabel} {count > 0 && <Text>{`(${count})`}</Text>}
          </Text>
          <Text style={styles.icon}>{dropdownVisible ? '▲' : '▼'}</Text>
        </View>
      </TouchableOpacity>
      <Modal
        transparent
        visible={dropdownVisible}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setDropdownVisible(false)}
        />
        <View
          style={[
            styles.dropdownMenu,
            {
              position: 'absolute',
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              maxHeight: dropdownHeight,
              ...(openAbove
                ? { bottom: dropdownPosition.bottom }
                : { top: dropdownPosition.top }),
              zIndex: 1000,
            },
          ]}
        >
          <FlatList
            data={options}
            keyExtractor={(item) => item.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onSelect(item);
                  setDropdownVisible(false);
                }}
              >
                <Text>{item}</Text>
              </TouchableOpacity>
            )}
            keyboardShouldPersistTaps="handled"
          />
        </View>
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
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: { color: '#333' },
  icon: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    zIndex: 1,
  },
  dropdownMenu: {
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderWidth: 1,       // for debug visibility, remove if not needed
    borderColor: '#2121211a',   // debug border color
    position: 'absolute',
  },
  menuItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default CustomInlineDropdownForString;
