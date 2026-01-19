import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import CustomInlineDropdown from "./customInlineDropDown";
import CustomSubmitButton from "./customSubmitButton";

const ListingContainerWithNav = React.memo(({setOpenFilters,hasMainFilter,filterOptions,selectedValue,setSelectedValue,placeholder,lableSelect,mainCount,hasAdd,addActionLable,addNavigation,hasNavigationSubs,navigationSubs,children}:any) => {
    const navigation:any = useNavigation()

    return (
        <View style={styles.container}>

             <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          marginBottom: 6
        }}
      >

  <TouchableOpacity 
            style={{marginRight:4}}
            onPress={() => setOpenFilters(true)}>
                   <Icon name="menu" size={28} color="#333" />
                 </TouchableOpacity>
{
    hasMainFilter &&
        <CustomInlineDropdown
          selectKey={'name'}
        
          options={filterOptions || []}
          value={selectedValue}
          
          onSelect={setSelectedValue}
          placeholder={placeholder}
          style={{ flex: 1, marginRight: 12 }}
          count={mainCount || 0}
        />
}
        {
            hasAdd &&
            <CustomSubmitButton
          title={addActionLable}
          onPress={() => { 
            hasNavigationSubs ?
navigation.navigate(addNavigation,navigationSubs)
            :
navigation.navigate(addNavigation)
             }}
        />}
      </View>


            {children}
        </View>
    )
})


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 6,
  },
});
export default ListingContainerWithNav