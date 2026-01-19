import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react'
import { FlatList, View } from 'react-native'
import BankersCard from '../components/bankers/bankerCard'
import { projectConstantsLocal } from '../constants/projectConstants'
import BankersPageFilters from '../filters/bankersListPage'
import PaginationContainer from '../filters/paginationContainer'
import { useBankers } from '../hooks/useBankers'
import Breadcrumb from '../layout/Breadcrumb'
import SectionHeader from '../layout/SectionHeader'
import ReusableShimmer from '../ui/reUsableShimmer'


const BankersList = () => {
  const navigation: any = useNavigation()
  const {
    formik,
    bankers,
    loading,
    resetFilters,
    showFilters,
    setShowFilters,
    bankersCount,
    handlePrevPage,
    handleNextPage,
    page,
    applyFilters,
  } = useBankers()

  const renderItem = ({ item }: any) => <BankersCard item={item} />

  const ShimmerPlaceholder = React.memo(() => (
    <View style={{ paddingVertical: 10 }}>
      {[...Array(5)].map((_, idx) => (
        <ReusableShimmer
          key={idx}
          width={'100%'}
          height={80}
          style={{ marginBottom: 10, borderRadius: 8 }}
        />
      ))}
    </View>
  ))
const [selectValue,setSelectedValue] = useState(0)
  return (
    <View style={{ flex: 1 }}>
      <Breadcrumb title="Leaders" onBack={() => navigation.goBack()} />

      {/* Content Container */}
      <View style={{ flex: 1, padding: 12 }}>
        <SectionHeader
          title=""
          showAdd={true}
          onAddPress={() => navigation.navigate('CreateBanker')}
          showFilter={false}
          onSearch={(txt: any) => formik.setFieldValue('name-like',txt)}
          dropdown1={{
            selectKey: 'id',
            value: selectValue,
            options: projectConstantsLocal.BANKERS_STATUS || [],
            onChange: (value: any) =>{
              
setSelectedValue(value)
              if (value == 0) {
formik?.setFieldValue('bankerInternalStatus-eq', null)
formik?.setFieldValue('bankerInternalStatus-or', '1,2')
              }else {
              formik?.setFieldValue('bankerInternalStatus-eq', value)}},
            placeholder: 'Select Lenders Type',
            count: bankersCount || 0,
            size: 'small',
          }}
          dropdown2={null}
        
        />

        {/* List Area (flex:1) */}
        <View style={{ flex: 1 }}>
          {loading ? (
            <ShimmerPlaceholder />
          ) : (
            <FlatList
              data={bankers || []}
              keyExtractor={(item, index) => {
                const key = item?.id ?? item?._id ?? index;
                return String(key);
              }}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}
        </View>

        {/* Pagination - Fixed at Bottom */}
        <PaginationContainer
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
          page={page}
          count={10}
          totalCount={bankersCount}
        />
      </View>

      {/* Filter Modal */}
      <BankersPageFilters
        open={showFilters}
        handler={() => setShowFilters(!showFilters)}
        applyFilters={applyFilters}
      />
    </View>
  )
}

export default BankersList
