import { useNavigation } from "@react-navigation/native";
import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import CardCredentials from "../components/creditEvalluation/card";
import { loanTypeJson } from "../constants/loanType";
import {
  fetchCreditLeads,
  fetchCreditLeadsCount,
  fetchCreditLoanLeads,
  fetchCreditLoanLeadsCount,
} from "../features/creditEvaluation/slice";
import LeadsListPageFilters from "../filters/leadsListPage";
import PaginationContainer from "../filters/paginationContainer";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import Breadcrumb from "../layout/Breadcrumb";
import SectionHeader from "../layout/SectionHeader";
import { RootState } from "../store/store";
import ReusableShimmer from "../ui/reUsableShimmer";
import { cleanObject } from "../utills/cleanObject";

const CreditEvaluationList = React.memo(() => {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();

  const [openFilters, setOpenFilters] = useState(false);
  const [page, setPage] = useState(1);
  const count = 10;
  const [loanType, setLoanType] = useState("businessLoan");

  const {
    creditLeads,
    creditLeadsLoan,
    creditLeadsLoanCount,
    creditLeadsLoading,
    creditLeadsCount,
    creditLeadsCountLoading,
  } = useAppSelector((state: RootState) => state.credit);

  // ---------------- FORMik ----------------
  const formik = useFormik({
    initialValues: {
      from: 0,
      count: 10,
      "leadInternalStatus-eq": 5,
    },
    enableReinitialize: true,
    onSubmit: () => {},
  });

  // --------------- DATA MEMO ----------------
  const data = useMemo(() => {
    return loanType === "businessLoan"
      ? creditLeads || []
      : creditLeadsLoan || [];
  }, [creditLeads, creditLeadsLoan, loanType]);

  const dataCount = useMemo(() => {
    return loanType === "businessLoan"
      ? creditLeadsCount || 0
      : creditLeadsLoanCount || 0;
  }, [creditLeadsCount, creditLeadsLoanCount, loanType]);

  const loading = useMemo(
    () => creditLeadsCountLoading || creditLeadsLoading,
    [creditLeadsCountLoading, creditLeadsLoading]
  );
const [search,setSearch] = useState('')
  // ---------------- API FETCH ----------------
  useEffect(() => {
    let filters:any = {
      ...formik.values,
      from: (page - 1) * count,
      count,
    };


   

    if (loanType === "businessLoan") {
       if (search?.length > 0) {
        filters['businessName-like'] = search
    }
      dispatch(fetchCreditLeads(cleanObject(filters)));
      dispatch(fetchCreditLeadsCount(cleanObject(filters)));
    } else {
      let reqData:any = {
        ...filters,
        "loanType-eq": loanType,
      };

        if (search?.length > 0) {
        reqData['contactPerson-like'] = search
    }

      dispatch(fetchCreditLoanLeads(cleanObject(reqData)));
      dispatch(fetchCreditLoanLeadsCount(cleanObject(reqData)));
    }
  }, [dispatch, loanType, page, formik.values,search]);

  // ---------------- APPLY FILTERS ----------------
  const applyFilters = (filter: any) => {
    formik.setValues({
      ...formik.values,
      ...filter,
      from: 0,
      count,
    });

    setPage(1);
  };

  // ---------------- REFRESH DATA ----------------
  const refetchData = () => {
    const filters = {
      ...formik.values,
      from: (page - 1) * count,
      count,
    };

    if (loanType === "businessLoan") {
      dispatch(fetchCreditLeads(cleanObject(filters)));
      dispatch(fetchCreditLeadsCount(cleanObject(filters)));
    } else {
      const reqData = {
        ...filters,
        "loanType-eq": loanType,
      };

      dispatch(fetchCreditLoanLeads(cleanObject(reqData)));
      dispatch(fetchCreditLoanLeadsCount(cleanObject(reqData)));
    }
  };

  // ---------------- PAGINATION ----------------
  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    const totalPages = Math.ceil((dataCount || 0) / count);
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  // ---------------- SHIMMER ----------------
  const shimmerPlaceholder = () => (
    <View style={{ paddingVertical: 10 }}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer
          key={idx}
          width={"100%"}
          height={120}
          style={{ marginBottom: 16, borderRadius: 12 }}
        />
      ))}
    </View>
  );

  // ---------------- RENDER ITEM ----------------
  const renderItem = ({ item }: any) => (
    <CardCredentials item={item} refetchData={refetchData} />
  );

  return (
    <View style={{ flex: 1, flexDirection: "column" }}>
      <Breadcrumb title="Credit Evaluation" />

      <View style={{ flex: 1, padding: 12 }}>
        <SectionHeader
          title=""
          onFilterPress={() => setOpenFilters(!openFilters)}
          onSearch={(txt: any) => {setSearch(txt)} }
          dropdown1={{
            selectKey: "name", 
            value: loanType,
            options: loanTypeJson || [],
            onChange: (val: any) => {
              setLoanType(val);
              setPage(1);
            },
            placeholder: "Select Business type",
            count: dataCount || 0,
            size: "small",
          }}
          dropdown2={null}
        />

        {loading ? (
          shimmerPlaceholder()
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            ListEmptyComponent={
              <Text
                style={{
                  textAlign: "center",
                  marginTop: 20,
                  color: "#999",
                }}
              >
                No leads found
              </Text>
            }
            contentContainerStyle={{ paddingBottom: 72, paddingTop: 12 }}
          />
        )}

        <PaginationContainer
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
          page={page}
          count={count}
          totalCount={dataCount}
        />

        <LeadsListPageFilters
          open={openFilters}
          handler={() => setOpenFilters(!openFilters)}
          applyFilters={applyFilters}
        />
      </View>
    </View>
  );
});

export default CreditEvaluationList;
