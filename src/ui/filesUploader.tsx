import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as DocumentPicker from 'expo-document-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../features/snackBar/slice';
import { extractDataFromPdf } from '../utills/extractDataFromPdf';
import { parseingDate } from '../utills/parseDate';


interface FileUploadFieldProps {
  label:string;
  formik: any;
  fileKey: string;
  index?: number;
  leadData?: any;
  accTypes?:any;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({ label,formik, fileKey, index, leadData,accTypes }) => {
  
    const [loading, setLoading] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const dispatch = useDispatch();
    console.log('fileuploadcompoent');
    
  const uploadedFiles = async (data: any, leadId: any, type: any, accountId: any) => {
    const url = `https://files.loancrm.org/files?type=${type || 'default'}&leadId=${leadId}&accountId=${accountId}`;
    
    console.log('uploadurl');
    console.log(url);
    console.log('uploadingdata');
    console.log(data);
    
    
    try {
      const tokenv = await AsyncStorage.getItem('token');
      const res = await axios.post(url, data, {
        headers: {
          Authorization: `Bearer ${tokenv}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('uploadedresponse',res?.data);
      

      return res.data;
    } catch (error: any) {
      dispatch(showSnackbar({ message: 'Upload error', type: 'error' }));
      console.error('Upload failed', error?.message);
    }
  };

  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
         multiple: true,
        copyToCacheDirectory: true,
        type: accTypes,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      setLoading(true);

      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || 'application/octet-stream',
      } as any);

      const response = await uploadedFiles(formData, leadData?.leadId, fileKey, leadData?.accountId);

      if (response?.data?.url) {
        // ✅ Update Formik state
        const fileUrl = response.data.url;
        let selectedFiles = formik.values.selectedFiles || {};

        if (index !== undefined) {
          if (!Array.isArray(selectedFiles[fileKey])) {
            selectedFiles[fileKey] = [];
          }
          selectedFiles[fileKey][index] = {
            ...(selectedFiles[fileKey][index] || {}),
            uploadedFiles: [...(selectedFiles[fileKey][index]?.uploadedFiles || []), file],
            links: [...(selectedFiles[fileKey][index]?.links || []), fileUrl],
          };
        } else {
          selectedFiles[fileKey] = {
            ...(selectedFiles[fileKey] || {}),
            uploadedFiles: [...(selectedFiles[fileKey]?.uploadedFiles || []), file],
            links: [...(selectedFiles[fileKey]?.links || []), fileUrl],
          };
        }

        formik.setFieldValue('selectedFiles', selectedFiles);

        // ✅ Special logic for gstDetails PDFs
        if (fileKey === 'gstDetails' && file.mimeType === 'application/pdf') {
          const data = await extractDataFromPdf(file);
          const parsedDate = parseingDate(data.filingDate);
          let gstDetails = formik.values.gstDetails || [];

          const updateObj = {
            operatingState: data.operatingState || '',
            year: data.year,
            month: data.month,
            filingPeriod: parsedDate,
            gst3BSale: data.totalTaxableValue || '',
          };

          if (index !== undefined) {
            gstDetails[index] = { ...gstDetails[index], ...updateObj };
          } else {
            gstDetails[0] = { ...(gstDetails[0] || {}), ...updateObj };
          }

          formik.setFieldValue('gstDetails', gstDetails);
          dispatch(showSnackbar({ message: 'PDF Data Extracted & Filled', type: 'success' }));
        }

        // ✅ Preview only for images
        if (file.mimeType?.includes('image')) {
          setPreviewUri(file.uri);
        }

        dispatch(showSnackbar({ message: 'File Uploaded Successfully', type: 'success' }));
      }
    } catch (err: any) {
      console.error('Upload error:', err);
      dispatch(showSnackbar({ message: 'Upload failed', type: 'error' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text>
        {label}
      </Text>
      <TouchableOpacity style={styles.uploadBox} onPress={handleUpload}>
        {loading ? (
          <ActivityIndicator size="small" color="#32BA46" />
        ) : previewUri ? (
          <Image source={{ uri: previewUri }} style={styles.previewImage} />
        ) : (
          <Text style={styles.uploadText}>Upload File</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default FileUploadField;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  uploadBox: {
    height: 120,
    width: 120,
    borderWidth: 1,
    borderStyle: 'dotted',
    borderRadius: 8,
    borderColor: '#32BA46',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  uploadText: {
    color: '#32BA46',
    fontSize: 14,
    fontWeight: '500',
  },
  previewImage: {
    height: 110,
    width: 110,
    borderRadius: 6,
    resizeMode: 'cover',
  },
});
