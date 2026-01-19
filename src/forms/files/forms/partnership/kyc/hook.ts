import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from 'yup';


export function usepartnershipKyc (data:any,leadData:any, refresh:any) {
    const dispatch = useAppDispatch()
    const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
    const [dirty,setDirty] = useState(false)
    const [Lloading,setlLoading] = useState(false)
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

         if (
      data.partnerKycs &&
      data.partnerKycs.length > 0
    ) {
      let partnerKycs:any = [];
      let selectedFiles:any = {}
      selectedFiles['partnerpanCard'] = [];
      selectedFiles['partneraadharCard'] = [];
      selectedFiles['partnerPhoto'] = [];
      selectedFiles['partnervoterId'] = [];
      selectedFiles['partnerotherDocuments1'] = [];
      selectedFiles['partnerotherDocuments2'] = [];

      data.partnerKycs.forEach((statement:any, index:any) => {
       
        let fileData = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnerpanCard'],
        };
        let fileData1 = {
          filesData: [],
          links: [], 
          uploadedFiles: statement['partneraadharCard'],
        };
        let fileData2 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnerPhoto'],
        };
        let fileData3 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnervoterId'],
        };
        let fileData4 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnerotherDocuments1'],
        };
        let fileData5 = {
          filesData: [],
          links: [],
          uploadedFiles: statement['partnerotherDocuments2'],
        };
        selectedFiles['partnerpanCard'].push(fileData);
        selectedFiles['partneraadharCard'].push(fileData1);
        selectedFiles['partnerPhoto'].push(fileData2);
        selectedFiles['partnervoterId'].push(fileData3);
        selectedFiles['partnerotherDocuments1'].push(fileData4);
        selectedFiles['partnerotherDocuments2'].push(fileData5);
        partnerKycs.push(statement);

      });

      
        return {
            partnerKycs,
            selectedFiles
        }
    }


        return {
             partnerKycs: [
    {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      partnerpanCard: [],
      partneraadharCard: [],
      partnerPhoto: [],
      partnervoterId: [],
      partnerdocName1: '',
      partnerotherDocuments1: [],
      partnerdocName2: '',
      partnerotherDocuments2: [],
    },
  ],
  selectedFiles:{
     partnerpanCard: [{ filesData: [], links: [], uploadedFiles: [] }],
  partneraadharCard: [{ filesData: [], links: [], uploadedFiles: [] }],
   partnerPhoto: [{ filesData: [], links: [], uploadedFiles: [] }],
  partnervoterId: [{ filesData: [], links: [], uploadedFiles: [] }],
partnerotherDocuments1: [{ filesData: [], links: [], uploadedFiles: [] }],
    partnerotherDocuments2: [{ filesData: [], links: [], uploadedFiles: [] }],
  }
        }
    },[data])

    const validationSchema = Yup.array().of(
  Yup.object().shape({
    aadharNumber: Yup.string()
      .required('Aadhar number is required')
      .matches(/^[0-9]{12}$/, 'Aadhar number must be exactly 12 digits'),
      
    mobileNumber: Yup.string()
      .required('Mobile number is required')
      .matches(/^[6-9]\d{9}$/, 'Mobile number must be valid (10 digits starting with 6-9)'),
  })
);
    const formik = useFormik({
        initialValues:deafaultValues,
        validationSchema,
        onSubmit:(values:any) => {
savePartnersKycs()
        }
    })
    

    const savePartnersKycs =() => {

        let partnerKycs = formik?.values?.partnerKycs
        let selectedFiles = formik?.values?.selectedFiles

        console.log('selectedfiles');
        console.log(selectedFiles);
        
        

    for (let index = 0; index < partnerKycs.length; index++) {
      partnerKycs[index]['partnerpanCard'] = [];
      partnerKycs[index]['partneraadharCard'] = [];
      partnerKycs[index]['partnerPhoto'] = [];
      partnerKycs[index]['partnervoterId'] = [];
      partnerKycs[index]['partnerotherDocuments1'] = [];
      partnerKycs[index]['partnerotherDocuments2'] = [];
      if (
        selectedFiles['partnerpanCard'][index] &&
        selectedFiles['partnerpanCard'][index]['links']
      ) {
        
        for (
          let i = 0;
          i < selectedFiles['partnerpanCard'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partnerpanCard'].push(
            selectedFiles['partnerpanCard'][index]['links'][i]
          );
        }

        const filterdPancardData = selectedFiles['partnerpanCard'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partnerpanCard'][index]['uploadedFiles'] =filterdPancardData

        for (
          let i = 0;
          i <
          selectedFiles['partnerpanCard'][index]['uploadedFiles'].length;
          i++
        ) {
          partnerKycs[index]['partnerpanCard'].push(
            selectedFiles['partnerpanCard'][index]['uploadedFiles'][i]
          );
        }
      }



      if (
        selectedFiles['partneraadharCard'][index] &&
        selectedFiles['partneraadharCard'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['partneraadharCard'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partneraadharCard'].push(
            selectedFiles['partneraadharCard'][index]['links'][i]
          );
        }

         const filterdPancardData = selectedFiles['partneraadharCard'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partneraadharCard'][index]['uploadedFiles'] =filterdPancardData


        for (
          let i = 0;
          i <
          selectedFiles['partneraadharCard'][index]['uploadedFiles']
            .length;
          i++
        ) {
          partnerKycs[index]['partneraadharCard'].push(
            selectedFiles['partneraadharCard'][index]['uploadedFiles']?.filter((x:any) => !x?.fileuploaded)[i]
          );
        }
      }
      if (
        selectedFiles['partnerPhoto'][index] &&
        selectedFiles['partnerPhoto'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['partnerPhoto'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partnerPhoto'].push(
            selectedFiles['partnerPhoto'][index]['links'][i]
          );
        }

         const filterdPancardData = selectedFiles['partnerPhoto'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partnerPhoto'][index]['uploadedFiles'] =filterdPancardData


        for (
          let i = 0;
          i < selectedFiles['partnerPhoto'][index]['uploadedFiles'].length;
          i++
        ) {
          partnerKycs[index]['partnerPhoto'].push(
           selectedFiles['partnerPhoto'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['partnervoterId'][index] &&
        selectedFiles['partnervoterId'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['partnervoterId'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partnervoterId'].push(
            selectedFiles['partnervoterId'][index]['links'][i]
          );
        }

           const filterdPancardData = selectedFiles['partnervoterId'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partnervoterId'][index]['uploadedFiles'] =filterdPancardData


        for (
          let i = 0;
          i <
          selectedFiles['partnervoterId'][index]['uploadedFiles'].length;
          i++
        ) {
          partnerKycs[index]['partnervoterId'].push(
            selectedFiles['partnervoterId'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['partnerotherDocuments1'][index] &&
        selectedFiles['partnerotherDocuments1'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          selectedFiles['partnerotherDocuments1'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partnerotherDocuments1'].push(
            selectedFiles['partnerotherDocuments1'][index]['links'][i]
          );
        }

            const filterdPancardData = selectedFiles['partnerotherDocuments1'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partnerotherDocuments1'][index]['uploadedFiles'] =filterdPancardData


        for (
          let i = 0;
          i <
          selectedFiles['partnerotherDocuments1'][index]['uploadedFiles']
            .length;
          i++
        ) {
          partnerKycs[index]['partnerotherDocuments1'].push(
            selectedFiles['partnerotherDocuments1'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
      if (
        selectedFiles['partnerotherDocuments2'][index] &&
        selectedFiles['partnerotherDocuments2'][index]['links']
      ) {
        for (
          let i = 0;
          i <
          selectedFiles['partnerotherDocuments2'][index]['links'].length;
          i++
        ) {
          partnerKycs[index]['partnerotherDocuments2'].push(
            selectedFiles['partnerotherDocuments2'][index]['links'][i]
          );
        }

           const filterdPancardData = selectedFiles['partnerotherDocuments2'][index]['uploadedFiles']?.filter((x:any) => x?.length > 0)

        selectedFiles['partnerotherDocuments2'][index]['uploadedFiles'] =filterdPancardData

        for (
          let i = 0;
          i <
          selectedFiles['partnerotherDocuments2'][index]['uploadedFiles']
            .length;
          i++
        ) {
          partnerKycs[index]['partnerotherDocuments2'].push(
            selectedFiles['partnerotherDocuments2'][index][
            'uploadedFiles'
            ][i]
          );
        }
      }
    }
    let formData = {
      partnerKycs: partnerKycs,
    };

  console.log('kycformdata',formData);
  
     dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
   
  }

    const addPartnersKycsRow =()  =>{
    let data = {
      name: '',
      panNumber: '',
      aadharNumber: '',
      mobileNumber: '',
      partnerpanCard: [],
      partneraadharCard: [],
      partnerPhoto: [],
      partnervoterId: [],
      partnerdocName1: '',
      partnerotherDocuments1: [],
      partnerdocName2: '',
      partnerotherDocuments2: [],
    };
    let fileData = { filesData: [], links: [], uploadedFiles: [] };
    let fileData1 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData2 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData3 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData4 = { filesData: [], links: [], uploadedFiles: [] };
    let fileData5 = { filesData: [], links: [], uploadedFiles: [] };
    const partnerKycs = formik?.values?.partnerKycs
    partnerKycs.push(data);
    formik?.setFieldValue('partnerKycs',partnerKycs)
    let selectedFiles = formik?.values?.selectedFiles
    selectedFiles.partnerpanCard.push(fileData);
    selectedFiles.partneraadharCard.push(fileData1);
    selectedFiles.partnerPhoto.push(fileData2);
    selectedFiles.partnervoterId.push(fileData3);
    selectedFiles.partnerotherDocuments1.push(fileData4);
    selectedFiles.partnerotherDocuments2.push(fileData5);
    formik?.setFieldValue('selectedFiles',selectedFiles)
  }


   

console.log('errors',formik?.errors);
console.log('dirty',formik?.dirty);
console.log('valid',formik?.isValid);
console.log('localdirty',dirty);





return {formik,addPartnersKycsRow,loading,dirty,setDirty}

}