import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import AntDesign from "react-native-vector-icons/AntDesign";
export default function FipCard({item}:any) {
    const navigation:any = useNavigation()
    const onclickedit = (id:any) => {
        navigation.navigate('FipAdd',{leadId: item?.loanType ? item?.leadId : id,loanType:item?.loanType})
    } 

return (
<View




        style={{
          padding: 10,
          marginBottom: 8,
          backgroundColor: "#fff",
          borderRadius: 8,
        }}
      >

        <View style={{
          flex:1,
          flexDirection:'row',
          alignItems:'center',
          justifyContent:'space-between'
        }} >
<Text style={{ fontWeight: "600" }}>{item.businessName}</Text>
        
        <TouchableOpacity
         onPress={() => onclickedit(item?.id)}
        >
           <AntDesign name="edit" size={20} color="#212121" />
        </TouchableOpacity>
        </View>
       

        <Text style={{ color: "#666" }}>{item.contactPerson}</Text>
        <Text style={{ color: "#444" }}>{item.city}</Text>
        <Text style={{ color: "#333" }}>{item.primaryPhone}</Text>
      </View>
  )
}
