import { clearFilesUpload, putfilesLeadsKyc } from "@/src/features/files/slice";
import { showSnackbar } from "@/src/features/snackBar/slice";
import { useAppDispatch, useAppSelector } from "@/src/hooks/hook";
import { RootState } from "@/src/store/store";
import { parseBackendDate } from "@/src/utills/dateParser";
import { useFormik } from "formik";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";

export function usePropriterShipExsistingLoans(data:any,leadData:any,refresh:any) {
 const dispatch = useAppDispatch()
    const {kycLeadsUpdate,kycLeadsUpdateloading,kycLeadsUpdateError} = useAppSelector((state:RootState) => state.files)
        
    const [Lloading,setlLoading] = useState(false)
        const loading = useMemo(() => {return kycLeadsUpdateloading},[kycLeadsUpdateloading])
        useEffect(() => {
        
            if (kycLeadsUpdate?.result) {
              dispatch(showSnackbar({message:'Existing Loan Details Saved Successfully',type:'success'}))
              dispatch(clearFilesUpload())
              refresh()
        
            }
        
            if (kycLeadsUpdateError) {
               dispatch(showSnackbar({message:kycLeadsUpdateError,type:'error'}))
             
            }
        
        
        },[kycLeadsUpdate,kycLeadsUpdateError])



    const deafultValues = useMemo(() => {




         if (
      data.existingLoans &&
      data.existingLoans.length > 0
    ) {
      let existingLoans:any = [];
      data.existingLoans.forEach((loans:any, index:any) => {
       
       const lData = {
        ...loans,
        emiClosingDate:parseBackendDate(loans?.emiClosingDate)
       }
        existingLoans.push(lData);
      });

      return {
        totalEMIAmount:0,
        existingLoans:existingLoans?.length > 0 ? existingLoans : [
    {
      bankName: '',
      loanType: '',
      emiAmount: '',
      emiClosingDate: '',
    },
  ]
      }
    }


        return {
            totalEMIAmount:0,
            existingLoans:[
    {
      bankName: '',
      loanType: '',
      emiAmount: '',
      emiClosingDate: '',
    },
  ]
        }
    },[])


    const formik:any = useFormik({
        initialValues:deafultValues,
        onSubmit:(values:any) => {
            console.log(values);
            saveExistingLoans()
        }
    })




 const saveExistingLoans = () => {
    let existingLoans = formik?.values?.existingLoans


    for (let index = 0; index < existingLoans.length; index++) {
        console.log('exidate',existingLoans[index]['emiClosingDate']);
        
        existingLoans[index]['emiClosingDate'] = moment(
        existingLoans[index]['emiClosingDate']
      ).format('MM/DD/YYYY');


    }
    let formData = {
      existingLoans: existingLoans,
    };

     dispatch(putfilesLeadsKyc({id:leadData?.id,data:formData}))
    
    // loading = true;
    // leadsService.addLeadDocuments(leadId, formData).subscribe(
    //   (data: any) => {
    //     loading = false;
    //     toastService.showSuccess(
    //       'Existing Loan Details Saved Successfully'
    //     );
    //     getLeadDocumentsById(leadId);
    //   },
    //   (error) => {
    //     loading = false;
    //     toastService.showError(error);
    //   }
    // );
  }

  useEffect(() => {
    calculateTotalEMIAmount()
  },[formik?.values?.existingLoans])

   const calculateTotalEMIAmount = () => {
    let totalEMIAmount = 0;
    const existingLoans = formik?.values?.existingLoans
    for (const loan of existingLoans) {
      if (loan['emiAmount']) {
        totalEMIAmount += parseFloat(loan['emiAmount']);
      }
    }

    formik?.setFieldValue('totalEMIAmount',totalEMIAmount)
  }

const  addExistingLoansRow = () =>  {
    let data = {
      bankName: '',
      loanType: '',
      emiAmount: '',
      emiClosingDate: '',
    };

    let existingLoans = formik?.values?.existingLoans || []
existingLoans.push(data)

    formik?.setFieldValue('existingLoans',existingLoans)
  }

const  deleteExistingLoansRow =(index:any) => {
    const existingLoans = formik?.values?.existingLoans
     existingLoans.splice(index, 1);
   
     formik?.setFieldValue('existingLoans',existingLoans)
  }


  return {formik,deleteExistingLoansRow,addExistingLoansRow,calculateTotalEMIAmount}


}