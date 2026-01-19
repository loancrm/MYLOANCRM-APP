import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import * as Yup from 'yup'

export function usePartnershipBv(data:any,leadData:any,refresh:any) {
       const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        const [dirty,setDirty] = useState(false)
        const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Partnership Business Details Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {

              console.log('error here');
              
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])
    
        const defaultValues = useMemo(() => {

                      let firmPanCard= [
    {
      firmPan: '',
      firmPanCard: [],
    },
  ];

  let selectedFiles= {
    firmPanCard: [{ filesData: [], links: [], uploadedFiles: [] }],
    
     firmRegistrationCertificate: {
      filesData: [],
      links: [],
      uploadedFiles: [],
    },
    partnershipDeed: { filesData: [], links: [], uploadedFiles: [] },
    llpCertificateofIncorporation: { filesData: [], links: [], uploadedFiles: [] },
    llpDeed: { filesData: [], links: [], uploadedFiles: [] },
     firmGstCertificate: { filesData: [], links: [], uploadedFiles: [] },
   firmmsmeUdyamCertificate: { filesData: [], links: [], uploadedFiles: [] },
    

  }


             if (
      data.firmPanCard &&
      data.firmPanCard.length > 0
    ) {
      firmPanCard = [];
      selectedFiles['firmPanCard'] = [];
      data.firmPanCard.forEach((statement:any, index:any) => {
        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['firmPanCard'],
        };
        selectedFiles['firmPanCard'].push(fileData);
        firmPanCard.push(statement);
      });
    }


    if (data.firmRegistrationCertificate) {
      selectedFiles['firmRegistrationCertificate']['uploadedFiles'] =
        data.firmRegistrationCertificate;
    }

     if (data.partnershipDeed) {
      selectedFiles['partnershipDeed']['uploadedFiles'] =
        data.partnershipDeed;
    }


     if (data.llpCertificateofIncorporation) {
      selectedFiles['llpCertificateofIncorporation']['uploadedFiles'] =
        data.llpCertificateofIncorporation;
    }
      if (data.llpDeed) {
      selectedFiles['llpDeed']['uploadedFiles'] =
        data.llpDeed;
    }

     if (data.firmGstCertificate) {
      selectedFiles['firmGstCertificate']['uploadedFiles'] =
        data.firmGstCertificate;
    }

     if (data.firmmsmeUdyamCertificate) {
      selectedFiles['firmmsmeUdyamCertificate']['uploadedFiles'] =
        data.firmmsmeUdyamCertificate;
    }


  

            return {
                firmPanCard,
                selectedFiles
            }
        },[data])

        const formik:any = useFormik({
             initialValues: defaultValues,
               validationSchema: Yup.object().shape({
                firmPanCard:Yup.array().of(
                        Yup.object().shape({
                             firmPan: Yup.string()
                                    .required("PAN number is required")
                                    .matches(
                                      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                                      "Invalid PAN number (format: AAAAA9999A)"
                                    ),
                        })
                )
               }),
  enableReinitialize: true,
            onSubmit:(values:any) => {
savePartnershipBusinessDetails()
            }
        })
        

        const  savePartnershipBusinessDetails = () => {
    let formData: any = {};
    let firmPanCard = formik?.values?.firmPanCard
    let selectedFiles = formik?.values?.selectedFiles
    

    for (let index = 0; index < firmPanCard.length; index++) {
      firmPanCard[index]['firmPanCard'] = [];
      if (
        selectedFiles['firmPanCard'][index] &&
        selectedFiles['firmPanCard'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['firmPanCard'][index]['links'].length;
          i++
        ) {
          firmPanCard[index]['firmPanCard'].push(
            selectedFiles['firmPanCard'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i < selectedFiles['firmPanCard'][index]['uploadedFiles'].length;
          i++
        ) {
          firmPanCard[index]['firmPanCard'].push(
            selectedFiles['firmPanCard'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    formData['firmPanCard'] = firmPanCard;
    formData['firmRegistrationCertificate'] = [];
    if (
      selectedFiles['firmRegistrationCertificate'] &&
      selectedFiles['firmRegistrationCertificate']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['firmRegistrationCertificate']['links'].length;
        i++
      ) {
        formData['firmRegistrationCertificate'].push(
          selectedFiles['firmRegistrationCertificate']['links'][i]
        );
      }
      for (
        let i = 0;
        i <
        selectedFiles['firmRegistrationCertificate']['uploadedFiles']
          .length;
        i++
      ) {
        formData['firmRegistrationCertificate'].push(
          selectedFiles['firmRegistrationCertificate']['uploadedFiles'][i]
        );
      }
    }
    formData['partnershipDeed'] = [];
    if (
      selectedFiles['partnershipDeed'] &&
      selectedFiles['partnershipDeed']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['partnershipDeed']['links'].length;
        i++
      ) {
        formData['partnershipDeed'].push(
          selectedFiles['partnershipDeed']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['partnershipDeed']['uploadedFiles'].length;
        i++
      ) {
        formData['partnershipDeed'].push(
          selectedFiles['partnershipDeed']['uploadedFiles'][i]
        );
      }
    }
    formData['llpCertificateofIncorporation'] = [];
    if (
      selectedFiles['llpCertificateofIncorporation'] &&
      selectedFiles['llpCertificateofIncorporation']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['llpCertificateofIncorporation']['links'].length;
        i++
      ) {
        formData['llpCertificateofIncorporation'].push(
          selectedFiles['llpCertificateofIncorporation']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['llpCertificateofIncorporation']['uploadedFiles'].length;
        i++
      ) {
        formData['llpCertificateofIncorporation'].push(
          selectedFiles['llpCertificateofIncorporation']['uploadedFiles'][i]
        );
      }
    }
    formData['llpDeed'] = [];
    if (
      selectedFiles['llpDeed'] &&
      selectedFiles['llpDeed']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['llpDeed']['links'].length;
        i++
      ) {
        formData['llpDeed'].push(
          selectedFiles['llpDeed']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['llpDeed']['uploadedFiles'].length;
        i++
      ) {
        formData['llpDeed'].push(
          selectedFiles['llpDeed']['uploadedFiles'][i]
        );
      }
    }
    formData['firmGstCertificate'] = [];
    if (
      selectedFiles['firmGstCertificate'] &&
      selectedFiles['firmGstCertificate']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['firmGstCertificate']['links'].length;
        i++
      ) {
        formData['firmGstCertificate'].push(
          selectedFiles['firmGstCertificate']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['firmGstCertificate']['uploadedFiles'].length;
        i++
      ) {
        formData['firmGstCertificate'].push(
          selectedFiles['firmGstCertificate']['uploadedFiles'][i]
        );
      }
    }
    formData['firmmsmeUdyamCertificate'] = [];
    if (
      selectedFiles['firmmsmeUdyamCertificate'] &&
      selectedFiles['firmmsmeUdyamCertificate']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['firmmsmeUdyamCertificate']['links'].length;
        i++
      ) {
        formData['firmmsmeUdyamCertificate'].push(
          selectedFiles['firmmsmeUdyamCertificate']['links'][i]
        );
      }
      for (
        let i = 0;
        i <
        selectedFiles['firmmsmeUdyamCertificate']['uploadedFiles'].length;
        i++
      ) {
        formData['firmmsmeUdyamCertificate'].push(
          selectedFiles['firmmsmeUdyamCertificate']['uploadedFiles'][i]
        );
      }
    }
   
     console.log('kycformdata',formData);
     
        dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
     
  }
  console.log('formikvalues');
  
  console.log(formik?.values);
  
  return {formik,loading,dirty,setDirty}

}