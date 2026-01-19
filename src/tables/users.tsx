import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native";

import UserListCard from "../components/user/userListCard";
import PaginationContainer from "../filters/paginationContainer";
import UsersFilterModel from "../filters/usersFilterModel";
import { useUsersList } from "../hooks/useUsersList";
import Breadcrumb from "../layout/Breadcrumb";
import SectionHeader from "../layout/SectionHeader";

const UsersList = ({ navigation }: any) => {
  const { users, loading,userCount, error, formik, handleReset ,usersStatus,selected,setSelected,page, setPage,handleSearch} = useUsersList();
  const [openFilters, setOpeFilters] = useState(false);

  

  console.log('users',users);
  console.log('userscount',users?.length);
  
  
   
  const handlePrevPage = () => {
    if (page !== 1) {
      const tempPage = (page - 1 - 1) * formik?.values?.count;

      formik?.setFieldValue("from", tempPage);

      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    const tempPage = page * formik?.values?.count;

    if (tempPage <= 10) {
      formik?.setFieldValue("from", tempPage);
      setPage(page + 1);
    }
  };

  const renderUser = ({ item }: { item: (typeof users)[0] }) => (
    <UserListCard item={item} navigation={navigation}
    reload={handleReset}
    />
  );

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Error: {error}</Text>
      </View>
    );
  }


  

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Breadcrumb 
      title="users"
      onBack={() => navigation.goBack()}
      />
   <View style={{flex:1,padding:12}} >
         <SectionHeader
              title=""
              showAdd={true}
              onAddPress={() => navigation.navigate("CreateUser")}
              onFilterPress={() => setOpeFilters(!openFilters) }
              onSearch={(txt:any) => handleSearch(txt)}
            
              dropdown1={{
                selectKey:'id',
                value: selected,
                options: usersStatus || [],
                onChange: setSelected ,
                placeholder:"Select User Status",
                count:userCount || 0,
                size:'small'
              }}
            
              dropdown2={null}
            />
     
     <FlatList
  style={{ flex: 1 }}
  contentContainerStyle={styles.listContainer}
  data={users}
  renderItem={renderUser}
  keyExtractor={(item) => item.id.toString()}
 
  onEndReachedThreshold={0.5}
  ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
/>


      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={formik?.values?.count}
        totalCount={10}
      />
      <UsersFilterModel
        open={openFilters}
        handler={() => setOpeFilters(!openFilters)}
        formik={formik}
        resetFilters={handleReset}
      />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    marginTop:6,
  },
  userContainer: {
    flexDirection: "row",
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    elevation: 2,
    padding: 2,
  },
  userImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
  },
  userInfo: {
    justifyContent: "center",
  },
  userName: {
    fontWeight: "bold",
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default UsersList;