import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";

export function usePropriterFinancials(data:any,leadData:any,refresh:any) {
const dispatch = useAppDispatch()
const [dirty,setDirty] = useState(false)
        const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Financial Returns Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])



        console.log('financehook');
        

        

    const deafultValues = useMemo(() => {

   
      

  if (data && data.financialReturns && data.financialReturns.length > 0) {
      console.log('dataset');
      console.log(data.financialReturns);
      
    let financialReturns:any = [
   
    ];

    let selectedFiles:any = {
      pastIncomeReturns: [],
      presentIncomeReturns: [],
    };

    data.financialReturns.forEach((statement: any) => {
      // clone `statement` to avoid mutation
      console.log('statement',statement);
      
      const s = {
        pastIncomeTax: statement.pastIncomeTax || '',
        pastIncomeReturns: statement.pastIncomeReturns || [],
        presentIncomeTax: statement.presentIncomeTax || '',
        presentIncomeReturns: statement.presentIncomeReturns || [],
      };

      financialReturns.push(s);

      selectedFiles.pastIncomeReturns.push({
        filesData: [],
        links: [],
        uploadedFiles: s.pastIncomeReturns,
      });

      selectedFiles.presentIncomeReturns.push({
        filesData: [],
        links: [],
        uploadedFiles: s.presentIncomeReturns,
      });
    });

    return {
      financialReturns,
      selectedFiles,
    };
  }

  // default return
  return {
    financialReturns: [
      {
        pastIncomeTax: '',
        pastIncomeReturns: [],
        presentIncomeTax: '',
        presentIncomeReturns: [],
      },
    ],
    selectedFiles: {
      pastIncomeReturns: [{ filesData: [], links: [], uploadedFiles: [] }],
      presentIncomeReturns: [{ filesData: [], links: [], uploadedFiles: [] }],
    },
  };
}, [data]);




    const formik:any = useFormik({
      initialValues:deafultValues,
      onSubmit:(values:any) => {
saveFinancialReturns()
      }
    })

    console.log('selectedfiles',formik?.values);
    

    
    const saveFinancialReturns = () =>  {
      console.log('saving data');
      
      const financialReturns = formik?.values?.financialReturns
      const selectedFiles = formik?.values?.selectedFiles

      console.log('pastIncomeTax',formik?.values?.pastIncomeTax);
      console.log('presentIncomeTax',formik?.values?.presentIncomeTax);
      
      

      financialReturns.pastIncomeTax = formik?.values?.pastIncomeTax
      financialReturns.presentIncomeTax = formik?.values?.presentIncomeTax



    for (let index = 0; index < financialReturns.length; index++) {
      financialReturns[index]['pastIncomeReturns'] = [];
      financialReturns[index]['presentIncomeReturns'] = [];
      if (
        selectedFiles['pastIncomeReturns'][index] &&
        selectedFiles['pastIncomeReturns'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['pastIncomeReturns'][index]['links'].length;
          i++
        ) {
          financialReturns[index]['pastIncomeReturns'].push(
            selectedFiles['pastIncomeReturns'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['pastIncomeReturns'][index]['uploadedFiles']
            .length;
          i++
        ) {
          financialReturns[index]['pastIncomeReturns'].push(
            selectedFiles['pastIncomeReturns'][index]['uploadedFiles'][i]
          );
        }
      }
      if (
        selectedFiles['presentIncomeReturns'][index] &&
        selectedFiles['presentIncomeReturns'][index]['links']
      ) {
        for (
          let i = 0;
          i < selectedFiles['presentIncomeReturns'][index]['links'].length;
          i++
        ) {
          financialReturns[index]['presentIncomeReturns'].push(
            selectedFiles['presentIncomeReturns'][index]['links'][i]
          );
        }
        for (
          let i = 0;
          i <
          selectedFiles['presentIncomeReturns'][index]['uploadedFiles']
            .length;
          i++
        ) {
          financialReturns[index]['presentIncomeReturns'].push(
            selectedFiles['presentIncomeReturns'][index]['uploadedFiles'][
            i
            ]
          );
        }
      }
    }
    let formData = {
      financialReturns: financialReturns,
    }; 
    
    console.log('mainformdata',formData);
    

    dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
          
  }
console.log('finanace');


 

return {formik,loading,dirty,setDirty}

}