import { useFormik } from "formik";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { loanTypeJson } from "../constants/loanType";
import { fetchCallbacks, fetchCallbacksFilterCount } from "../features/callbacks/slice";
import { fetchUsers } from "../features/users/sllice";
import { RootState } from "../store/store";
import { cleanObject } from "../utills/cleanObject";
import { filterEmptyKeys } from "../utills/filterEmptyKeys";
import { useAppDispatch, useAppSelector } from "./hook";
import useDecodedUser from "./useDecodedUser";


export function useCallbacklist() {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((state: RootState) => state.users || {});
  const { callbacks = [], callBackTypeCount, callbackloading } =
    useAppSelector((state: RootState) => state?.callback || {});

  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const { user, loading: uLoading } = useDecodedUser();
  const userRole = useMemo(() => (user?.userType ? user.userType.toString() : ""), [user, uLoading]);
  const isSourcedRole = ["3"].includes(userRole);

  const initialFilter:any = useMemo(
    () => ({
      from: 0,
      count: 10,
      "loanType-eq": "businessLoan",
      "callbackInternalStatus-eq": 1,
      "callbackInternalStatus-or": null,
      ...(isSourcedRole && user?.id ? { "sourcedBy-eq": user.id } : {}),
    }),
    [isSourcedRole, user]
  );

  // ------------------------------
  //   FORMIK (Only Stores Values)
  // ------------------------------
  const formik = useFormik({
    initialValues: {
      ...initialFilter,
      "businessName-like": null,
      "callBackId-like": null,
      "createdOn-gte": null,
      "createdOn-lte": null,
      "createdOn-like": null,
      "createdBy-like": null,
      "lastUpdatedOn-gte": null,
      "lastUpdatedOn-lte": null,
    },
    onSubmit: () => {},
  });

  // ----------------------------------------
  // FETCH INITIAL DATA ONLY ONCE
  // ----------------------------------------
  const initialDataFetch = useCallback(() => {
    dispatch(fetchCallbacks(initialFilter));
    dispatch(fetchCallbacksFilterCount(initialFilter));
  }, [dispatch, initialFilter]);

  useEffect(() => {
    initialDataFetch();
    dispatch(fetchUsers(0));
  }, []);

  // ----------------------------------------
  // APPLY FILTERS (CALLED WHEN USER PRESSES APPLY)
  // ----------------------------------------
  const applyFilters = useCallback(() => {
    const filters = cleanObject(formik.values);

 
    

    dispatch(fetchCallbacks(filters));
    dispatch(fetchCallbacksFilterCount(filters));

    setShowFilters(false);
  }, [formik.values, dispatch]);



useEffect(() => {
   const filters = cleanObject(formik.values);

 
    

    dispatch(fetchCallbacks(filters));
    dispatch(fetchCallbacksFilterCount(filters));
},[formik?.values])
  console.log('formikupdted',formik?.values);
  

  // ----------------------------------------
  // RESET FILTERS
  // ----------------------------------------
  const resetFilters = useCallback(() => {
    formik.setValues({ ...initialFilter });
    setShowFilters(false);
  }, [initialFilter]);

  // ----------------------------------------
  // SEARCH (Debounced)
  // ----------------------------------------
  const searchTimeoutRef = useRef<any>(null);

  const handleSearch = (value: any) => {
    const newFilters = {
      ...initialFilter,
      "businessName-like": value,
    };

    const filtered = filterEmptyKeys(newFilters);

    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    searchTimeoutRef.current = setTimeout(() => {
      dispatch(fetchCallbacks(filtered));
      dispatch(fetchCallbacksFilterCount(filtered));
    }, 400);
  };

  // ----------------------------------------
  // PAGINATION
  // ----------------------------------------
  const handlePrevPage = useCallback(() => {
    if (page === 1) return;
    setPage(page - 1);

    const updated = { ...formik.values, from: (page - 2) * formik.values.count };

    dispatch(fetchCallbacks(updated));
  }, [page, formik.values]);

  const handleNextPage = useCallback(() => {
    const maxPage = Math.ceil((callBackTypeCount || 0) / formik.values.count);
    if (page >= maxPage) return;

    setPage(page + 1);

    const updated = { ...formik.values, from: page * formik.values.count };

    dispatch(fetchCallbacks(updated));
  }, [page, callBackTypeCount, formik.values]);

  return {
    formik,
    loanType: loanTypeJson,
    resetFilters,
    users,
    showFilters,
    setShowFilters,
    callbacks,
    callBackTypeCount,
    loading: callbackloading,
    page,
    setPage,
    handlePrevPage,
    handleNextPage,
    handleSearch,
    applyFilters, // ⭐ NEW FUNCTION
    isSourcedRole
  };
}
