import { useEffect, useMemo, useState } from "react";
import {
  getFiledCount,
  getFiles,
  getLoanFiles,
  getLoanFilesCount,
} from "../features/files/slice";
import { RootState } from "../store/store";
import { cleanObject } from "../utills/cleanObject";
import { getFirstDays } from "../utills/getFirstDays";
import { useAppDispatch, useAppSelector } from "./hook";
import useDecodedUser from "./useDecodedUser";

export function useFilesList(navigation: any) {
  const dispatch = useAppDispatch();
  const [loanType, setLoanType] = useState("businessLoan");

  const { thisMonth, nextMonth } = getFirstDays();

  const {
    filesData,
    filesDataLoading,
    filesDataError,
    loanFilesData,
    loanFilesDataLoading,
    loanFilesDataError,
    filesCount,
    filesCountLoading,
    loanFilesCount,
    loanFilesCountLoading,
  } = useAppSelector((state: RootState) => state.files);

  const { user, loading: userLoading } = useDecodedUser();
  const isSourcedRole = useMemo(
    () => user?.userType?.toString() === "3",
    [user?.userType]
  );

  // -----------------------------
  // PAGINATION + SEARCH
  // -----------------------------
  const [from, setFrom] = useState(0);
  const [page, setPage] = useState(1);
  const count = 10; // constant everywhere
  const [search, setSearch] = useState("");
  const [openFilters, setOpenFilters] = useState(false);

  // -----------------------------
  // SELECT ACTIVE DATA STATE
  // -----------------------------
  const data = useMemo(
    () => (loanType === "businessLoan" ? filesData : loanFilesData),
    [filesData, loanFilesData, loanType]
  );

  const error = useMemo(
    () =>
      loanType === "businessLoan" ? filesDataError : loanFilesDataError,
    [filesDataError, loanFilesDataError, loanType]
  );

  const loading = useMemo(
    () =>
      filesDataLoading ||
      filesCountLoading ||
      loanFilesDataLoading ||
      loanFilesCountLoading,
    [
      filesDataLoading,
      filesCountLoading,
      loanFilesDataLoading,
      loanFilesCountLoading,
    ]
  );

  // -----------------------------
  // BUILD FILTERS
  // -----------------------------
  const filters = useMemo(() => {
    const base = {
      from,
      count,
      "leadInternalStatus-eq": 3,
      ...(isSourcedRole && user?.id ? { "sourcedBy-eq": user.id } : {}),
    };

    if (loanType === "businessLoan") {
      return cleanObject({
        ...base,
        "docs.createdOn-gte": thisMonth,
        "docs.createdOn-lte": nextMonth,
        "businessName-like": search,
      });
    }

    return cleanObject({
      ...base,
      "loanType-eq": loanType,
      "contactPerson-like": search,
    });
  }, [
    loanType,
    from,
    count,
    search,
    isSourcedRole,
    user?.id,
    thisMonth,
    nextMonth,
  ]);

  // -----------------------------
  // FETCH FUNCTION (SUPER CLEAN)
  // -----------------------------
  const fetchData = (f: any) => {
    if (loanType === "businessLoan") {
      dispatch(getFiles(f));
      dispatch(getFiledCount(f));
    } else {
      dispatch(getLoanFiles(f));
      dispatch(getLoanFilesCount(f));
    }
  };

  // -----------------------------
  // AUTO FETCH ON FILTER CHANGE
  // -----------------------------
  useEffect(() => {
    fetchData(filters);
  }, [filters, loanType]);

  // -----------------------------
  // APPLY FILTERS (from UI modal)
  // -----------------------------
  const applyFilters = (extraFilters: any) => {
    const merged = cleanObject({
      ...filters,
      ...extraFilters,
    });
    fetchData(merged);
  };

  // -----------------------------
  // REFETCH (RESET)
  // -----------------------------
  const refetch = () => {
    setPage(1);
    setFrom(0);
    fetchData({ ...filters, from: 0 });
  };

  // -----------------------------
  // PAGINATION
  // -----------------------------
  const totalCount =
    loanType === "businessLoan" ? filesCount : loanFilesCount;

  const handleNextPage = () => {
    const nextFrom = page * count;
    if (nextFrom < (totalCount || 0)) {
      setFrom(nextFrom);
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      const prevFrom = (page - 2) * count;
      setFrom(prevFrom);
      setPage(page - 1);
    }
  };

  return {
    data,
    loading,
    error,
    loanType,
    setLoanType,
    refetch,
    page,
    count,
    from,
    handleNextPage,
    handlePrevPage,
    countDt: totalCount,
    applyFilters,
    openFilters,
    setOpeFilters: setOpenFilters,
    setSearch,
  };
}
