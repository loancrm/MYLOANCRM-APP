import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Modal,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

export default function UploadImagePreview({ item, uploading, handleDeleteImage }: any) {
  const [previewVisible, setPreviewVisible] = useState(false);

  return (
    <>
      {/* Thumbnail with icons */}
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item }} style={styles.previewImage} />

        {/* Eye Icon for Preview */}
        <TouchableOpacity
          style={styles.eyeIconContainer}
          onPress={() => setPreviewVisible(true)}
        >
          <Ionicons name="eye" size={22} color="#007AFF" />
        </TouchableOpacity>

        {/* Delete Icon */}
        <TouchableOpacity
          style={styles.deleteIconContainer}
          onPress={() => handleDeleteImage(item)}
        >
          <Ionicons name="close-circle" size={22} color="#ff4444" />
        </TouchableOpacity>

        {/* Upload Loader */}
        {uploading && (
          <View style={styles.loaderOverlay}>
            <ActivityIndicator color="#fff" size="small" />
          </View>
        )}
      </View>

      {/* Fullscreen Modal Preview */}
      <Modal
        visible={previewVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setPreviewVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Image source={{ uri: item }} style={styles.fullImage} />

          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setPreviewVisible(false)}
          >
            <Ionicons name="close-circle" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  imageWrapper: {
    marginTop: 10,
    marginRight: 10,
    position: 'relative',
  },
  previewImage: {
    height: 100,
    width: 100,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  deleteIconContainer: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  eyeIconContainer: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: '90%',
    height: '70%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 30,
  },
});
