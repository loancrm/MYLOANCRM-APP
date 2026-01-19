import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import LeadsCard from "../components/leads/leadCard";
import { loanTypeJson } from "../constants/loanType";

import { fetchLeads, fetchLeadsCount, fetchLoanLeads, fetchLoanLeadsCount } from "../features/rejects/slice";
import LeadsListPageFilters from "../filters/leadsListPage";
import PaginationContainer from "../filters/paginationContainer";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import useDecodedUser from "../hooks/useDecodedUser";
import SectionHeader from "../layout/SectionHeader";
import { RootState } from "../store/store";
import EmptyState from "../ui/emptyState";
import ReusableShimmer from "../ui/reUsableShimmer";
import { cleanObject } from "../utills/cleanObject";
import { filterEmptyKeys } from "../utills/filterEmptyKeys";

const LeadsList = React.memo(({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const { leads, leadsLoading, leadsCount } = useAppSelector(
    (state: RootState) => state.rejected
  );

  const [selectedValue, setSelectedValue] = useState("businessLoan");
  const [openFilters, setOpenFilters] = useState(false);
  const [from, setFrom] = useState(0);
  const [page, setPage] = useState(1);
  const [count] = useState(10);
  const [loading, setLoading] = useState(false); 

  const { user, loading: uLoading } = useDecodedUser();

  const userRole = useMemo(
    () => (user?.userType ? user.userType.toString() : ""),
    [user, uLoading]
  );

  const isBusinessLoan = selectedValue === "businessLoan";
  const isSourcedRole = userRole === "3";

  const filters = useMemo(
    () =>
      cleanObject({ 
        from,
        count,
        "leadInternalStatus-eq": 1,
        ...(isBusinessLoan ? {} : { "loanType-eq": selectedValue }),
        ...(isSourcedRole && user?.id ? { "sourcedBy-eq": user.id } : {}),
      }),
    [from, count, selectedValue, isBusinessLoan, isSourcedRole, user?.id]
  );

  const fetchList = useCallback(
    (payload: any) => {
      if (isBusinessLoan) {
        dispatch(fetchLeads(payload));
        dispatch(fetchLeadsCount(payload));
      } else {
        dispatch(fetchLoanLeads(payload));
        dispatch(fetchLoanLeadsCount(payload));
      }
    },
    [dispatch, isBusinessLoan]
  );

  // Initial + pagination + loanType change
  useEffect(() => {
    fetchList(filters);
  }, [fetchList, filters]);

  // Refetch after card updates
  const refetch = useCallback(() => {
    fetchList(filters);
  }, [fetchList, filters]);

  // ------- Search with debounce --------
  const searchTimeoutRef = useRef<any>(null);

  const handleSearch = useCallback(
    (value: string) => {
      const currentFilters = {
        ...filters,
        "name-like": value,
      };

      const filtered = filterEmptyKeys(cleanObject(currentFilters));

      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }

      searchTimeoutRef.current = setTimeout(() => {
        fetchList(filtered);
      }, 400);
    },
    [filters, fetchList]
  );

  useEffect(
    () => () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    },
    []
  );

  // ------- Pagination --------
  const handlePrevPage = () => {
    if (page === 1) return;
    const nextFrom = (page - 2) * count;
    setFrom(nextFrom);
    setPage(page - 1);
  };

  const handleNextPage = () => {
    const nextFrom = page * count;
    if (nextFrom <= (leadsCount || 0)) {
      setFrom(nextFrom);
      setPage(page + 1);
    }
  };

  // ------- Filter modal apply --------
  const applyFilters = (extraFilters: any) => {
    const reqFilters = cleanObject({
      ...filters,
      ...extraFilters,
      from, // preserve pagination base
      count,
    });
    fetchList(reqFilters);
  };

  const renderItem = ({ item }: { item: any }) => (
    <LeadsCard
      item={item}
      navigation={navigation}
      loanType={selectedValue}
      refetch={refetch}
      setLoading={setLoading}
      from={from}
      count={count}
      selectedValue={selectedValue}
    />
  );

  const shimmerPlaceholder = () => (
    <View style={styles.shimmerWrapper}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer
          key={idx}
          width={"100%"}
          height={80}
          style={styles.shimmerItem}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionHeader
        title=""
        showAdd
        onAddPress={() =>
          navigation.navigate("AddLeads", {
            loanType: selectedValue,
            leadId: null,
          })
        }
        onFilterPress={() => setOpenFilters(!openFilters)}
        onSearch={handleSearch}
        dropdown1={{
          selectKey: "name",
          value: selectedValue,
          options: loanTypeJson || [],
          onChange: (val: string) => {
            setSelectedValue(val);
            setPage(1);
            setFrom(0);
          },
          placeholder: "Select Business type",
          count: leadsCount || 0,
          size: "small",
        }}
        dropdown2={null}
      />

      {leadsLoading || loading ? (
        shimmerPlaceholder()
      ) : (
        <FlatList
          data={leads}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={
            leads?.length ? styles.listContent : styles.emptyListContent
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <EmptyState
              title="No Leads"
              subtitle="Start by adding your first lead"
              icon="text-account"
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={count}
        totalCount={leadsCount}
      />

      <LeadsListPageFilters
        open={openFilters}
        handler={() => setOpenFilters(!openFilters)}
        applyFilters={applyFilters}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    paddingBottom: 4,
    backgroundColor: "#f4f6fb",
  },
  shimmerWrapper: {
    paddingVertical: 10,
  },
  shimmerItem: {
    marginBottom: 10,
    borderRadius: 10,
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  separator: {
    height: 10,
  },
});

export default LeadsList;
