import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as DocumentPicker from 'expo-document-picker';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../features/snackBar/slice';
import { extractDataFromPdf } from '../utills/extractDataFromPdf';
import { parseingDate } from '../utills/parseDate';
import { ensureHttps } from './ensureHttps';
import UploadImagePreview from './uploadImagePreview';

interface FileUploadFieldProps {
  label: string;
  formik: any;
  fileKey: string;
  index?: any;
  leadData?: any;
  accTypes?: any;
  setDirty?:any; 
}

const FileUploadFieldModified: React.FC<FileUploadFieldProps> = ({
  label,
  formik,
  fileKey,
  index,
  leadData,
  accTypes,
  setDirty
}) => {
  const [uploading, setUploading] = useState(false);
  const [previewUris,setpreviewUris] = useState<any[]>([])
  const dispatch = useDispatch();

   useEffect(() => {
    const selectedFiles = formik?.values?.selectedFiles
    const fileSection =  index || index === 0
      ? selectedFiles[fileKey][index || 0]
      : selectedFiles[fileKey];


  const uploadedFiles =  fileSection?.uploadedFiles?.filter((x:any) => !x?.fileuploaded) || []

  
  const links = fileSection?.links || []

  const uris =   [...uploadedFiles?.map((x:any) => ensureHttps(x)),...links?.map((x:any) => ensureHttps(x))]

  setpreviewUris(uris)

  },[formik?.values?.selectedFiles,index])


  const selectedFiles =useMemo(() => {
 return   formik?.values?.selectedFiles
  }
    ,[formik?.values?.selectedFiles]) ;

    console.log('selectedFiles',selectedFiles?.partnerpanCard?.map((x:any) => x?.uploadedFiles));
    

  const fileSection = useMemo(() => {
    return  index || index === 0
      ? selectedFiles[fileKey][index || 0]
      : selectedFiles[fileKey];
  },[selectedFiles,index])

  console.log('fisection',fileSection);
  
  

  const uploadedFiles = useMemo(() => {
    return fileSection?.uploadedFiles?.filter((x:any) => !x?.fileuploaded) || []
  },[fileSection,selectedFiles])
  
  const links = useMemo(() => {
    return fileSection?.links || []
  },[fileSection?.links,selectedFiles])
  


  
  
  
console.log('liveurl',previewUris);

  

  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: true,
        copyToCacheDirectory: true,
        type: accTypes,
      });

      if (result.canceled) return;

      setUploading(true);

      let uploadedFilesLocal: any[] = [];
      for (let file of result.assets) {
        uploadedFilesLocal.push(file);
      }

     // fileSection.uploadedFiles.push(...uploadedFilesLocal);
      formik.setFieldValue('selectedFiles', selectedFiles);

      const formData: any = new FormData();

      for (let file of uploadedFilesLocal) {
        if (file && !file['fileuploaded']) {
          formData.append('files', {
            uri: file.uri,
            name: file.name,
            type: file.mimeType,
          });

          if (fileKey === 'gstDetails' && file.type === 'application/pdf') {
            const data = await extractDataFromPdf(file);
            const parsedDate = parseingDate(data.filingDate);
            let gstDetails = formik?.values?.gstDetails;
            if (index || index === 0) {
              gstDetails[index] = {
                ...gstDetails[index],
                operatingState: data.operatingState || '',
                year: data.year,
                month: data.month,
                filingPeriod: parsedDate,
                gst3BSale: data.totalTaxableValue || '',
              };
            } else {
              gstDetails[0] = {
                ...gstDetails[0],
                operatingState: data.operatingState || '',
                year: data.year,
                month: data.month,
                filingPeriod: parsedDate,
                gst3BSale: data.totalTaxableValue || '',
              };
            }
            dispatch(showSnackbar({ message: 'PDF Data Extracted & Filled', type: 'success' }));
          }
        }
      }

      const response = await uploadFilesData(
        formData,
        leadData?.leadId,
        fileKey,
        leadData?.accountId,
      );

      console.log('responseData',response);
      

      if (response && response['links'] && response['links']?.length > 0) {
        fileSection.links.push(...response['links']);

        // fileSection.uploadedFiles?.filter((x:any) => x?.length > 0)

        for (let file of uploadedFilesLocal) {
          file.fileuploaded = true;


        }

        const linksArray = response['links']
        console.log('linksArray',linksArray);
        
        setpreviewUris([...previewUris,...linksArray])

        // remove the files 




        formik.setFieldValue('selectedFiles', selectedFiles);
        formik.setTouched({ ...formik.touched, selectedFiles: true });
        setDirty?.(true)
        dispatch(showSnackbar({ message: 'Files Uploaded Successfully', type: 'success' }));
      } else {
        dispatch(showSnackbar({ message: 'Upload failed', type: 'error' }));
      }
    } catch (err: any) {
      console.log('Upload Error:', err?.message);
      dispatch(showSnackbar({ message: 'Upload error', type: 'error' }));
    } finally {
      setUploading(false);
    }
  };

  async function uploadFilesData(data: any, leadId: any, type: any, accountId: any) {
    const url = `https://files.loancrm.org/files?type=${type || 'default'}&leadId=${leadId}&accountId=${accountId}`;
    try {
      const tokenv = await AsyncStorage.getItem('token');
      if (!(data instanceof FormData)) throw new Error('Data must be FormData');

      const res = await axios.post(url, data, {
        headers: {
          Authorization: `Bearer ${tokenv}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    } catch (error) {
      console.error('Upload failed', error);
      throw error;
    }
  }

  // placeholder for delete functionality (you’ll implement this)
  const handleDeleteImage = (uri: string) => {
    try {
    console.log('Delete clicked for:', uri);
    let selectedFiles:any = formik?.values?.selectedFiles
    if (index || index == 0) {
     const filterLinks =  selectedFiles[fileKey][index]?.links?.filter((x:any) => ensureHttps(x) !== uri)
     const filterUploadedLinks =  selectedFiles[fileKey][index]?.uploadedFiles?.filter((x:any) => ensureHttps(x) !== uri)
      console.log('filterLinks',filterLinks);
      console.log('filterUploadedLinks',filterUploadedLinks);
      
      
      selectedFiles[fileKey][index].links = filterLinks
      selectedFiles[fileKey][index].uploadedFiles = filterUploadedLinks


    }
    else {
const filterLinks =  selectedFiles[fileKey]?.links?.filter((x:any) => ensureHttps(x) !== uri)
     const filterUploadedLinks =  selectedFiles[fileKey]?.uploadedFiles?.filter((x:any) => ensureHttps(x) !== uri)

      selectedFiles[fileKey].links = filterLinks
      selectedFiles[fileKey].uploadedFiles = filterUploadedLinks

    }

     formik.setFieldValue('selectedFiles', selectedFiles);
        formik.setTouched({ ...formik.touched, selectedFiles: true });
        setDirty?.(true)


        const uris = previewUris?.filter((x:any) => ensureHttps(x) !== ensureHttps(uri))

        setpreviewUris(uris)
}
catch(err:any) {
  console.log('anerror');
  
  console.log(err);
  
}
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={[styles.uploadBox, uploading && { opacity: 0.7 }]}
        onPress={!uploading ? handleUpload : undefined}>
        {uploading ? (
          <ActivityIndicator size="small" color="#32BA46" />
        ) : (
          <Text style={styles.uploadText}>Select File</Text>
        )}
      </TouchableOpacity>

      {/* Preview Images */}
      {previewUris?.length > 0 && (
        <FlatList
          horizontal
          data={previewUris}
          keyExtractor={(item, idx) => idx.toString()}
          renderItem={({ item }) => (
            <UploadImagePreview 
            item={item}
            uploading={uploading}
            handleDeleteImage={handleDeleteImage}
            />

            // <View style={styles.imageWrapper}>
            //   <Image source={{ uri:item }} style={styles.previewImage} />

            //   {/* Delete Icon Overlay */}
            //   <TouchableOpacity
            //     style={styles.deleteIconContainer}
            //     onPress={() => handleDeleteImage(item)}>
            //     <Ionicons name="close-circle" size={22} color="#ff4444" />
            //   </TouchableOpacity>

            //   {/* Uploading Loader Overlay */}
            //   {uploading && (
            //     <View style={styles.loaderOverlay}>
            //       <ActivityIndicator color="#fff" size="small" />
            //     </View>
            //   )}
            // </View>
          )}
        />
      )}
    </View>
  );
};

export default FileUploadFieldModified;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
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
    height: 100,
    width: 100,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  imageWrapper: {
    marginTop: 10,
    marginRight: 10,
    position: 'relative',
  },
  deleteIconContainer: {
    position: 'absolute',
    top: 4,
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
});
