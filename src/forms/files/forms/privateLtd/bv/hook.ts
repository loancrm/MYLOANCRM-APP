import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice"
import { showSnackbar } from "@/src/features/snackBar/slice"
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook"
import { RootState } from "@/src/store/store"
import { useFormik } from "formik"
import { useEffect, useMemo, useState } from "react"
import * as Yup from 'yup'

export function useBvPrivateLtd(data:any,leadData:any,refresh:any) {
 const dispatch = useAppDispatch()
    const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
    const [dirty,setDirty] = useState(false)
    const [Lloading,setlLoading] = useState(false)
    const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
    useEffect(() => {
    
        if (kycLeadsUpdate?.result) {
          dispatch(showSnackbar({message:'Partners cibil Saved Successfully',type:'success'}))
          dispatch(clearFilesUpload())
          refresh()
    
        }
    
        if (kycLeadsUpdateError) {
           dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
         
        }
    
    
    },[kycLeadsUpdate,kycLeadsUpdateError])

      console.log('seettingdata');
    const defaultValues = useMemo(() => {



      

        let companyPan: any = [
    {
      panNumber: '',
      companyPan: [],
    },
  ];

  let selectedFiles = {
     companyPan: [{ filesData: [], links: [], uploadedFiles: [] }],
    incorporationCertificate: { filesData: [], links: [], uploadedFiles: [] },
   moaandaoa: { filesData: [], links: [], uploadedFiles: [] },
     companyGst: { filesData: [], links: [], uploadedFiles: [] },
     companyMSMEUdyamCertificate: {
      filesData: [],
      links: [],
      uploadedFiles: [],
    },
    shareHoldingPattern: { filesData: [], links: [], uploadedFiles: [] },
    
  }


   if (
      data.companyPan &&
      data.companyPan.length > 0
    ) {
      companyPan = []
      data.companyPan.forEach((statement:any, index:any) => {
        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['companyPan'],
        };
        selectedFiles['companyPan'].push(fileData);
        companyPan.push(statement);
      });
    }

     if (data.incorporationCertificate) {
      selectedFiles['incorporationCertificate']['uploadedFiles'] =
        data.incorporationCertificate;
    }

    if (data.moaandaoa) {
      selectedFiles['moaandaoa']['uploadedFiles'] =
        data.moaandaoa;
    }

     if (data.companyGst) {
      selectedFiles['companyGst']['uploadedFiles'] =
        data.companyGst;
    }

    if (data.companyMSMEUdyamCertificate) {
      selectedFiles['companyMSMEUdyamCertificate']['uploadedFiles'] =
        data.companyMSMEUdyamCertificate;
    }

     if (data.shareHoldingPattern) {
      selectedFiles['shareHoldingPattern']['uploadedFiles'] =
        data.shareHoldingPattern;
    }


    return {
        companyPan,
        selectedFiles
    }


    },[])


    const formik:any = useFormik({
        initialValues:defaultValues,
        
        validationSchema:Yup.object().shape({
  companyPan: Yup.array()
    .of(
      Yup.object().shape({
        panNumber: Yup.string()
          .required("PAN number is required")
          .matches(
            /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
            "Invalid PAN format (e.g., ABCDE1234F)"
          ),
      })
    )
    .min(1, "At least one PAN entry is required"),
}),
        onSubmit:(Values:any) => {
          console.log('clicked submit');
          
savePrivateBusinessDetails()
        }
    })



    const  savePrivateBusinessDetails =() => {
    let formData: any = {};
        const companyPan = formik?.values?.companyPan
        const selectedFiles = formik?.values?.selectedFiles


    for (let index = 0; index < companyPan.length; index++) {
      companyPan[index]['companyPan'] = [];
      if (
        selectedFiles['companyPan'][index] &&
        selectedFiles['companyPan'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['companyPan'][index]['links'].length;
          i++
        ) {
          companyPan[index]['companyPan'].push(
            selectedFiles['companyPan'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i < selectedFiles['companyPan'][index]['uploadedFiles'].length;
          i++
        ) {
          companyPan[index]['companyPan'].push(
            selectedFiles['companyPan'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    formData['companyPan'] = companyPan;
    formData['incorporationCertificate'] = [];
    if (
      selectedFiles['incorporationCertificate'] &&
      selectedFiles['incorporationCertificate']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['incorporationCertificate']['links'].length;
        i++
      ) {
        formData['incorporationCertificate'].push(
          selectedFiles['incorporationCertificate']['links'][i]
        );
      }
      for (
        let i = 0;
        i <
        selectedFiles['incorporationCertificate']['uploadedFiles'].length;
        i++
      ) {
        formData['incorporationCertificate'].push(
          selectedFiles['incorporationCertificate']['uploadedFiles'][i]
        );
      }
    }
    formData['moaandaoa'] = [];
    if (
      selectedFiles['moaandaoa'] &&
      selectedFiles['moaandaoa']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['moaandaoa']['links'].length;
        i++
      ) {
        formData['moaandaoa'].push(selectedFiles['moaandaoa']['links'][i]);
      }
      for (
        let i = 0;
        i < selectedFiles['moaandaoa']['uploadedFiles'].length;
        i++
      ) {
        formData['moaandaoa'].push(
          selectedFiles['moaandaoa']['uploadedFiles'][i]
        );
      }
    }
    formData['companyGst'] = [];
    if (
      selectedFiles['companyGst'] &&
      selectedFiles['companyGst']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['companyGst']['links'].length;
        i++
      ) {
        formData['companyGst'].push(
          selectedFiles['companyGst']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['companyGst']['uploadedFiles'].length;
        i++
      ) {
        formData['companyGst'].push(
          selectedFiles['companyGst']['uploadedFiles'][i]
        );
      }
    }
    formData['companyMSMEUdyamCertificate'] = [];
    if (
      selectedFiles['companyMSMEUdyamCertificate'] &&
      selectedFiles['companyMSMEUdyamCertificate']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['companyMSMEUdyamCertificate']['links'].length;
        i++
      ) {
        formData['companyMSMEUdyamCertificate'].push(
          selectedFiles['companyMSMEUdyamCertificate']['links'][i]
        );
      }
      for (
        let i = 0;
        i <
        selectedFiles['companyMSMEUdyamCertificate']['uploadedFiles']
          .length;
        i++
      ) {
        formData['companyMSMEUdyamCertificate'].push(
          selectedFiles['companyMSMEUdyamCertificate']['uploadedFiles'][i]
        );
      }
    }
    formData['shareHoldingPattern'] = [];
    if (
      selectedFiles['shareHoldingPattern'] &&
      selectedFiles['shareHoldingPattern']['links']
    ) {
      for (
        let i = 0;
        i < selectedFiles['shareHoldingPattern']['links'].length;
        i++
      ) {
        formData['shareHoldingPattern'].push(
          selectedFiles['shareHoldingPattern']['links'][i]
        );
      }
      for (
        let i = 0;
        i < selectedFiles['shareHoldingPattern']['uploadedFiles'].length;
        i++
      ) {
        formData['shareHoldingPattern'].push(
          selectedFiles['shareHoldingPattern']['uploadedFiles'][i]
        );
      }
    }

    console.log('formdata',JSON.stringify(formData));
    
    

    dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
       
  }

 
  
  

  return {formik,dirty,setDirty,loading}

}