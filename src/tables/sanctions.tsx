import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { loanTypeJson } from '../constants/loanType'
import { getloanSanctionsList, getloanSanctionsListCount, getSanctionLeadCount, getSanctionLeadData } from '../features/sanctions/slice'
import LeadsListPageFilters from '../filters/leadsListPage'
import PaginationContainer from '../filters/paginationContainer'
import { useAppDispatch, useAppSelector } from '../hooks/hook'
import Breadcrumb from '../layout/Breadcrumb'
import SectionHeader from '../layout/SectionHeader'
import { RootState } from '../store/store'
import ReusableShimmer from '../ui/reUsableShimmer'
import { cleanObject } from '../utills/cleanObject'
export default function SanctionsTable() {
    const dispatch = useAppDispatch()
    const navigation:any = useNavigation()
    let empType = [{id:'employed',name:'employed'},{id:'self-employed',name:'self-employed'}]
    const {sanctionLeadCount,sanctionLeadLoading,sanctionLead,sanctionLeadCountLoading} = useAppSelector((state:RootState) => state.sanction)
  const [selectedValue, setSelectedValue] = useState('businessLoan')
  const [selectedType,setSlectedType] = useState('employed')
  const [openFilters,setOpeFilters] = useState(false)
  const [from,setFrom] = useState(0)
  const [page,setPage] = useState(1)
  const [count,setCount] = useState(10) 
  const [search,setSearch] = useState('')
    const loading = useMemo(() => {
        return sanctionLeadCountLoading || sanctionLeadLoading
    },[sanctionLeadCountLoading,sanctionLeadLoading])

    const filters = useMemo(() => {
  
      if (selectedValue == 'businessLoan') {
        return {
           from,
        count,
             "businessName-like":search
        }
      }
  else {
      return {
        from,
        count,
        'loanType-eq':selectedValue,
        'employmentStatus-eq':selectedType,
           "contactPerson-like":search
      }}
  
    },[from,selectedValue,selectedType,search])


      useEffect(() => {
    
        if (selectedValue == 'businessLoan') {
      dispatch(getSanctionLeadCount(cleanObject( filters)));
        dispatch(getSanctionLeadData(cleanObject( filters)))
        }
        else {

          console.log('loantypefilter',cleanObject( filters));
          

            dispatch(getloanSanctionsListCount(cleanObject( filters)));
        dispatch(getloanSanctionsList(cleanObject( filters)))
        }
    
      
      }, [dispatch,from,selectedValue,selectedType,filters]);



        const handlePrevPage = () => {
  if (page !== 1) {
    const tempPage = ((page - 1) - 1) * count

    setFrom(tempPage)
    setPage(page - 1)
  } 
}

const handleNextPage = () => {
   const tempPage = (page) * count

   if (tempPage <= (sanctionLeadCount || 0) ) {

    setFrom(tempPage)
    setPage(page + 1)}

}

  const applyFilters = (filter:any) => {

      const reqFilters = {
        ...filter,
        ...filters
      }

   
        if (selectedValue == 'businessLoan') {
      dispatch(getSanctionLeadCount(reqFilters));
        dispatch(getSanctionLeadData(reqFilters))
        }
        else {

          console.log('loantypefilter',reqFilters);
          

            dispatch(getloanSanctionsListCount(reqFilters));
        dispatch(getloanSanctionsList(reqFilters))
        }
  }

 const renderItem = ({ item }: { item: any }) => {

  console.log('renditem',item);
  

  return (
    <TouchableOpacity

    onPress={() => {

      if (item?.loanType) {
 navigation.navigate('SanctionsForm',{leadId:item?.leadId,loanType:item?.loanType})
      }
      else {

        navigation.navigate('SanctionsForm',{leadId:item?.id,loanType:null})
    }}}
      style={styles.card}
      activeOpacity={0.8}
    >
      {/* Top Row */}
      <View style={styles.row}>
        <Text style={styles.title}>{item.businessName || 'N/A'}</Text>
        <Text style={styles.subId}>#{item.customId || item.leadId}</Text>
      </View>

      {/* Middle Column */}
      <View style={{ marginTop: 6 }}>
        <Text style={styles.label}>Contact Person: <Text style={styles.value}>{item.contactPerson || 'N/A'}</Text></Text>
        <Text style={styles.label}>Phone: <Text style={styles.value}>{item.primaryPhone || 'N/A'}</Text></Text>
        <Text style={styles.label}>City: <Text style={styles.value}>{item.city || 'N/A'}</Text></Text>
      </View>

      {/* Bottom Row */}
      <View style={[styles.row, { marginTop: 8 }]}>
        <Text style={styles.amount}>
          Loan Req: {item.loanRequirement ? `₹${item.loanRequirement}` : 'N/A'}
        </Text>

        <Text style={styles.sanction}>
          Sanction: {item.sanctionedAmount ? `₹${item.sanctionedAmount}` : 'N/A'}
        </Text>
      </View>

      {/* Approval Date */}
      <Text style={styles.date}>
        Approved: {item.approvalDate || 'N/A'}
      </Text>
    </TouchableOpacity>
  );
};


  const shimmerPlaceholder = () => (
    <View style={{ paddingVertical: 10 }}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer key={idx} width={'100%'} height={80} style={{ marginBottom: 10, borderRadius: 8 }} />
      ))}
    </View>
  );

  return (
   <View style={{flex:1,}}>
    <Breadcrumb 
    title='Sanctions'
    onBack={() => navigation.navigate('SanctionsList')}
    />
    <View style={{flex:1,padding:12}} >
       <SectionHeader
          
            onFilterPress={() => setOpeFilters(!openFilters) }
            onSearch={(txt:any) => setSearch(txt)}
          
            dropdown1={{
              selectKey:'name',
              value: selectedValue,
              options: loanTypeJson || [],
              onChange: setSelectedValue ,
              placeholder:"Select Business type",
              count:sanctionLeadCount || 0,
              size:'small'
            }}
          
            dropdown2={

              ['homeLoan','lap','carLoan']?.includes( selectedValue) && 

{
              selectKey:'name',
              value: selectedType,
              options: empType || [],
              onChange: setSlectedType ,
              placeholder:"Select type",
             
              size:'small'
            }
            }
          />

  {
                  ( loading)
                    ? shimmerPlaceholder()
                    : <FlatList
                      data={sanctionLead}
                      keyExtractor={(item) => item.id.toString()}
                      renderItem={renderItem}
                      ListEmptyComponent={<Text>No leads found</Text>}
                    />
                }

                         <PaginationContainer
      handlePrevPage={handlePrevPage}
      handleNextPage={handleNextPage}
      page={page}
      count={count}
      totalCount={sanctionLeadCount}
      />
        </View>
   

         
   <LeadsListPageFilters 
      open={openFilters}
      handler={() => setOpeFilters(!openFilters)}
      applyFilters = {applyFilters}
      />
         
   </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 6,
  },
    card: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    flex: 1
  },
  subId: {
    fontSize: 13,
    fontWeight: '500',
    color: '#777',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555'
  },
  value: {
    fontSize: 13,
    fontWeight: '400',
    color: '#222'
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#444',
  },
  sanction: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0A7B34',
  },
  date: {
    marginTop: 6,
    fontSize: 12,
    color: '#666'
  }
});