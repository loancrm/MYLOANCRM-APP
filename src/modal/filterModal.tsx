import React from 'react';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CustomSubmitButton from '../ui/customSubmitButton';

const { width, height } = Dimensions.get('window');

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  handleApplyFilters?: () => void;
  handleResetFilters: () => void;
  children: React.ReactNode;
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  handleApplyFilters,
  handleResetFilters,
  children,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}/>
      <View style={styles.modalContainer}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
  <Text style={styles.modalTitle}>Filters</Text>
  <CustomSubmitButton 
    title='close'
    onPress={onClose}
  />
</View>

       
        <KeyboardAwareScrollView contentContainerStyle={styles.scrollContent}>
          {children}
        </KeyboardAwareScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.resetButton} onPress={handleResetFilters}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
         {handleApplyFilters && <TouchableOpacity style={styles.applyButton} onPress={handleApplyFilters}>
            <Text style={styles.buttonText}>Apply</Text>
          </TouchableOpacity>}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContainer: {
    position: 'absolute',
    top: height * 0.1,
    right: 0,
    width: width * 0.8,
    height: height * 0.8,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  scrollContent: { paddingVertical: 10 },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  resetButton: {
    backgroundColor: '#407bf1ff',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  applyButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});

export default FilterModal;
