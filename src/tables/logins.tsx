import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import LoginsCard from '../components/logins/card';
import { loanTypeJson } from '../constants/loanType';
import {
  fetchLeads,
  fetchLeadsCount,
  fetchLoanLeads,
  fetchLoanLeadsCount,
} from '../features/leads/slice';
import LeadsListPageFilters from '../filters/leadsListPage';
import PaginationContainer from '../filters/paginationContainer';
import { useAppDispatch, useAppSelector } from '../hooks/hook';
import Breadcrumb from '../layout/Breadcrumb';
import SectionHeader from '../layout/SectionHeader';
import { RootState } from '../store/store';
import ReusableShimmer from '../ui/reUsableShimmer';
import { cleanObject } from '../utills/cleanObject';

export default function LoginsList({ loanType }: any) {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();
  const { leads, leadsLoading, leadsCount } = useAppSelector(
    (state: RootState) => state.leads
  );

  const [selectedValue, setSelectedValue] = useState('businessLoan');
  const [openFilters, setOpenFilters] = useState(false);
  const [from, setFrom] = useState(0);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [search,setSearch] = useState('')

  const filters = useMemo(() => {
    if (selectedValue === 'businessLoan') {
      return {
        from,
        count,
        'leadInternalStatus-eq': 11,
        "businessName-like":search
      };
    }

    return {
      from,
      count,
      'leadInternalStatus-eq': 11,
      'loanType-eq': selectedValue,
            "contactPerson-like":search
    };
  }, [from, selectedValue,search]);

  useEffect(() => {
    if (selectedValue === 'businessLoan') {
      dispatch(fetchLeads(cleanObject( filters)));
      dispatch(fetchLeadsCount(cleanObject( filters)));
    } else {
      dispatch(fetchLoanLeads(cleanObject( filters)));
      dispatch(fetchLoanLeadsCount(cleanObject( filters)));
    }
  }, [dispatch, from, selectedValue,search]);

  const handlePrevPage = () => {
    if (page !== 1) {
      const tempPage = (page - 2) * count;
      setFrom(tempPage);
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    const tempPage = page * count;
    if (tempPage <= (leadsCount || 0)) {
      setFrom(tempPage);
      setPage(page + 1);
    }
  };

  const applyFilters = (filter: any) => {
    const reqFilters = { ...filter, ...filters };
    dispatch(fetchLeads(reqFilters));
    dispatch(fetchLeadsCount(reqFilters));
  };

  const renderItem = ({ item }: { item: any }) => {
    return <LoginsCard item={item} selectedValue={selectedValue} />;
  };

  const shimmerPlaceholder = () => (
    <View style={{ paddingVertical: 10 }}>
      {Array.from({ length: 5 }).map((_, idx) => (
        <ReusableShimmer
          key={idx}
          width={'100%'}
          height={80}
          style={{ marginBottom: 12, borderRadius: 10 }}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Breadcrumb title="Logins" onBack={() => navigation.goBack()} />

      <View style={styles.innerContainer}>
        <SectionHeader
          title=""
          onFilterPress={() => setOpenFilters(true)}
          onSearch={(txt: any) => {setSearch(txt)}}
          dropdown1={{
            selectKey: 'name',
            value: selectedValue,
            options: loanTypeJson || [],
            onChange: setSelectedValue,
            placeholder: 'Select Business type',
            count: leadsCount || 0,
            size: 'small',
          }}
          dropdown2={null}
        />

        <View style={styles.listContainer}>
          {leadsLoading || loading ? (
            shimmerPlaceholder()
          ) : (
            <FlatList
              data={leads}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              ListEmptyComponent={<Text>No leads found</Text>}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}
        </View>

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  innerContainer: {
    flex: 1,
    padding: 12,
  },

  listContainer: {
    flex: 1,
    marginTop: 10,
  },
});
