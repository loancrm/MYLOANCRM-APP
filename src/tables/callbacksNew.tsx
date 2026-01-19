import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import CallbackCard from "../components/callBacks/callbackCard";
import { callBackType } from "../constants/callBackTypes";
import PaginationContainer from "../filters/paginationContainer";
import { useCallbacklist } from "../hooks/useCallBacklist";
import SectionHeader from "../layout/SectionHeader";
import FilterModal from "../modal/filterModal";
import CustomInlineDropdown from "../ui/customInlineDropDown";
import CustomInputFieldWithDebounce from "../ui/customTextFieldWithDebounce";
import ReusableShimmer from "../ui/reUsableShimmer";
import CustomDatePicker from "../ui/reUsbaleDatePicker";

const CallBacksLists = React.memo(({ navigation }: any) => {
  console.log("callbacksnew");

  const {
    formik,
    loanType,
    resetFilters,
    users,
    showFilters,
    setShowFilters,
    callbacks,
    callBackTypeCount,
    loading,
    page,
    setPage,
    handlePrevPage,
    handleNextPage,
    handleSearch,
    applyFilters,   
    isSourcedRole// ⭐ NEW
  } = useCallbacklist();

  const renderItem = ({ item }: any) => (
    <CallbackCard item={item} navigation={navigation} refetch={applyFilters} />
  );

  const ShimmerPlaceholder = React.memo(() => (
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
  ));

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <SectionHeader
        title=""
        showAdd
        onAddPress={() => {
          navigation.navigate("AddCallBack", {
            loanType: formik?.values["loanType-eq"],
            callBackId: null,
          });
        }}
        onFilterPress={() => setShowFilters(!showFilters)}
        onSearch={(txt: any) => handleSearch(txt)}
        dropdown1={{
          selectKey: "name",
          value: formik?.values["loanType-eq"],
          options: loanType || [],
          onChange: (value: any) => formik.setFieldValue("loanType-eq", value),
          placeholder: "Select Business type",
          count: callBackTypeCount || 0,
          size: "small",
        }}
        dropdown2={null}
      />

      {/* LIST */}
      {loading ? (
        <ShimmerPlaceholder />
      ) : (
        <FlatList
          data={callbacks || []}
          keyExtractor={(item, index) => {
            const key = item?.id ?? item?._id ?? index;
            return String(key);
          }}
          renderItem={renderItem}
        />
      )}

      <PaginationContainer
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        page={page}
        count={formik.values.count}
        totalCount={callBackTypeCount || 0}
      />

      {/* FILTER MODAL */}
      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        handleResetFilters={resetFilters}
        handleApplyFilters={applyFilters}   // ⭐ USE NEW APPLY LOGIC
      >
       {
       !isSourcedRole &&
       <CustomInlineDropdown
          selectKey="id"
          label="Sourced By"
          options={users || []}
          value={formik?.values["sourcedBy-eq"]}
          onSelect={(value: any) => formik.setFieldValue("sourcedBy-eq", value)}
          placeholder="Select Sourced"
          style={{ marginBottom: 12 }}
        />
}
        <CustomInlineDropdown
          selectKey="id"
          options={callBackType || []}
          value={
            formik?.values["callbackInternalStatus-eq"] ||
            formik?.values["callbackInternalStatus-or"]
          }
          onSelect={(value: any) => {
            if (value == "1,2,3") {
              formik.setFieldValue("callbackInternalStatus-or", value);
              formik.setFieldValue("callbackInternalStatus-eq", null);
            } else {
              formik.setFieldValue("callbackInternalStatus-or", null);
              formik.setFieldValue("callbackInternalStatus-eq", value);
            }
          }}
          placeholder="Select CallBackType"
          style={{ marginBottom: 12 }}
        />

        <CustomInputFieldWithDebounce
          label="Search"
          value={formik?.values["businessName-like"]}
          placeholder="Search here"
          onChangeText={(value: any) =>
            formik.setFieldValue("businessName-like", value)
          }
        />

        <CustomInputFieldWithDebounce
          label="CallBack Id"
          value={formik?.values["callBackId-like"]}
          placeholder="Enter Here"
          onChangeText={(value: any) =>
            formik.setFieldValue("callBackId-like", value)
          }
        />

        <CustomInputFieldWithDebounce
          label="Person Name"
          value={formik?.values["businessName-like"]}
          placeholder="Enter Here"
          onChangeText={(value: any) =>
            formik.setFieldValue("businessName-like", value)
          }
        />

        <CustomDatePicker
          label="From Date"
          initialDate={formik?.values["createdOn-gte"]}
          placeholder="Select from date..."
          onDateChange={(value: any) =>
            formik.setFieldValue("createdOn-gte", value)
          }
        />

        <CustomDatePicker
          label="To Date"
          initialDate={formik?.values["createdOn-lte"]}
          placeholder="Select to date..."
          onDateChange={(value: any) =>
            formik.setFieldValue("createdOn-lte", value)
          }
        />

        <CustomDatePicker
          label="Created on"
          initialDate={formik?.values["createdOn-like"]}
          placeholder="Select created On date..."
          onDateChange={(value: any) =>
            formik.setFieldValue("createdOn-like", value)
          }
        />

      {
      !isSourcedRole &&
      <CustomInputFieldWithDebounce
          label="Created By"
          value={formik?.values["createdBy-like"]}
          placeholder="Enter Here"
          onChangeText={(value: any) =>
            formik.setFieldValue("createdBy-like", value)
          }
        />
}
        <CustomDatePicker
          label="Last Updated Range From"
          initialDate={formik?.values["lastUpdatedOn-gte"]}
          placeholder="Select Last updated Range from date..."
          onDateChange={(value: any) =>
            formik.setFieldValue("lastUpdatedOn-gte", value)
          }
        />

        <CustomDatePicker
          label="Last Updated Range To"
          initialDate={formik?.values["lastUpdatedOn-lte"]}
          placeholder="Select Last updated Range to date..."
          onDateChange={(value: any) =>
            formik.setFieldValue("lastUpdatedOn-lte", value)
          }
        />
      </FilterModal>
    </View>
  );
});

export default CallBacksLists;

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: "#eee",
    padding: 1,
    marginBottom: 10,
    borderRadius: 8,
  },
});
