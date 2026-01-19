import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import { RootState } from "../store/store";

import FipCard from "../components/fip/card";
import { loanTypeJson } from "../constants/loanType";
import { getFipCount, getFipData, getPFipCount, getPFipData } from "../features/fip/slice";
import LeadsListPageFilters from "../filters/leadsListPage";
import PaginationContainer from "../filters/paginationContainer";
import Breadcrumb from "../layout/Breadcrumb";
import SectionHeader from "../layout/SectionHeader";
import ReusableShimmer from "../ui/reUsableShimmer";

export default function FipTable({ loanType }: any) {
  const dispatch = useAppDispatch();
  const navigation: any = useNavigation();
console.log('fippage');

  const {
    data: leads = [],
    count: fipCount = 0,
    dataLoading,
    countLoading,
  } = useAppSelector((state: RootState) => state.fip);

  const [selectedValue, setSelectedValue] = useState("businessLoan");
  const [openFilters, setOpenFilters] = useState(false);

  const [from, setFrom] = useState(0);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(10);
  const [selectedType,setSelectedType] = useState('employed')

  let empType = [{id:'employed',name:'employed'},{id:'self-employed',name:'self-employed'}]

  const loading = useMemo(() => {
    return dataLoading || countLoading;
  }, [dataLoading, countLoading]);

  // ---------------------------
  // SAFE FILTERS
  // ---------------------------
  const filters = useMemo(() => {

    if (selectedValue == 'businessLoan') {
       return {
      from,
      count,
    };
    }

    return {
      'loanType-eq': selectedValue,
      'employmentStatus-eq':selectedType,
      from,
      count,
    };
  }, [selectedValue, from, count,selectedType]);

  useEffect(() => {
    if (selectedValue == 'businessLoan'){
    dispatch(getFipCount(filters))
    dispatch(getFipData(filters))
}
else {

  console.log(filters);
  

  dispatch(getPFipCount(filters))
  dispatch(getPFipData(filters))
}
  },[dispatch,filters])


  // ---------------------------
  // PAGINATION HANDLERS
  // ---------------------------

  const handlePrevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      setFrom((newPage - 1) * count);
    }
  };

  const handleNextPage = () => {
    const nextStart = page * count;

    if (nextStart < fipCount) {
      const newPage = page + 1;
      setPage(newPage);
      setFrom((newPage - 1) * count);
    }
  };

   const applyFilters = (filter:any) => {
  
        const reqFilters = {
          ...filter,
          ...filters
        }
      if (selectedValue == 'businessLoan'){
    dispatch(getFipCount(reqFilters))
    dispatch(getFipData(reqFilters))
}
else {

  console.log(reqFilters);
  

  dispatch(getPFipCount(reqFilters))
  dispatch(getPFipData(reqFilters))
}
    }

  // ---------------------------
  // RENDER ITEM
  // ---------------------------

  const renderItem = ({ item }: { item: any }) => {
    return (
     <FipCard item={item}/>
    );
  };

  // ---------------------------
  // SHIMMER PLACEHOLDER
  // ---------------------------
 
  const shimmerPlaceholder = () => (
    <View style={{ paddingVertical: 10 }}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer
          key={idx}
          width={"100%"}
          height={80}
          style={{ marginBottom: 10, borderRadius: 8 }}
        />
      ))}
    </View>
  );

  return (
    <View style={{flex:1,}}>

      <Breadcrumb 
      title="Files In Progress"
      onBack={() => navigation.navigate('fipList') }
      />
  <View style={{flex:1,padding:12}} >
      <SectionHeader
            title=""
          
            onFilterPress={() => setOpenFilters(!openFilters) }
            onSearch={(txt:any) => console.log("Searching:", txt)}
          
            dropdown1={{
              selectKey:'name',
              value: selectedValue,
              options: loanTypeJson || [],
              onChange: setSelectedValue ,
              placeholder:"Select Business type",
              count:fipCount || 0,
              size:'small'
            }}
          
            dropdown2={ ['businessLoan','personalLoan']?.includes( selectedValue) ? 
              null
              :
              {
              selectKey:'name',
              value: selectedType,
              options: empType || [],
              onChange: setSelectedType ,
              placeholder:"Select type",
              
              size:'small'
            }
            }
          />

            {loading ? (
        shimmerPlaceholder()
      ) : (
        <FlatList
          data={leads}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          ListEmptyComponent={<Text>No leads found</Text>}
        />
      )}

         {/* PAGINATION */}
      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={count}
        totalCount={fipCount}
      />
  </View>
     
      {/* LIST */}
    

   

      {/* FILTERS SCREEN */}
      <LeadsListPageFilters
        open={openFilters}
        handler={() => setOpenFilters(false)}
        applyFilters={applyFilters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
});
