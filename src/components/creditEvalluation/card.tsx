import { changeLeadStatusSlice, changeLoanLeadStatusSlice, postToCreditEvaluation } from '@/src/features/leads/slice';
import { showSnackbar } from '@/src/features/snackBar/slice';
import { useAppDispatch } from '@/src/hooks/hook';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { IconButton, Menu } from 'react-native-paper';

export default function CardCredentials({item,refetchData}:any) {
    const [visible,setVisible] = useState(false)
    const dispatch = useAppDispatch()
    const navigation:any = useNavigation()

     const onClickAddToFiles = useCallback((id:any,type:any) => {
    
          if (!item?.loanType){
    
                   dispatch(changeLeadStatusSlice({
                        id:id,
                        status:3 
                    }))
                    .then((action:any) => {
                          const data = action.payload
    
                          dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                         refetchData(type)
                          // refetch?.()
                          setVisible(false)
                    })
                    .catch((err:any) => {
                        console.log(err);
                    })}
                    else {
                        dispatch(changeLoanLeadStatusSlice({
                        id:id,
                        status:3
                    }))
                    .then((action:any) => {
    
                      const data = action.payload
    
                          if (data) {
                            dispatch(postToCreditEvaluation(id))
                          }
                          dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                          refetchData(type)
                          setVisible(false)
                    })
                    .catch((err:any) => {
                        console.log(err);
                    })
                    }
            },[])
            console.log('creitcard');
            
            const navigateTOEdit = useCallback((id:any,type:any) => {
              setVisible(false)
              
              if (!type) {
              
              navigation.navigate('CreditForm',{leadId:id,type:null})
}
else { 
  
              
              navigation.navigate('CreditForm',{leadId:id,type:type})

}
            },[])

  return (
    <View style={styles.card}>
        <View style={{flex:1,flexDirection:'row', alignItems:'center',justifyContent:'flex-end'}} >
     <Menu
          visible={visible}
          onDismiss={() => setVisible(!visible)}
          anchor={
            <IconButton
              icon="dots-vertical" // uses MaterialCommunityIcons
              size={24}
              onPress={() => setVisible(!visible)}
            />
          }
        >
           <Menu.Item onPress={() => {navigateTOEdit(item?.loanType ? item?.leadId :item?.id,item?.loanType ) }} title="Edit" />
          <Menu.Item onPress={() => { }} title="View" />
                      <Menu.Item onPress={() => { onClickAddToFiles(!item?.loanType ? item?.id : item?.leadId,item?.itemType)}} title="send to Files" />
        </Menu>
        </View>
   
   {item?.businessName && <View style={styles.cardHeader}>
      <Text style={styles.businessName}>{item?.businessName || "-"}</Text>
      <Text style={styles.businessEntity}>{item?.businessEntity ? item.businessEntity.toUpperCase() : "-"}</Text>
    </View>}
    <Text style={styles.meta}>
      <Text style={styles.label}>Contact: </Text>{item?.contactPerson || "N/A"} 
      | 
      <Text style={styles.label}>Phone: </Text>{item?.primaryPhone || "-"}
    </Text>
    {item?.city || item?.state ? (
      <Text style={styles.meta}>
        <Text style={styles.label}>City: </Text>
        {item?.city || "-"}
        {item?.state ? `, ${item.state}` : ""}
      </Text>
    ) : null}
    {item?.natureOfBusiness ? (
      <Text style={styles.meta}>
        <Text style={styles.label}>Nature: </Text>{item.natureOfBusiness}
      </Text>
    ) : null}
    <View style={styles.row}>
     {item?.businessTurnover && <Text style={styles.pill}>{item?.businessTurnover || "-"}</Text>}
      <Text style={styles.pill}>
        {item?.hadOwnHouse === "own" ? "Own House" : item?.hadOwnHouse === "rented" ? "Rented" : "-"}
      </Text>
    {
    item?.businessOperatingSince  &&
    <Text style={styles.pill}>
        {item?.businessOperatingSince ? `Since ${item.businessOperatingSince}` : ""}
      </Text>}
    </View>
    {item?.loanRequirement ? (
      <Text style={styles.loanReq}>
        <Text style={styles.label}>Loan Requirement: </Text>
        {typeof item?.loanRequirement === "number"
          ? `₹${item.loanRequirement.toLocaleString()}`
          : item.loanRequirement}
      </Text>
    ) : null}
    {item?.remarks ? (
      <Text style={styles.remarks}>{item.remarks.trim()}</Text>
    ) : null}
  </View>
  )
}


// Styles for beautiful UI
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 16,
    borderRadius: 14,
    shadowColor: "#3e4756",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  businessName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50"
  },
  businessEntity: {
    fontSize: 12,
    color: "#27ae60",
    backgroundColor: "#eafaf1",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8
  },
  meta: {
    color: "#555",
    marginBottom: 3,
    fontSize: 14,
  },
  label: {
    fontWeight: "bold",
    color: "#333",
  },
  row: {
    flexDirection: "row",
    marginVertical: 8,
    gap: 8,
    flexWrap: "wrap",
  },
  pill: {
    backgroundColor: "#f7f8fa",
    color: "#226",
    fontSize: 13,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 7,
    marginBottom: 4
  },
  loanReq: {
    color: "#2053a7",
    fontWeight: "600",
    marginTop: 3,
    marginBottom: 3,
    fontSize: 15
  },
  remarks: {
    fontStyle: "italic",
    color: "#aab7b8",
    marginTop: 6,
    fontSize: 13,
  }
});