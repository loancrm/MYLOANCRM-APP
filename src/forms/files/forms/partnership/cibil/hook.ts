import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from 'yup';

export function useCibilPartnerShip(data:any,leadData:any,refresh:any) {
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


    const defaultValues = useMemo(() => {


         if (
      data.partnerCibil &&
      data.partnerCibil.length > 0
    ) {

        let partnerCibil:any = []
        let selectedFiles:any = {}
        selectedFiles['partnerCibilReport'] = [];
      data.partnerCibil.forEach((statement:any, index:any) => {


        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnerCibilReport'],
        };

       selectedFiles['partnerCibilReport'].push(fileData);
        partnerCibil.push(statement);
      });

      return {
        partnerCibil,
        selectedFiles
      }
    }
    else {


        let partnerCibil: any = [
    {
      name: '', 
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      partnerCibilReport: [],
    },
  ];

  const selectedFiles = {
     partnerCibilReport: [{ filesData: [], links: [], uploadedFiles: [] }],
   
  }

        return {
   partnerCibil,
   selectedFiles
        }}

    },[data])

    const formik:any = useFormik({
        initialValues:defaultValues,
        validationSchema: Yup.object().shape({
  partnerCibil: Yup.array().of(
    Yup.object().shape({
      panNumber: Yup.string()
        .required("PAN number is required")
        .matches(
          /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
          "Invalid PAN number (format: AAAAA9999A)"
        ),
    aadharNumber: Yup.string()
        .required("Aadhaar number is required")
        .matches(
          /^[2-9]{1}[0-9]{11}$/,
          "Invalid Aadhaar number (must be 12 digits)"
        ),
    mobileNumber: Yup.string()
    .required("Mobile number is required")
    .matches(/^[6-9]\d{9}$/, "Invalid mobile number"),
    })
  ),
}),
        onSubmit:(values:any) => {
        savePartnersCibil()
        }
    })

  
   const addPartnersCibilRow = () => {
    let data = {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      partnerCibilReport: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };
    let partnerCibil = formik?.values?.partnerCibil
    let selectedFiles = formik?.values?.selectedFiles

    partnerCibil.push(data);
    selectedFiles.partnerCibilReport.push(fileData);

    formik?.setFieldValue('partnerCibil',partnerCibil)
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }
  
  const deletePartnersCibilRow = (index:any) =>  {
    let partnerCibil = formik?.values?.partnerCibil
    let selectedFiles = formik?.values?.selectedFiles
    partnerCibil.splice(index, 1);
    selectedFiles.partnerCibilReport.splice(index, 1);
    formik?.setFieldValue('partnerCibil',partnerCibil)
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }

  
  const savePartnersCibil = () => {

       let partnerCibil = formik?.values?.partnerCibil
    let selectedFiles = formik?.values?.selectedFiles

    for (let index = 0; index < partnerCibil.length; index++) {
      partnerCibil[index]['partnerCibilReport'] = [];

      if (
        selectedFiles['partnerCibilReport'][index] &&
        selectedFiles['partnerCibilReport'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['partnerCibilReport'][index]['links'].length;
          i++
        ) {
          partnerCibil[index]['partnerCibilReport'].push(
            selectedFiles['partnerCibilReport'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['partnerCibilReport'][index]['uploadedFiles']
            .length;
          i++
        ) {
          partnerCibil[index]['partnerCibilReport'].push(
            selectedFiles['partnerCibilReport'][index]['uploadedFiles'][i]
          );
        }
      }
    }
    let formData = {
      partnerCibil: partnerCibil 
    };
    
    console.log('formdata',formData);
    console.log(formData?.partnerCibil);
    
       dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
      
       
  }

  return {formik,loading,addPartnersCibilRow,deletePartnersCibilRow,dirty, setDirty}

}