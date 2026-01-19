import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { extractDataFromPdf } from "@/src/utills/extractDataFromPdf";
import { parseingDate } from "@/src/utills/parseDate";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";

export function usePropriterBusinessVintage(data:any,leadData:any,refresh:any) {
 const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Business Details Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])

    const deafultValues = useMemo(() => {

        

            if (data) {
                let selectedFiles ={
                gstCertificate: { filesData: [], links: [], uploadedFiles: [] },
                labourTradeLicense: { filesData: [], links: [], uploadedFiles: [] },
                vatTinTot: { filesData: [], links: [], uploadedFiles: [] },
                msmeUdyamCertificate: { filesData: [], links: [], uploadedFiles: [] },
            }


            if (data.gstCertificate) {
      selectedFiles['gstCertificate']['uploadedFiles'] =
        data.gstCertificate;
    }
    if (data.labourTradeLicense) {
      selectedFiles['labourTradeLicense']['uploadedFiles'] =
        data.labourTradeLicense;
    }
    if (data.vatTinTot) {
      selectedFiles['vatTinTot']['uploadedFiles'] =
        data.vatTinTot;
    }
    if (data.msmeUdyamCertificate) {
      selectedFiles['msmeUdyamCertificate']['uploadedFiles'] =
        data.msmeUdyamCertificate;
    }

    return {selectedFiles}

            }


        return {
            selectedFiles:{
                gstCertificate: { filesData: [], links: [], uploadedFiles: [] },
                labourTradeLicense: { filesData: [], links: [], uploadedFiles: [] },
                vatTinTot: { filesData: [], links: [], uploadedFiles: [] },
                msmeUdyamCertificate: { filesData: [], links: [], uploadedFiles: [] },
            }
        }
    },[data])

    const formik = useFormik({
        initialValues:deafultValues,
        onSubmit:(values:any) => {
saveBusinessDetails()
        }
    })

  const  saveBusinessDetails = () => {
    let formData: any = {};
    const fileTypes = [
      'gstCertificate',
      'labourTradeLicense',
      'vatTinTot',
      'msmeUdyamCertificate',
    ];
    let selectedFiles = formik?.values?.selectedFiles
    fileTypes.forEach((fileType) => {
      formData[fileType] = [];
      if (
        selectedFiles[fileType] &&
        selectedFiles[fileType]['links']
      ) {
        formData[fileType] = formData[fileType].concat(
          selectedFiles[fileType]['links']
        );
      }
      if (
        selectedFiles[fileType] &&
        selectedFiles[fileType]['uploadedFiles']
      ) {
        formData[fileType] = formData[fileType].concat(
          selectedFiles[fileType]['uploadedFiles']
        );
      }
    });
   
     dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
         


     
  }


  const selectFiles = async (fileType:any,accTypes:any, index?:any) => {

        console.log('selectedfilescalled');
        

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

      } 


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
                          console.log(gstDetails[0])
                          dispatch(showSnackbar({message:'PDF Data Extracted & Filled',type:'success'}))

                  }

               }
            }
            const accountId = leadData?.accountId

            console.log('form data',formData);
            
         const response =   await uploadedFiles(formData,leadData?.leadId,fileType,leadData?.accountId)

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


  async function uploadedFiles(data: any, leadId: any, type: any, accountId: any) {
  const url = `https://files.loancrm.org/files?type=${type ? type : 'default'}&leadId=${leadId}&accountId=${accountId}`;

  try {
    const tokenv = await AsyncStorage.getItem('token');
    console.log('submit data', data);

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

    console.log('uploaded response', res);
    return res.data;
  } catch (error) {
    dispatch(showSnackbar({message:'upload error ',type:'error'}))
    console.error('Upload failed', error);
    throw error;
  }
} 

  return {formik,selectFiles,loading}

}