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

export function useOtherDetailsPropriterShip(data:any,leadData:any,refresh:any) {
const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Other Attachments Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])
    const deafultValues = useMemo(() => {

      

        let selectedFiles = {
    residenceProof: { filesData: [], links: [], uploadedFiles: [] },
    otherAttachments: [{ filesData: [], links: [], uploadedFiles: [] }],
    
  }
   let otherAttachments:any = [];

  if (data?.residenceProof || data?.otherDocuments) {
      if (data.residenceProof) {
      selectedFiles['residenceProof']['uploadedFiles'] =
        data.residenceProof;
    }


        if (
      data.otherDocuments &&
      data.otherDocuments.length > 0
    ) {
     
      data.otherDocuments.forEach((statement:any, index:any) => {
        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['otherAttachments'],
        };
        selectedFiles['otherAttachments'].push(fileData);
        otherAttachments.push(statement);
      });
    }
  } 


  if (otherAttachments?.length > 0) {


    return {
        otherAttachments:otherAttachments?.length > 0 ? otherAttachments : [
    {
      name: '',
      otherAttachments: [],
    },
  ],
  selectedFiles:selectedFiles
    }
  }
   




    return {
          otherAttachments:[
    {
      name: '',
      otherAttachments: [],
    },
  ],
  selectedFiles:{
    residenceProof: { filesData: [], links: [], uploadedFiles: [] },
    otherAttachments: [{ filesData: [], links: [], uploadedFiles: [] }],
    
  }
    }


    },[data])


    const formik:any = useFormik({
        initialValues:deafultValues,
        onSubmit:(values:any) => {
saveOtherAttachments()
        }
    })


  const  saveOtherAttachments = () => {
    let formData:any = {};

    let selectedFiles = formik?.values?.selectedFiles
    let otherAttachments = formik?.values?.otherAttachments

    formData['residenceProof'] = [];
    if (
      selectedFiles['residenceProof'] &&
      selectedFiles['residenceProof']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['residenceProof']['links'].length;
        i++
      ) {
        formData['residenceProof'].push(
          selectedFiles['residenceProof']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['residenceProof']['uploadedFiles'].length;
        i++
      ) {
        formData['residenceProof'].push(
          selectedFiles['residenceProof']['uploadedFiles'][i]
        );
      }
    }
    for (let index = 0; index < otherAttachments.length; index++) {
      otherAttachments[index]['otherAttachments'] = [];
      if (
        selectedFiles['otherAttachments'][index] &&
        selectedFiles['otherAttachments'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['otherAttachments'][index]['links'].length;
          i++
        ) {
          otherAttachments[index]['otherAttachments'].push(
            selectedFiles['otherAttachments'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['otherAttachments'][index]['uploadedFiles'].length;
          i++
        ) {
          otherAttachments[index]['otherAttachments'].push(
            selectedFiles['otherAttachments'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    formData['otherDocuments'] = otherAttachments;

        dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
        
   
  }

   const addOtherAttachmentsRow = () => {

    let otherAttachments = formik?.values?.otherAttachments
    let selectedFiles = formik?.values?.selectedFiles

    let data = {
      name: '',
      otherAttachments: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };
    otherAttachments.push(data);
    selectedFiles.otherAttachments.push(fileData);

    formik?.setFieldValue('otherAttachments',otherAttachments)
    formik?.setFieldValue('selectedFiles',selectedFiles)

  }


    const  deleteOtherAttachmentsRow =(index:any) =>  {

        let otherAttachments = formik?.values?.otherAttachments
        let selectedFiles = formik?.values?.selectedFiles

    otherAttachments.splice(index, 1);
    if (
      selectedFiles['otherAttachments'] &&
      selectedFiles['otherAttachments'][index]
    ) {
      selectedFiles['otherAttachments'].splice(index, 1);
    }


    formik?.setFieldValue('otherAttachments',otherAttachments)

    formik?.setFieldValue('selectedFiles',selectedFiles)
  }

    const selectFiles = async (fileType:any,accTypes:any, index?:any) => {
  
          console.log('selectedfilescalled');
          try {
  
        const result:any = await DocumentPicker.getDocumentAsync({
          multiple: true,
          copyToCacheDirectory: true,
          type: accTypes,
        });
  
  
        let selectedFiles:any = formik?.values?.selectedFiles
  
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
  
        previouslyUploadedFiles = data.uploadedFiles || []
  
        const dataFiles = data.files || []
  
        uploadedFiles.push(...dataFiles)
  
  
        
        for (let file of result?.assets) {
          uploadedFiles.push(file)
        }
  
       await saveFiles(uploadedFiles,fileType,index)
  
      }
      catch(err:any) {
        console.log(err?.message);
        
      }
        } 
  
  
     async function saveFiles(files:any,fileType:any,index?:any) {
        setlLoading(true)
        try {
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
  
         let selectedFiles = formik?.values?.selectedFiles;
  
  console.log('selectedFiles', selectedFiles);
  console.log('fileType', fileType);
  console.log('responseLinks', response['links']);
  
  if (response && response['links'] && response['links'].length > 0) {
    
    // ✅ Ensure structure exists
    if (index || index === 0) {
      if (!selectedFiles[fileType][index].links) {
        selectedFiles[fileType][index].links = [];
      }
      if (!selectedFiles[fileType][index].filesData) {
        selectedFiles[fileType][index].filesData = [];
      }
    } else {
      if (!selectedFiles[fileType].links) {
        selectedFiles[fileType].links = [];
      }
      if (!selectedFiles[fileType].filesData) {
        selectedFiles[fileType].filesData = [];
      }
    }
  
    // ✅ Push links
    response['links'].forEach((link:any) => {
      index || index === 0
        ? selectedFiles[fileType][index].links.push(link)
        : selectedFiles[fileType].links.push(link);
    });
  
    // ✅ Push file data
    files.forEach((file:any) => {
      file.fileuploaded = true;
      index || index === 0
        ? selectedFiles[fileType][index].filesData.push(file)
        : selectedFiles[fileType].filesData.push(file);
    });
  
    formik.setFieldValue('selectedFiles', selectedFiles);
    formik.setFieldTouched('selectedFiles', true);
    dispatch(showSnackbar({ message: 'Files Uploaded Successfully', type: 'success' }));
            }
            else {
              dispatch(showSnackbar({message:'AnErrroroccured',type:'error'}))
            }
  
           
  
            }
         }
  
        }
        catch (err:any) {
          console.log(err?.message);
          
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
    } catch (error:any) {
      dispatch(showSnackbar({message:'upload error ',type:'error'}))
      console.error('Upload failed', error);
      console.log(error?.message);
      
    }
  }  


  const handleDelete = (key:any,  index:any) => {

    console.log('deletehandle');
    

          let selectedFiles: any = formik?.values?.selectedFiles;

          if (selectedFiles[key][index].links?.length > 0){

          selectedFiles[key][index].links = []
        }
        else if (selectedFiles[key][index].uploadedFiles?.length > 0) {
          selectedFiles[key][index].uploadedFiles = []
        }

          formik.setFieldValue("selectedFiles", selectedFiles);
          formik.setFieldTouched("selectedFiles", true);
        }
const [dirty,setDirty] = useState(false)
return {
    formik,selectFiles,addOtherAttachmentsRow,deleteOtherAttachmentsRow,handleDelete,dirty,setDirty
}

}