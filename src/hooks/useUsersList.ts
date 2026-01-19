import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import { fetchUsers, fetchUsersCount } from "../features/users/sllice";
import { RootState } from "../store/store";
import { filterEmptyKeys } from "../utills/filterEmptyKeys";
import { useAppDispatch, useAppSelector } from "./hook";

export function useUsersList() {
     const dispatch = useAppDispatch();
      const { users,userCount, loading, error} = useAppSelector((state: RootState) => state.users);
      const [selected,setSelected] = useState('Active')
      const [page, setPage] = useState(1);
      const usersStatus = [
        {
          id:'Active,Inactive',
          name:'All'
        },
        {
          id:'Active',
          name:'Active'
        },
        {
          id:'Inactive',
          name:'Inactive'
        }
      ]
        useEffect(() => {
          dispatch(fetchUsers({
               from:0,
            count:10,
            'status-eq':'Active',
          }));
        }, [dispatch]);

    const formik = useFormik({
        initialValues:{
            from:0,
            count:10,
            'status-eq':'Active',
            'userId-like':   '',
            'name-like':'',
            'userType-like':null , // designation
            'addedOn-gte':null, 
            'addedOn-lte':null,
            'phone-like':'', // password
            'email-like':'',
            'joiningDate-like':null,
            'addedOn-like':null,
            'status-or':null
        },
        onSubmit:(values:any) => {
            const filterValues = filterEmptyKeys(values)

              dispatch(fetchUsers(filterValues))
              dispatch(fetchUsersCount(filterValues))
              
        }
    })

   const searchTimeoutRef = useRef<any>(null);

const handleSearch = (value: any) => {
  let currentFilters = {
    ...formik.values,
    ["name-like"]: value,
  };

  const filtered = filterEmptyKeys(currentFilters);

  // ---- Debounce using setTimeout ----
  if (searchTimeoutRef.current) {
    clearTimeout(searchTimeoutRef.current);
  }

  searchTimeoutRef.current = setTimeout(() => {
    dispatch(fetchUsers(filtered));
    dispatch(fetchUsersCount(filtered));
  }, 400); // delay 400ms (change if needed)
};

    
    useEffect(() => {

      let filters = {
        ...formik?.values,
      }

      if (selected == 'Active,Inactive') {
        filters['status-or'] = selected
      }
      else {
        filters['status-eq'] = selected
      }

      dispatch(fetchUsers(filters))
       dispatch(fetchUsersCount(filters))

    },[selected])
    const handleReset = () => {
        formik.resetForm()
        formik.setFieldValue('from',0)
                formik.setFieldValue('count',10)
                        formik.setFieldValue('status-eq','Active')
                        dispatch(fetchUsers({
               from:0,
            count:10,
            'status-eq':'Active',
          }));
    }


    useEffect(() => {
      const filterdValues = formik?.values

      console.log('currentpage',page);
      

      let filters = filterEmptyKeys({...filterdValues,from: page == 1 ? 0 : (page - 1) + 10})


       if (selected == 'Active,Inactive') {
        filters['status-or'] = selected
      }
      else {
        filters['status-eq'] = selected
      }

      dispatch(fetchUsers(filters))
       dispatch(fetchUsersCount(filters))

    },[page])


return { users, loading,userCount, error,formik,handleReset,usersStatus,selected,setSelected,page, setPage,handleSearch}

}