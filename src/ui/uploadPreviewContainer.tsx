import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ensureHttps } from './ensureHttps';

interface UploadPreviewContainerProps {
  label?: string;
  files: string[]; // Array of uploaded image URLs or base64 data
 old:any[],
  onUploadPress: () => void; // Triggered when upload button pressed
  onDelete?: (index: number) => void;
  containerStyle?: object;
  imageSize?: number;
  showLabel?: boolean;
}

export default function UploadPreviewContainer({
  label = 'Upload',
  files,
  old,
  onUploadPress,
  onDelete,
  containerStyle,
  imageSize = 100,
  showLabel = true,
}: UploadPreviewContainerProps) {

  console.log('filesdata',files);
  const fixedUrls = (files?.length == 0 || !files) ?  old?.map(ensureHttps) :  files?.map(ensureHttps);

  console.log('fixedurls',fixedUrls);
  

  return (
    <View style={[styles.container, containerStyle]}>
      {showLabel && <Text style={styles.label}>{label}</Text>}

      <View style={styles.previewRow}>
        {fixedUrls?.map((uri, index) => (
          <View key={index} style={[styles.imageWrapper, { width: imageSize, height: imageSize }]}>
            <Image source={{ uri }} style={[styles.image, { width: imageSize, height: imageSize }]} />
            <TouchableOpacity
              style={styles.deleteIcon}
              onPress={() => onDelete?.(index)}
            >
              <Icon name="close-circle" size={22} color="red" />
            </TouchableOpacity>
          </View>
        ))}

        {/* Upload Button */}
        <TouchableOpacity
          style={[styles.uploadButton, { width: imageSize, height: imageSize }]}
          onPress={onUploadPress}
        >
          <Icon name="upload" size={28} color="#666" />
          <Text style={styles.uploadText}>Upload</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  previewRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  imageWrapper: {
    position: 'relative',
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    borderRadius: 10,
    resizeMode: 'cover',
  },
  deleteIcon: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'white',
    borderRadius: 50,
  },
  uploadButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#aaa',
    borderRadius: 10,
  },
  uploadText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
