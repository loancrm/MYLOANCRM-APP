import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { fetchBanker, fetchBankerCount } from "../features/bankers/slice";
import { RootState } from "../store/store";
import { cleanObject } from "../utills/cleanObject";
import { useAppDispatch, useAppSelector } from "./hook";

export function useBankers() {
    const navigation:any = useNavigation()
    const dispatch = useAppDispatch()
    const {bankers,bankersLoading,bankersError,bankersCount,bankersCountLoading,bankersCountError} = useAppSelector((state:RootState) => state.bankers)
    const [showFilters,setShowFilters] = useState(false)
     const [from,setFrom] = useState(0)
      const [page,setPage] = useState(1)
      const [count,setCount] = useState(10) 
console.log('bankers',bankers);

    const loading  = useMemo(()=> {
        return bankersCountLoading || bankersLoading 
    },[bankersCountLoading,bankersLoading])


  

    
    

    const formik = useFormik({
        initialValues:{
               'bankerInternalStatus-eq':1,
            'bankerInternalStatus-or':null,
            'name-like':''
        },
        onSubmit:(values:any) => {
 dispatch(fetchBanker(cleanObject(values)))
        dispatch(fetchBankerCount(cleanObject(values)))
        }
    }) 

      const filters = useMemo(() => {

        const f:any = formik?.values

        const cleandObject = cleanObject(f)

        return {
            from:from,
            count:count,
            'bankerInternalStatus-eq':1,
            ...cleandObject
        }
    },[page,formik?.values])

    const resetFilters = () => {
      setFrom(0)
      setPage(1)
      formik?.setValues({
         'bankerInternalStatus-eq':1,
            'bankerInternalStatus-or':null,
            'name-like':''
      })
    }

    useEffect(() => {

        console.log('page',page,filters);
        

dispatch(fetchBanker(cleanObject(filters)))
        dispatch(fetchBankerCount(cleanObject(filters)))


    },[dispatch,filters])

    // useEffect(() => {
    //     resetFilters() 
    // },[dispatch,intialfilter])

    
  const handlePrevPage = () => {
  if (page !== 1) {
    const tempPage = ((page - 1) - 1) * count

    setFrom(tempPage)
    setPage(page - 1)
  } 
}

const handleNextPage = () => {
   const tempPage = (page) * count

   if (tempPage <= (bankersCount || 0) ) {

    
    setFrom(tempPage)
    setPage(page + 1)}

}

const applyFilters = (data:any) => {

    const reqFilters = {
        ...formik?.values,
        ...data
    }

    formik.setValues(reqFilters)

}
    
    return {formik,bankers,loading,resetFilters,showFilters,setShowFilters,bankersCount,handlePrevPage,handleNextPage,page,applyFilters}

}