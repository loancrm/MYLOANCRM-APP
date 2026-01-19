import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import { showSnackbar } from "../features/snackBar/slice";
import { useAppDispatch } from "../hooks/hook";
import { extractDataFromPdf } from "./extractDataFromPdf";
import { parseingDate } from "./parseDate";

export async function UploadFilesAll(formik:any,leadData:any,fileType:any,accTypes:any, index?:any) {
    const dispatch = useAppDispatch()
    const [lLoading,setlLoading] = useState(false)

    const result:any = await DocumentPicker.getDocumentAsync({
            multiple: true,
            copyToCacheDirectory: true,
            type: accTypes,
          });
    
    
          let selectedFiles:any = formik?.values?.selectedFiles
    
          // if (index !== null && index !== undefined ) {
          //     selectedFiles[fileType][index].filesData.push(...result);
          //   } else {
          //     if (!selectedFiles[fileType]) {
          //       selectedFiles[fileType] = { filesData: [], uploadedFiles: [], links: [] };
          //     }
          //     selectedFiles[fileType].filesData.push(...result);
          //   }
            
          //   console.log('selectedfiles');
            
          //   console.log(selectedFiles);
            
    
    
          let data = {
          acceptableTypes: accTypes,
          files:
            index || index == 0
              ? selectedFiles[fileType][index]['filesData']
              : selectedFiles[fileType]['filesData'],
          uploadedFiles:
            index || index == 0
              ? selectedFiles[fileType][index]['uploadedFiles']
              : selectedFiles[fileType]['uploadedFiles'],
        };
    
    
          let uploadedFiles = []
          let previouslyUploadedFiles = []
          let acceptableTypes = accTypes
    
          previouslyUploadedFiles = data.uploadedFiles
    
          uploadedFiles.push(...data.files)
    
    
          
          for (let file of result?.assets) {
            uploadedFiles.push(file)
          }
    
         await saveFiles(uploadedFiles,fileType,index)


      
async function saveFiles(files:any,fileType:any,index?:any) {
      setlLoading(true)
      if (files && files.length > 0) {
          const formData = new FormData();
          for (let file of files) {
            if (file && !file['fileuploaded']) {
              formData.append('files', {...file,uri: file.uri,
        name: file.name,
        type: file.mimeType});
              console.log('thisfile',file);
              
               if (fileType == 'gstDetails') { 
                  if (file.type === 'application/pdf') {
                    const data = await  extractDataFromPdf(file)
                     console.log('📄 Extracted PDF Data:', data);
                     const parsedDate = parseingDate(data.filingDate); 
                    let gstDetails = formik?.values?.gstDetails
                        
                        if (index || index === 0) { 
                          gstDetails[index] = {
                            ...gstDetails[index],
                            operatingState: data.operatingState || '',
                            year: data.year,
                            month: data.month,
                            filingPeriod: parsedDate,  
                            gst3BSale: data.totalTaxableValue || '',
                          }

                        }
                        else {
                          gstDetails[0] = {
                            ...gstDetails[0],
                            operatingState: data.operatingState || '',
                            year: data.year,
                            month: data.month,
                            filingPeriod: parsedDate,  
                            gst3BSale: data.totalTaxableValue || '',
                          }
                        }
                       
                          dispatch(showSnackbar({message:'PDF Data Extracted & Filled',type:'success'}))

                  }

               }
            }
            const accountId = leadData?.accountId

        
            
         const response =   await uploadedFilesData(formData,leadData?.leadId,fileType,leadData?.accountId,dispatch)

         let selectedFiles = formik?.values?.selectedFiles
            
          if (response && response['links'] && response['links'].length > 0) {
            for (let i = 0; i < response['links'].length; i++) {
              index || index == 0
                ? selectedFiles[fileType][index]['links'].push(
                  response['links'][i]
                )
                : selectedFiles[fileType]['links'].push(
                  response['links'][i]
                );
            }
            for (let i = 0; i < files.length; i++) {
              files[i]['fileuploaded'] = true;
              index || index == 0
                ? selectedFiles[fileType][index]['filesData'].push(
                  files[i]
                )
                : selectedFiles[fileType]['filesData'].push(files[i]);
            }

            formik.setFieldValue('selectedFiles',selectedFiles)
            formik.setFieldTouched('selectedFiles',true)
            dispatch(showSnackbar({message:'Files Uploaded Successfully',type:'success'}));
          }
          else {
            dispatch(showSnackbar({message:'AnErrroroccured',type:'error'}))
          }

         

          }
       }


    }
}

   


  async function uploadedFilesData(data: any, leadId: any, type: any, accountId: any,dispatch:any) {
  const url = `https://files.loancrm.org/files?type=${type ? type : 'default'}&leadId=${leadId}&accountId=${accountId}`;

  try {
    const tokenv = await AsyncStorage.getItem('token');
  

    // Ensure data is FormData
    if (!(data instanceof FormData)) {
      throw new Error('Data should be a FormData instance for multipart upload');
    }

    const res = await axios.post(url, data, {
      headers: {
        Authorization: `Bearer ${tokenv}`,
        "Content-Type": "multipart/form-data",
      },
    });


    return res.data;
  } catch (error) {
    dispatch(showSnackbar({message:'upload error ',type:'error'}))
    console.error('Upload failed', error);
    throw error;
  }
}    