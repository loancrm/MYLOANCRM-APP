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

export function usePropriterCibil(data:any,leadData:any,refresh:any) {
    const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Cibil Data Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])

const validationSchema = Yup.object().shape({
  pan: Yup.string()
    .trim()
    .matches(
      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
      'Invalid PAN format (e.g., ABCDE1234F)'
    ),
  aadhaar: Yup.string()
    .trim()
    .matches(/^\d{12}$/, 'Aadhaar number must be 12 digits'),
  coApplicantCibil: Yup.array()
    .of(
      Yup.object().shape({
        aadharNumber: Yup.string()
    .trim()
    .matches(/^\d{12}$/, 'Aadhaar number must be 12 digits'),
        name: Yup.string()
          .trim(),
        cibilScore: Yup.number()
          .typeError('CIBIL score must be a number')
          
          .min(300, 'CIBIL score cannot be less than 300')
          .max(900, 'CIBIL score cannot exceed 900'),
        panNumber: Yup.string()
          .trim()
          .matches(
            /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
            'Invalid PAN format for co-applicant'
          )

      })
    )
});

const defaultValues = useMemo(() => {
  if (data) {
    // Base return data with applicant fields
    const returnData: any = {
      applicantName: data.applicantName || '',
      pan: data.pan || '',
      aadhaar: data.aadhaar?.toString() || '',
      email: data.email || '',
      cibilScore: data.cibilScore || '',
    };

    let coApplicantCibil: any[] = [];
    // Initialize selectedFiles object with default empty arrays for the keys
    const selectedFiles: any = {
      coApplicantCibilReport: [{ filesData: [], links: [], uploadedFiles: [] }],
      cibilReport: { filesData: [], links: [], uploadedFiles: [] },
    };

    // Process coApplicantCibil if available and not empty array
    if (data.coApplicantCibil && data.coApplicantCibil.length > 0) {
      coApplicantCibil = [];
      // Clear initial empty object before pushing new data
      selectedFiles.coApplicantCibilReport = [];

      data.coApplicantCibil.forEach((statement: any) => {
        // Push each statement to coApplicantCibil array
        coApplicantCibil.push(statement);

        // Push corresponding file details to selectedFiles.coApplicantCibilReport
        selectedFiles.coApplicantCibilReport.push({
          filesData: [],
          links: [],
          uploadedFiles: statement.coApplicantCibilReport || [],
        });
      });
    } else {
      // Default empty coApplicantCibil array with one empty object
      coApplicantCibil = [
        {
          name: '',
          panNumber: '',
          aadharNumber: '',
          mobileNumber: '',
          cibilScore: '',
          coApplicantCibilReport: [],
        },
      ];
    }

    // Handle cibilReport files if present inside data
    if (data.cibilReport) {
      selectedFiles.cibilReport.uploadedFiles = data.cibilReport;
    }

    return {
      ...returnData,
      coApplicantCibil,
      selectedFiles,
    };
  }

  // Default return (no data case)
  return {
    applicantName: '',
    pan: '',
    aadhaar: '',
    email: '',
    cibilScore: '',
    coApplicantCibil: [
      {
        name: '',
        panNumber: '',
        aadharNumber: '',
        mobileNumber: '',
        cibilScore: '',
        coApplicantCibilReport: [],
      },
    ],
    selectedFiles: {
      coApplicantCibilReport: [{ filesData: [], links: [], uploadedFiles: [] }],
      cibilReport: { filesData: [], links: [], uploadedFiles: [] },
    },
  };
}, [data]);


    
     const formik:any = useFormik({
        initialValues:defaultValues,
        validationSchema,
        onSubmit:(values:any) => {
            saveCibilSection()
        } 
     })
console.log('formikerrors',formik?.values);

    const  saveCibilSection = () => {

        let coApplicantCibil:any = formik?.values?.coApplicantCibil
        let selectedFiles:any = formik?.values?.selectedFiles

    for (let index = 0; index < coApplicantCibil.length; index++) {
      coApplicantCibil[index]['coApplicantCibilReport'] = [];

      if (
        selectedFiles['coApplicantCibilReport'][index] &&
        selectedFiles['coApplicantCibilReport'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          selectedFiles['coApplicantCibilReport'][index]['links'].length;
          i++
        ) {
          coApplicantCibil[index]['coApplicantCibilReport'].push(
            selectedFiles['coApplicantCibilReport'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['coApplicantCibilReport'][index]['uploadedFiles']
            .length;
          i++
        ) {
          coApplicantCibil[index]['coApplicantCibilReport'].push(
            selectedFiles['coApplicantCibilReport'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
    }
    let formData:any = {
      applicantName: formik?.values?.applicantName,
      pan: formik?.values?.name,
      aadhaar: formik?.values?.aadhaar,
      email: formik?.values?.email,
      cibilScore: formik?.values?.cibilScore,
      coApplicantCibil: formik?.values?.coApplicantCibil,
    };
    formData['cibilReport'] = [];
    if (
      selectedFiles['cibilReport'] &&
      selectedFiles['cibilReport']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['cibilReport']['links'].length;
        i++
      ) {
        formData['cibilReport'].push(
          selectedFiles['cibilReport']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['cibilReport']['uploadedFiles'].length;
        i++
      ) {
        formData['cibilReport'].push(
          selectedFiles['cibilReport']['uploadedFiles'][i]
        );
      }
    }


      dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
       

    // loading = true;
    // leadsService.addLeadDocuments(leadId, formData).subscribe(
    //   (data: any) => {
    //     loading = false;
    //     toastService.showSuccess('Cibil Data Saved Successfully');
    //     getLeadDocumentsById(leadId);
    //   },
    //   (error) => {
    //     loading = false;
    //     toastService.showError(error);
    //   }
    // );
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


  return {formik,selectFiles}
}