import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from "yup";
export function usePrivateLtdCibil(data:any,leadData:any,refresh:any) {
const dispatch = useAppDispatch()
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        const [dirty,setDirty] = useState(false)
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Directors  cibil Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])

 // Directors  cibil Saved Successfully
 

  console.log('privatelrtddata');
  console.log(JSON.stringify(data));

 const deafultValues = useMemo(() => {

      let directorCibil =[
    {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      directorCibilReport: [],
    },
  ]

  
  

  let  selectedFiles = {
        directorCibilReport: [{ filesData: [], links: [], uploadedFiles: [] }],
    
    }

        if (
      data.directorCibil &&
      data.directorCibil.length > 0
    ) {
      directorCibil = [];
      selectedFiles['directorCibilReport'] = [];

      data.directorCibil.forEach((statement:any, index:any) => {
      

        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorCibilReport'],
        };

        selectedFiles['directorCibilReport'].push(fileData);
        directorCibil.push(statement);
      });
    }
  
        return {
             directorCibil,
  
    selectedFiles


        }
    },[])

  

const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const aadharRegex = /^[0-9]{12}$/;
const mobileRegex = /^[6-9]\d{9}$/;

const directorCibilSchema = Yup.object().shape({
  directorCibil: Yup.array().of(
    Yup.object().shape({
      panNumber: Yup.string()
        .matches(panRegex, "Enter valid PAN Number")
        .required("PAN Number is required"),

      aadharNumber: Yup.string()
        .matches(aadharRegex, "Aadhar must be 12 digits")
        .required("Aadhar Number is required"),

      mobileNumber: Yup.string()
        .matches(mobileRegex, "Enter valid 10-digit mobile number")
        .required("Mobile number is required"),

      cibilScore: Yup.number()
        .typeError("CIBIL Score must be a number")
        .min(300, "Minimum CIBIL score is 300")
        .max(900, "Maximum CIBIL score is 900")
        .required("CIBIL Score is required"),
    })
  )
});


    const formik:any = useFormik({
        initialValues:deafultValues,
        validationSchema:directorCibilSchema,
        onSubmit:(values:any) => {
saveDirectorsCibil()
        }
    })


   const addDirectorsCibilRow = () => {
    let data = {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      cibilScore: '',
      directorCibilReport: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] ,status:''};
    let directorCibil = formik?.values?.directorCibil
    let selectedFiles = formik?.values?.selectedFiles
    directorCibil.push(data);
    selectedFiles.directorCibilReport.push(fileData);

    formik.setFieldValue('directorCibil',directorCibil)
    formik.setFieldValue('selectedFiles',selectedFiles)
  }

   const deleteDirectorsCibilRow = (index:any) => {
    let directorCibil = formik?.values?.directorCibil
    directorCibil.splice(index, 1);
    let selectedFiles = formik?.values?.selectedFiles
    selectedFiles.directorCibilReport.splice(index, 1);

    formik?.setFieldValue('directorCibil',directorCibil)
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }

   const saveDirectorsCibil = () => {

        let directorCibil = formik?.values?.directorCibil
            let selectedFiles = formik?.values?.selectedFiles

    for (let index = 0; index < directorCibil.length; index++) {
      directorCibil[index]['directorCibilReport'] = [];
      if (
        selectedFiles['directorCibilReport'][index] &&
        selectedFiles['directorCibilReport'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['directorCibilReport'][index]['links'].length;
          i++
        ) {
          directorCibil[index]['directorCibilReport'].push(
            selectedFiles['directorCibilReport'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorCibilReport'][index]['uploadedFiles']
            .length;
          i++
        ) {
          directorCibil[index]['directorCibilReport'].push(
            selectedFiles['directorCibilReport'][index]['uploadedFiles'][i]?.filter((x:any) => x?.length > 0)
          );
        }
      }
    } 
    let formData = {
      directorCibil: directorCibil,
    };
      dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
   
  }


  return {formik,addDirectorsCibilRow,deleteDirectorsCibilRow,dirty,setDirty,loading}

}