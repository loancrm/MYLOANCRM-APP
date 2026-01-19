import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from "yup";
export function usePrivateLtdKyc(data:any,leadData:any,refresh:any) {

const dispatch = useAppDispatch()
    const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
    
const [Lloading,setlLoading] = useState(false)
const [dirty,setDirty] = useState(false)


    const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
    useEffect(() => {
    
        if (kycLeadsUpdate?.result) {
          dispatch(showSnackbar({message:'Partners kycs Saved Successfully',type:'success'}))
          dispatch(clearFilesUpload())
          refresh()
    
        }
    
        if (kycLeadsUpdateError) {
           dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
         
        }
    
    
    },[kycLeadsUpdate,kycLeadsUpdateError])


    const deafaultValues = useMemo(() => {


          let   directorsKycs =[
    {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      directorpanCard: [],
      directoraadharCard: [],
      directorPhoto: [],
      directorvoterId: [],
      directordocName1: '',
      directorotherDocuments1: [],
      directordocName2: '',
      directorotherDocuments2: [],
    },
   
  ]
  let selectedFiles = {
        directorpanCard: [{ filesData: [], links: [], uploadedFiles: [] }],
        directoraadharCard: [{ filesData: [], links: [], uploadedFiles: [] }],
        directorPhoto: [{ filesData: [], links: [], uploadedFiles: [] }],
        directorvoterId: [{ filesData: [], links: [], uploadedFiles: [] }],
        directorotherDocuments1: [{ filesData: [], links: [], uploadedFiles: [] }],
        directorotherDocuments2: [{ filesData: [], links: [], uploadedFiles: [] }],
    }

        
         if (
      data.directorsKycs &&
      data.directorsKycs.length > 0
    ) {

      directorsKycs=[]
      selectedFiles={
        directorpanCard: [],
        directoraadharCard: [],
        directorPhoto: [],
        directorvoterId: [],
        directorotherDocuments1: [],
        directorotherDocuments2: [],
    }
      data.directorsKycs.forEach((statement:any, index:any) => {
       

        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorpanCard'],
        };
        let fileData1 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directoraadharCard'],
        };
        let fileData2 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorPhoto'],
        };
        let fileData3 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorvoterId'],
        };
        let fileData4 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorotherDocuments1'],
        };
        let fileData5 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['directorotherDocuments2'],
        };

        selectedFiles['directorpanCard'].push(fileData);
        selectedFiles['directoraadharCard'].push(fileData1);
        selectedFiles['directorPhoto'].push(fileData2);
        selectedFiles['directorvoterId'].push(fileData3);
        selectedFiles['directorotherDocuments1'].push(fileData4);
        selectedFiles['directorotherDocuments2'].push(fileData5);
        directorsKycs.push(statement);
      });

       return {
        directorsKycs,
        selectedFiles
    }
    }

    return {
      directorsKycs,
      selectedFiles
    }
   
    },[])

    const formik:any = useFormik({
        initialValues:deafaultValues,
        validationSchema:Yup.object().shape({
  directorsKycs: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required("Director name is required")
          .min(2, "Name must be at least 2 characters")
          .matches(/^[A-Za-z\s]+$/, "Name should contain only alphabets"),

        panNumber: Yup.string()
          .required("PAN number is required")
          .matches(
            /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
            "Invalid Indian PAN number"
          ),

        aadharNumber: Yup.string()
          .required("Aadhar number is required")
          .matches(
            /^[2-9]{1}[0-9]{11}$/,
            "Aadhar must be 12 digits and cannot start with 0 or 1"
          ),

        mobileNumber: Yup.string()
          .required("Mobile number is required")
          .matches(
            /^[6-9]\d{9}$/,
            "Invalid Indian mobile number"
          ),
      })
    )
    .min(1, "At least one director KYC is required")
}),
        onSubmit:(values:any) => {
            saveDirectorsKycs()
        }
    })

     const saveDirectorsKycs = () => {

        const directorsKycs = formik?.values.directorsKycs
        const selectedFiles = formik?.values?.selectedFiles

    for (let index = 0; index < directorsKycs.length; index++) {
      directorsKycs[index]['directorpanCard'] = [];
      directorsKycs[index]['directoraadharCard'] = [];
      directorsKycs[index]['directorPhoto'] = [];
      directorsKycs[index]['directorvoterId'] = [];
      directorsKycs[index]['directorotherDocuments1'] = [];
      directorsKycs[index]['directorotherDocuments2'] = [];
      if (
        selectedFiles['directorpanCard'][index] &&
        selectedFiles['directorpanCard'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['directorpanCard'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directorpanCard'].push(
            selectedFiles['directorpanCard'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorpanCard'][index]['uploadedFiles'].length;
          i++
        ) {
          directorsKycs[index]['directorpanCard'].push(
            selectedFiles['directorpanCard'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['directoraadharCard'][index] &&
        selectedFiles['directoraadharCard'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['directoraadharCard'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directoraadharCard'].push(
            selectedFiles['directoraadharCard'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directoraadharCard'][index]['uploadedFiles']
            .length;
          i++
        ) {
          directorsKycs[index]['directoraadharCard'].push(
            selectedFiles['directoraadharCard'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['directorPhoto'][index] &&
        selectedFiles['directorPhoto'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['directorPhoto'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directorPhoto'].push(
            selectedFiles['directorPhoto'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorPhoto'][index]['uploadedFiles'].length;
          i++
        ) {
          directorsKycs[index]['directorPhoto'].push(
            selectedFiles['directorPhoto'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['directorvoterId'][index] &&
        selectedFiles['directorvoterId'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['directorvoterId'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directorvoterId'].push(
            selectedFiles['directorvoterId'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorvoterId'][index]['uploadedFiles'].length;
          i++
        ) {
          directorsKycs[index]['directorvoterId'].push(
            selectedFiles['directorvoterId'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['directorotherDocuments1'][index] &&
        selectedFiles['directorotherDocuments1'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          selectedFiles['directorotherDocuments1'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directorotherDocuments1'].push(
            selectedFiles['directorotherDocuments1'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorotherDocuments1'][index]['uploadedFiles']
            .length;
          i++
        ) {
          directorsKycs[index]['directorotherDocuments1'].push(
            selectedFiles['directorotherDocuments1'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
      if (
        selectedFiles['directorotherDocuments2'][index] &&
        selectedFiles['directorotherDocuments2'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          selectedFiles['directorotherDocuments2'][index]['links'].length;
          i++
        ) {
          directorsKycs[index]['directorotherDocuments2'].push(
            selectedFiles['directorotherDocuments2'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['directorotherDocuments2'][index]['uploadedFiles']
            .length;
          i++
        ) {
          directorsKycs[index]['directorotherDocuments2'].push(
            selectedFiles['directorotherDocuments2'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
    }
    let formData = {
      directorsKycs: directorsKycs,
    };

     dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
   
  }

    const deleteDirectorsKycsRow = (index:any) => {
        let directorsKycs:any = formik?.values?.directorsKycs
        let selectedFiles:any = formik?.values?.selectedFiles
    directorsKycs.splice(index, 1);
    selectedFiles.directorpanCard.splice(index, 1);
    selectedFiles.directoraadharCard.splice(index, 1);
    selectedFiles.directorPhoto.splice(index, 1);
    selectedFiles.directorvoterId.splice(index, 1);
    selectedFiles.directorotherDocuments1.splice(index, 1);
    selectedFiles.directorotherDocuments2.splice(index, 1);

    formik?.setFieldValue('directorsKycs',directorsKycs)
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }

    const addDirectorsKycsRow = () => {
        let directorsKycs = formik?.values?.directorsKycs
        let selectedFiles = formik?.values?.selectedFiles
    let data = {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      directorpanCard: [],
      directoraadharCard: [],
      directorPhoto: [],
      directorvoterId: [],
      directordocName1: '',
      directorotherDocuments1: [],
      directordocName2: '',
      directorotherDocuments2: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };
    let fileData1 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData2 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData3 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData4 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData5 = { filesData: [], links: [], uploadedFiles: [] };
    directorsKycs.push(data);
    selectedFiles.directorpanCard.push(fileData);
    selectedFiles.directoraadharCard.push(fileData1);
    selectedFiles.directorPhoto.push(fileData2);
    selectedFiles.directorvoterId.push(fileData3);
    selectedFiles.directorotherDocuments1.push(fileData4);
    selectedFiles.directorotherDocuments2.push(fileData5);

    formik?.setFieldValue('directorsKycs',directorsKycs)
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }


  



  return {formik,addDirectorsKycsRow,deleteDirectorsKycsRow,loading,dirty,setDirty}
}