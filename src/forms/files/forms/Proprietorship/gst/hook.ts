import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { parseBackendDate } from "@/src/utills/dateParser";
import { extractDataFromPdf } from "@/src/utills/extractDataFromPdf";
import { parseingDate } from "@/src/utills/parseDate";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";

export function useGstPropriterShip(data:any,leadData:any,refresh:any) {
const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        const [dirty,setDirty] = useState(false)
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'GST Details Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])

    const deafultValues = useMemo(() => {
      console.log('setting data');
      
        if (data) {

            let gstDetails:any = []
            let selectedFiles ={ 
        gstDetails: [{ filesData: [], links: [], uploadedFiles: [] }],
    
    }
    let totalGSTR3Bscale = 0;
         

            if (
      data.gstDetails &&
      data.gstDetails.length > 0
    ) {
      gstDetails = [];
      selectedFiles['gstDetails'] = [];
      data.gstDetails.forEach((gst:any, index:any) => {

        const lData = {
          ...gst, 
          filingPeriod:parseBackendDate(gst.filingPeriod)
        }

        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: gst['gstDetails'],
        };
        selectedFiles['gstDetails'].push(fileData);
        gstDetails.push(lData);
      });
    }


    return {
        gstDetails:gstDetails?.length > 0 ?  gstDetails : [
    {
      operatingState: '',
      year: '',
      month: '',
      filingPeriod: '',
      gst3BSale: '',
      gst3BSaleAttachment: [],
    },
   
  ] ,
        selectedFiles:Object.keys(selectedFiles)?.length > 0 ? selectedFiles :{
        gstDetails: [{ filesData: [], links: [], uploadedFiles: [] }],
    
    } ,
        totalGSTR3Bscale
    }

        }


        return {
            totalGSTR3Bscale:0,
             gstDetails: [
    {
      operatingState: '',
      year: '',
      month: '',
      filingPeriod: '',
      gst3BSale: '',
      gst3BSaleAttachment: [],
    },
   
  ],
   selectedFiles:{
        gstDetails: [{ filesData: [], links: [], uploadedFiles: [] }],
    
    }
        }

    },[])


    const formik:any = useFormik({
        initialValues:deafultValues,
        onSubmit:(values:any) => {
saveGstDetails()
        }
    })

    useEffect(() => {
      calculateTotalGSTR3BSale()
    },[formik?.values?.gstDetails])

    const addGstDetailsRow =() => {
    let data = {
      operatingState: '',
      year: '',
      month: '',
      filingPeriod: '',
      gst3BSale: '',
      gst3BSaleAttachment: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };
   
    let gstDetails = formik?.values?.gstDetails
    let selectedFiles = formik?.values?.selectedFiles
    gstDetails.push(data);
    selectedFiles.gstDetails.push(fileData);

    formik?.setFieldValue('gstDetails',gstDetails)
    formik?.setFieldValue('selectedFiles',selectedFiles)

  }

  const calculateTotalGSTR3BSale = () => {

    
    let totalGSTR3Bscale = 0;
    let gstDetails = formik?.values?.gstDetails
    
    for (const gst of gstDetails) {
      if (gst['gst3BSale']) {
        totalGSTR3Bscale += parseFloat(gst['gst3BSale']);
      }
    }

    formik?.setFieldValue('totalGSTR3Bscale',totalGSTR3Bscale)

  }


   const deleteGstDetailsRow = (index:any) => {

    let gstDetails = formik?.values?.gstDetails
    let selectedFiles = formik?.values?.selectedFiles

    gstDetails.splice(index, 1);
    if (
      selectedFiles['gstDetails'] &&
      selectedFiles['gstDetails'][index]
    ) {
      selectedFiles['gstDetails'].splice(index, 1);
    }
    calculateTotalGSTR3BSale();
  }

    const saveGstDetails = () => {

        let gstDetails = formik?.values?.gstDetails
        let selectedFiles = formik?.values?.selectedFiles

    for (let index = 0; index < gstDetails.length; index++) {
      gstDetails[index]['filingPeriod'] = moment(
        gstDetails[index]['filingPeriod']
      ).format('MM/DD/YYYY');

      gstDetails[index]['gstDetails'] = [];
      if (
        selectedFiles['gstDetails'][index] &&
        selectedFiles['gstDetails'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['gstDetails'][index]['links'].length;
          i++
        ) {
          gstDetails[index]['gstDetails'].push(
            selectedFiles['gstDetails'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i < selectedFiles['gstDetails'][index]['uploadedFiles'].length;
          i++
        ) {
          gstDetails[index]['gstDetails'].push(
            selectedFiles['gstDetails'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    let formData = {
      gstDetails: gstDetails,
    };
    console.log(formData);
     dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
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


return {formik,selectFiles,handleDelete,loading,addGstDetailsRow,deleteGstDetailsRow,calculateTotalGSTR3BSale,dirty,setDirty}

}