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
import * as Yup from 'yup';

export function useKycProprietorship(data:any,leadData:any,refresh:any) {

const dispatch = useAppDispatch()
const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)

const [loading,setlLoading] = useState(false)

useEffect(() => {

    if (kycLeadsUpdate?.result) {
      dispatch(showSnackbar({message:'Submiting kyc ...!',type:'success'}))
      dispatch(clearFilesUpload())
      refresh()

    }

    if (kycLeadsUpdateError) {
       dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
     
    }


},[kycLeadsUpdate,kycLeadsUpdateError])

const validationSchema = Yup.object().shape({
  pan: Yup.string()
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, 'Invalid PAN format')
    .required('PAN is required'),

  aadhaar: Yup.string()
    .matches(/^[2-9]{1}[0-9]{11}$/, 'Invalid Aadhaar format')
    .required('Aadhaar is required'),
});






    const deafultValues = useMemo(() => {

        return {
             applicantName: data?.applicantName || '',
      pan: data?.pan || '',
      aadhaar: data?.aadhaar?.toString() || '',
      coApplicantName: data?.coApplicantName ||'',
      applicantRelation: data?.applicantRelation || '',
      kycOtherDocuments:[
    {
      name: '',
      kycOtherDocuments: [],
    },
  ],
   coApplicantOtherDocuments:[
    {
      name: '',
      coApplicantOtherDocuments: [],
    },
  ],
      selectedFiles:{
         panCard: { filesData: [], links: [], uploadedFiles: [] },
         aadharCard: { filesData: [], links: [], uploadedFiles: [] },
   applicantPhoto: { filesData: [], links: [], uploadedFiles: [] },
     voterId: { filesData: [], links: [], uploadedFiles: [] },
    coApplicantPhoto: { filesData: [], links: [], uploadedFiles: [] },
     coApplicantPan: { filesData: [], links: [], uploadedFiles: [] },
  coApplicantAadhaar: { filesData: [], links: [], uploadedFiles: [] },
     coApplicantVoterId: { filesData: [], links: [], uploadedFiles: [] },
   kycOtherDocuments: [{ filesData: [], links: [], uploadedFiles: [] }],
     coApplicantOtherDocuments: [
      { filesData: [], links: [], uploadedFiles: [] },
    ],
      }    
        }

    },[data])
    console.log('kychook');
    

    const formik = useFormik({
        initialValues:deafultValues,
        validationSchema,
        onSubmit:(values:any) => {
            saveKycsSection()
        }
    })

      const saveKycsSection = () => {
    let formData:any = {
      applicantName: formik?.values?.applicantName,
      pan: formik?.values?.pan,
      aadhaar: formik?.values?.aadhaar,
      coApplicantName: formik?.values?.coApplicantName,
      applicantRelation: formik?.values?.applicantRelation,
    };
    formData['panCard'] = [];
    if (
      formik?.values?.selectedFiles['panCard'] &&
      formik?.values?.selectedFiles['panCard']['links']
    ) {
      for (let i = 0; i < formik?.values?.selectedFiles['panCard']['links'].length; i++) {
        formData['panCard'].push(formik?.values?.selectedFiles['panCard']['links'][i]);
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['panCard']['uploadedFiles'].length;
        i++
      ) {
        formData['panCard'].push(
          formik?.values?.selectedFiles['panCard']['uploadedFiles'][i]
        );
      }
    }
    formData['aadharCard'] = [];
    if (
      formik?.values?.selectedFiles['aadharCard'] &&
      formik?.values?.selectedFiles['aadharCard']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['aadharCard']['links'].length;
        i++
      ) {
        formData['aadharCard'].push(
          formik?.values?.selectedFiles['aadharCard']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['aadharCard']['uploadedFiles'].length;
        i++
      ) {
        formData['aadharCard'].push(
          formik?.values?.selectedFiles['aadharCard']['uploadedFiles'][i]
        );
      }
    }
    formData['applicantPhoto'] = [];
    if (
      formik?.values?.selectedFiles['applicantPhoto'] &&
      formik?.values?.selectedFiles['applicantPhoto']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['applicantPhoto']['links'].length;
        i++
      ) {
        formData['applicantPhoto'].push(
          formik?.values?.selectedFiles['applicantPhoto']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['applicantPhoto']['uploadedFiles'].length;
        i++
      ) {
        formData['applicantPhoto'].push(
          formik?.values?.selectedFiles['applicantPhoto']['uploadedFiles'][i]
        );
      }
    }
    formData['voterId'] = [];
    if (
      formik?.values?.selectedFiles['voterId'] &&
      formik?.values?.selectedFiles['voterId']['links']
    ) {
      for (let i = 0; i < formik?.values?.selectedFiles['voterId']['links'].length; i++) {
        formData['voterId'].push(formik?.values?.selectedFiles['voterId']['links'][i]);
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['voterId']['uploadedFiles'].length;
        i++
      ) {
        formData['voterId'].push(
          formik?.values?.selectedFiles['voterId']['uploadedFiles'][i]
        );
      }
    }
    formData['coApplicantPhoto'] = [];
    if (
      formik?.values?.selectedFiles['coApplicantPhoto'] &&
      formik?.values?.selectedFiles['coApplicantPhoto']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantPhoto']['links'].length;
        i++
      ) {
        formData['coApplicantPhoto'].push(
          formik?.values?.selectedFiles['coApplicantPhoto']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantPhoto']['uploadedFiles'].length;
        i++
      ) {
        formData['coApplicantPhoto'].push(
          formik?.values?.selectedFiles['coApplicantPhoto']['uploadedFiles'][i]
        );
      }
    }
    formData['coApplicantPan'] = [];
    if (
      formik?.values?.selectedFiles['coApplicantPan'] &&
      formik?.values?.selectedFiles['coApplicantPan']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantPan']['links'].length;
        i++
      ) {
        formData['coApplicantPan'].push(
          formik?.values?.selectedFiles['coApplicantPan']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantPan']['uploadedFiles'].length;
        i++
      ) {
        formData['coApplicantPan'].push(
          formik?.values?.selectedFiles['coApplicantPan']['uploadedFiles'][i]
        );
      }
    }
    formData['coApplicantAadhaar'] = [];
    if (
      formik?.values?.selectedFiles['coApplicantAadhaar'] &&
      formik?.values?.selectedFiles['coApplicantAadhaar']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantAadhaar']['links'].length;
        i++
      ) {
        formData['coApplicantAadhaar'].push(
          formik?.values?.selectedFiles['coApplicantAadhaar']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantAadhaar']['uploadedFiles'].length;
        i++
      ) {
        formData['coApplicantAadhaar'].push(
          formik?.values?.selectedFiles['coApplicantAadhaar']['uploadedFiles'][i]
        );
      }
    }
    formData['coApplicantVoterId'] = [];
    if (
      formik?.values?.selectedFiles['coApplicantVoterId'] &&
      formik?.values?.selectedFiles['coApplicantVoterId']['links']
    ) {
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantVoterId']['links'].length;
        i++
      ) {
        formData['coApplicantVoterId'].push(
          formik?.values?.selectedFiles['coApplicantVoterId']['links'][i]
        );
      }
      for (
        let i = 0;
        i < formik?.values?.selectedFiles['coApplicantVoterId']['uploadedFiles'].length;
        i++
      ) {
        formData['coApplicantVoterId'].push(
          formik?.values?.selectedFiles['coApplicantVoterId']['uploadedFiles'][i]
        );
      }
    }
    let kycOtherDocuments:any = formik?.values?.kycOtherDocuments
      
    for (let index = 0; index < formik?.values?.kycOtherDocuments.length; index++) {
      kycOtherDocuments[index]['kycOtherDocuments'] = [];
      if (
        formik?.values?.selectedFiles['kycOtherDocuments'][index] &&
        formik?.values?.selectedFiles['kycOtherDocuments'][index]['links']
      ) {
        for (
          let i = 0;
          i < formik?.values?.selectedFiles['kycOtherDocuments'][index]['links'].length;
          i++
        ) {
          kycOtherDocuments[index]['kycOtherDocuments'].push(
            formik?.values?.selectedFiles['kycOtherDocuments'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          formik?.values?.selectedFiles['kycOtherDocuments'][index]['uploadedFiles']
            .length;
          i++
        ) {
          kycOtherDocuments[index]['kycOtherDocuments'].push(
            formik?.values?.selectedFiles['kycOtherDocuments'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    formData['kycOtherDocuments'] = kycOtherDocuments;
    let coApplicantOtherDocuments = formik?.values?.coApplicantOtherDocuments
    for (
      let index = 0;
      index < formik?.values?.coApplicantOtherDocuments.length;
      index++
    ) {
      coApplicantOtherDocuments[index]['coApplicantOtherDocuments'] = [];
      if (
        formik?.values?.selectedFiles['coApplicantOtherDocuments'][index] &&
        formik?.values?.selectedFiles['coApplicantOtherDocuments'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          formik?.values?.selectedFiles['coApplicantOtherDocuments'][index]['links']
            .length;
          i++
        ) {
          coApplicantOtherDocuments[index][
            'coApplicantOtherDocuments'
          ].push(
            formik?.values?.selectedFiles['coApplicantOtherDocuments'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          formik?.values?.selectedFiles['coApplicantOtherDocuments'][index][
            'uploadedFiles'
          ].length;
          i++
        ) {
          coApplicantOtherDocuments[index][
            'coApplicantOtherDocuments'
          ].push(
            formik?.values?.selectedFiles['coApplicantOtherDocuments'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
    }
    formData['coApplicantOtherDocuments'] = coApplicantOtherDocuments;

    console.log('myformdata',formData);
    

    // setlLoading(true)
    dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
    // .then((action:any) => {
    //   setlLoading(false)
    //   const payload = action.payload

    //   if (payload) {
    //     dispatch(showSnackbar({message:`Kyc's Saved Successfully`,type:'success'}))
    //   }
    // })
    // .catch((error:any) => {
    //    setlLoading(false)
    //    dispatch(showSnackbar({message:`An Error occured`,type:'error'}))
    // })

   
  }


  

 



    function addcoApplicantOtherDocumentsRow() {
    let data = {
      name: '',
      coApplicantOtherDocuments: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };

    let coApplicantOtherDocuments = formik?.values?.coApplicantOtherDocuments
    let coApplicantOtherDocumentsSelected = formik?.values?.selectedFiles?.coApplicantOtherDocuments



    coApplicantOtherDocuments.push(data);
    coApplicantOtherDocumentsSelected.push(fileData);

    formik?.setFieldValue('coApplicantOtherDocuments',coApplicantOtherDocuments)
    formik?.setFieldValue('selectedFiles.coApplicantOtherDocuments',coApplicantOtherDocumentsSelected)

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

const [dirty,setDirty] = useState(false)

return {formik,selectFiles,loading,addcoApplicantOtherDocumentsRow,saveKycsSection,dirty,setDirty}

}