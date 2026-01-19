import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import IpAddressCard from '../components/ipAddress/ipAddressCard'
import { fetchIpAddress, fetchIpAddressCount } from '../features/ipAddress/slice'
import PaginationContainer from '../filters/paginationContainer'
import { useAppDispatch, useAppSelector } from '../hooks/hook'
import Breadcrumb from '../layout/Breadcrumb'
import SectionHeader from '../layout/SectionHeader'
import { RootState } from '../store/store'
import ReusableShimmer from '../ui/reUsableShimmer'

export default function IpaddressList() {

  const navigation: any = useNavigation()
  const dispatch = useAppDispatch()

  const {
    ipaddressList,
    ipaddressListLoading,
    ipaddressListError,
    ipaddressListCount
  } = useAppSelector((state: RootState) => state.ipaddress)

  const [from, setFrom] = useState(0)
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(10)

  let filters = useMemo(() => {
    return { from, count }
  }, [from])

  const handlePrevPage = () => {
    if (page !== 1) {
      const tempPage = ((page - 1) - 1) * count
      setFrom(tempPage)
      setPage(page - 1)
    }
  }

  const handleNextPage = () => {
    const tempPage = page * count
    if (tempPage <= (ipaddressListCount || 0)) {
      setFrom(tempPage)
      setPage(page + 1)
    }
  }

  useEffect(() => {
    dispatch(fetchIpAddress(filters))
    dispatch(fetchIpAddressCount(filters))
  }, [dispatch, filters])

  const loading = ipaddressListLoading

  const renderItem = ({ item }: any) => <IpAddressCard item={item} />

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

  return (
    <View style={{ flex: 1 }}>
      <Breadcrumb title="Ip Address" />

      {/* Main content area */}
      <View style={{ flex: 1, padding: 12 }}>

        <SectionHeader
          title=""
          showAdd={true}
          showFilter={false}
          onAddPress={() => navigation.navigate('CreateIpAddress')}
          dropdown1={null}
          dropdown2={null}
          end={true}
          count={ipaddressListCount}
        />

        {/* List Section (fixed height issue) */}
        <View style={{ flex: 1, marginTop: 10 }}>
          {loading ? (
            <ShimmerPlaceholder />
          ) : (
            <FlatList
              data={ipaddressList || []}
              keyExtractor={(item, index) => String(item?.id ?? item?._id ?? index)}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingBottom: 20,
                flexGrow: 1,     // Fix height inside parent
              }}
            />
          )}
        </View>
      </View>

      {/* Pagination fixed at bottom */}
      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={count}
        totalCount={ipaddressListCount}
      />
    </View>
  )
}
