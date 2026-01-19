import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { loanTypeJson } from '../constants/loanType'
import { getDisbCount, getDisbData, getLoanDisbCount, getLoanDisbData } from '../features/disbursals/slice'
import LeadsListPageFilters from '../filters/leadsListPage'
import PaginationContainer from '../filters/paginationContainer'
import { useAppDispatch, useAppSelector } from '../hooks/hook'
import Breadcrumb from '../layout/Breadcrumb'
import SectionHeader from '../layout/SectionHeader'
import { RootState } from '../store/store'
import ReusableShimmer from '../ui/reUsableShimmer'
import { cleanObject } from '../utills/cleanObject'
export default function DisbursalsTable() {
  const dispatch = useAppDispatch()
const navigation:any = useNavigation()
     const [selectedValue, setSelectedValue] = useState('businessLoan')
     const [openFilters,setOpeFilters] = useState(false)
     let empType = [{id:'employed',name:'employed'},{id:'self-employed',name:'self-employed'}]
   const [selectedType,setSlectedType] = useState('employed')
    const [search,setSearch] = useState('')
       const [from,setFrom]  = useState(0)
       const [page,setPage] = useState(1)
       const [count,setCount] = useState(10) 
  const {count:disbCount,countLoading,data,dataLoading} = useAppSelector((state:RootState) => state.disb)


    const loading = useMemo(() => {
          return countLoading || dataLoading
      },[countLoading,dataLoading])
  
  const filters = useMemo(() => {
  
      if (selectedValue == 'businessLoan') {
        return {
           from,
        count,
          "businessName-like":search
        }
      }
  
      return {
        from,
        count,
        'loanType-eq':selectedValue,
        'employmentStatus-eq':selectedType,
          "contactPerson-like":search
      }
  
    },[from,selectedValue,search])


          useEffect(() => {
        
            if (selectedValue == 'businessLoan') {
        dispatch(getDisbData(cleanObject( filters)))
    dispatch(getDisbCount(cleanObject( filters)))
            }
            else {
                dispatch(getLoanDisbData(cleanObject( filters)))
    dispatch(getLoanDisbCount(cleanObject( filters))) 
            }
        
          
          }, [dispatch,from,selectedValue,filters]);


                  const handlePrevPage = () => {
  if (page !== 1) {
    const tempPage = ((page - 1) - 1) * count

    setFrom(tempPage)
    setPage(page - 1)
  } 
}

const handleNextPage = () => {
   const tempPage = (page) * count

   if (tempPage <= (disbCount || 0) ) {

    setFrom(tempPage)
    setPage(page + 1)}

}

const applyFilters = (filter:any) => {

      const reqFilters = {
        ...filter,
        ...filters
      }

            if (selectedValue == 'businessLoan') {
        dispatch(getDisbData(reqFilters))
    dispatch(getDisbCount(reqFilters))
            }
            else {
                dispatch(getLoanDisbData(reqFilters))
    dispatch(getLoanDisbCount(reqFilters)) 
            }
  }


const renderItem = ({ item }: { item: any }) => {
  return (
    <TouchableOpacity
      style={styles.card}
    //   onPress={() => navigation.navigate('DisbursalDetails', { data: item })}
    >

        <View style={{flexDirection:"row",alignItems:'center',justifyContent:'flex-end',gap:4}} >
<TouchableOpacity 
style={{height:28,width:28}}
   onPress={() => navigation.navigate('DisbursalsDetails',{leadId: item?.loanType ? item?.leadId : item?.id,loanType:item?.loanType})}
  >
    <Icon name="bank-transfer" size={30} color="#1E90FF" />
    
    </TouchableOpacity>

    <TouchableOpacity 
   onPress={() => navigation.navigate('DisbursalsRevenue',{leadId:item?.loanType ? item?.leadId : item?.id,loanType:item?.loanType})}
  >
       <Icon name="chart-line" size={20} color="#32CD32" />
    </TouchableOpacity>
        </View>

          



      {/* Top Row: Business name + Custom ID */}
      <View style={styles.row}>
        <Text style={styles.title}>{item.businessName || '--'}</Text>
        <Text style={styles.subId}>{item.customId || item.leadId}</Text>
      </View>

      {/* Phone + City */}
      <View style={{ marginTop: 6 }}>
        <Text style={styles.label}>
          Phone: <Text style={styles.value}>{item.primaryPhone || '--'}</Text>
        </Text>

        <Text style={styles.label}>
          City: <Text style={styles.value}>{item.city || '--'}</Text>
        </Text>
      </View>

      {/* Loan & Disbursal Info */}
      <View style={{ marginTop: 8 }}>
        <Text style={styles.label}>
          Sanctioned Amount:{' '}
          <Text style={styles.sanction}>{item.sanctionedAmount || 0}</Text>
        </Text>

        <Text style={styles.label}>
          Disbursed Amount:{' '}
          <Text style={styles.amount}>{item.disbursedAmount || 0}</Text>
        </Text>
      </View>

      {/* Dates */}
      <View style={{ marginTop: 8 }}>
        <Text style={styles.date}>
          Approval Date: {item.approvalDate || '--'}
        </Text>
        <Text style={styles.date}>
          Disbursal Date: {item.disbursalDate || '--'}
        </Text>
      </View>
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
   <View style={{flex:1}}>
    <Breadcrumb 
    title='Disubursals'
    onBack={() => navigation.goBack()}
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
              count:disbCount || 0,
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
                      data={data}
                      keyExtractor={(item:any) => item.id.toString()}
                      renderItem={renderItem}
                      ListEmptyComponent={<Text>No leads found</Text>}
                    />
                }

                        <PaginationContainer
      handlePrevPage={handlePrevPage}
      handleNextPage={handleNextPage}
      page={page}
      count={count}
      totalCount={disbCount}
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