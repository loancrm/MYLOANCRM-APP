import React from 'react'
import { Modal, View, TouchableWithoutFeedback, StyleSheet } from 'react-native'

interface ReusableModalProps {
  visible: boolean
  onClose: () => void
  children: React.ReactNode
}

export default function ReusableModal({ visible, onClose, children }: ReusableModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalBackground}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000055', // dim background
    justifyContent: 'flex-end', // bottom sheet style
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    padding: 20,
    maxHeight: '80%',
  },
})
