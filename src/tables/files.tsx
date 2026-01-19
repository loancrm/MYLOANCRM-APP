import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import FilesCard from "../components/files/filesCard";
import { loanTypeJson } from '../constants/loanType';
import LeadsListPageFilters from '../filters/leadsListPage';
import PaginationContainer from '../filters/paginationContainer';
import { useFilesList } from "../hooks/useFilesList";
import Breadcrumb from '../layout/Breadcrumb';
import SectionHeader from '../layout/SectionHeader';
import ReusableShimmer from '../ui/reUsableShimmer';

const FilesTable = React.memo((navigation:any) => {
    const nav:any = useNavigation()
    const {data,loading,error,loanType,setLoanType,refetch,page,count,from,handleNextPage,handlePrevPage,countDt,applyFilters,openFilters,setOpeFilters,setSearch} = useFilesList(navigation)

     const renderItem = ({ item }: { item: any }) => (
        <FilesCard 
        item={item}
        refetch={refetch} 
        loanType={loanType}
    
        /> 
     )

       const shimmerPlaceholder = () => (
    <View style={{ paddingVertical: 10 }}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer key={idx} width={'100%'} height={80} style={{ marginBottom: 10, borderRadius: 8 }} />
      ))}
    </View>
  );

  return (
  <View style={styles.container}>
    
    {/* Breadcrumb */}
    <Breadcrumb 
      title='Files'
      onBack={() => nav.goBack()}
    />

    {/* Main Content */}
    <View style={styles.contentWrapper}>

      {/* Header + Filters */}
      <SectionHeader
        title=""
        onFilterPress={() => {setOpeFilters(!openFilters)}}
        onSearch={(txt: any) =>

          setSearch(txt)
        }
        dropdown1={{
          selectKey: 'name',
          value: loanType,
          options: loanTypeJson || [],
          onChange: setLoanType,
          placeholder: "Select Loan type",
          count: countDt || 0,
          size: 'small'
        }}
        dropdown2={null}
      />

      {/* List / Shimmer */}
      <View style={styles.listContainer}>
        {loading ? (
          shimmerPlaceholder()
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id?.toString()}
            renderItem={renderItem}
            ListEmptyComponent={<Text>No files found</Text>}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>

    {/* Pagination Fixed at Bottom */}
    <View style={styles.paginationWrapper}>
      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={count}
        totalCount={countDt}
      />

        <LeadsListPageFilters 
      open={openFilters}
      handler={() => setOpeFilters(!openFilters)}
      applyFilters = {applyFilters}
      />
    </View>

  </View>
);

})

export default FilesTable

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },

  contentWrapper: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 10,
  },

  listContainer: {
    flex: 1,
    marginTop: 10,
  },

  paginationWrapper: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderColor: "#e5e5e5",
    backgroundColor: "#fff",
  },
});
