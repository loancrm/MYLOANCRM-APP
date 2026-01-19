import { projectConstantsLocal } from "@/src/constants/projectConstants";
import { updateLeadFileRemarks } from "@/src/features/files/slice";
import CustomInlineDropdown from "@/src/ui/customInlineDropDown";
import { getFirstDays } from "@/src/utills/getFirstDays";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { IconButton, Menu } from 'react-native-paper';
import { changeLeadStatusSlice, changeLoanLeadStatusSlice, postToCreditEvaluation } from "../../features/leads/slice";
import { showSnackbar } from "../../features/snackBar/slice";
import { useAppDispatch } from "../../hooks/hook";
// import phone from '../../../assets/phone.png'
import { Colors } from "@/src/thems/color";
import AntDesign from "react-native-vector-icons/AntDesign";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const FilesCard = React.memo(({item,refetch,loanType}:any) => {
  const navigation:any = useNavigation()
 const dispatch = useAppDispatch()
    const [visible, setVisible] = useState(false);
   const {thisMonth, nextMonth} = getFirstDays()
   const [selectedRemarks,setSelectedRemarks] = useState(item?.fileRemarks)

   
   
   


      console.log('mainLead',item);
      

     const onClickAddToLead = useCallback((id:any, status:Number,type:any) => {

      if (!type){

               dispatch(changeLeadStatusSlice({
                    id:id,
                    status:status
                }))
                .then((action:any) => {
                      dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                     refetch()
                      // refetch?.()
                      setVisible(false)
                })
                .catch((err:any) => {
                    console.log(err);
                })}
                else {
                    dispatch(changeLoanLeadStatusSlice({
                    id:id,
                    status:status
                }))
                .then((action:any) => {
                      dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                      refetch()
                      setVisible(false)
                })
                .catch((err:any) => {
                    console.log(err);
                })
                }
        },[])
          console.log('fielscard');
          
       const onClickAddToCreditEvaluation = useCallback((id:any, status:Number,type:any) => {

      if (!item?.loanType){

               dispatch(changeLeadStatusSlice({
                    id:id,
                    status:status 
                }))
                .then((action:any) => {
                      const data = action.payload

                      if (data) {
                        dispatch(postToCreditEvaluation(id))
                        .then((action:any) => {
                          console.log('myactionpayload',action.payload);
                          refetch()
                        })
                        .catch((err:any) => {
                          console.log('errormsg',err);
                          
                        }) 

                      }

                      dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                  
                      refetch?.()
                      setVisible(false)
                })
                .catch((err:any) => {
                    console.log(err);
                })}
                else {
                    dispatch(changeLoanLeadStatusSlice({
                    id:id,
                    status:status
                }))
                .then((action:any) => {

                  const data = action.payload

                      if (data) {
                        dispatch(postToCreditEvaluation(id))
                      }
                      dispatch(showSnackbar({ message: ' Successfull...!', type: 'success' }));
                      refetch()
                      
                })
                .catch((err:any) => {
                    console.log(err);
                })
                }

                setVisible(false)
        },[])


    
         const onClickView = useCallback(() => {
            
              navigation.navigate('LeadProfile',{leadId:item?.id})
            },[])

            const view = (id:any,loanType:any) => {
      setVisible(false)
      console.log('leaddetilsnav',id,loanType);
      
      navigation.navigate('LoanDetails',{leadId:id,loanType:loanType})

    }
    
        const handleChangeRemarks = (id:any,status:any) => {
          setSelectedRemarks(status)
          const reqData = {
            id:id,
            data:{
              fileRemarks:status
            }
          }
          dispatch(updateLeadFileRemarks(reqData))
          .then((action:any) => {
            dispatch(showSnackbar({message:'remarks updated successfully...!',type:'success'}))
          })
          .catch((err:any) => {
                        dispatch(showSnackbar({message:'An Error Occured...!',type:'error'}))
          })

        }
        
        const chanangeStatusOfFile = (id:any,status:any) => {
          
            const reqData = {
              id:id,
              status:status
            }
            dispatch(changeLeadStatusSlice(reqData))
            .then((action) => {
              dispatch(showSnackbar({message:'status of file has Changed',type:'success'}))
            })
            .catch((err:any) => {
                dispatch(showSnackbar({message:'An Error Occured...!',type:'error'}))
            })

        }

        const navigateToUploadFiles = () => {

          if (loanType !== 'businessLoan') {
              console.log('noloanlead',loanType);
              
               navigation.navigate('LoanLeadFileForm',{leadId:item?.leadId,loanType:loanType}) 

          }
          else {

          navigation.navigate('LeadFileForm',{leadId:item?.id}) 
        }}


    return (
    <View style={styles.itemContainer}>
      <View style={styles.headers}>

        <Text style={styles.title}>{loanType ? item?.contactPerson : item.businessName}</Text>
      <View style={{flexDirection:'row',alignItems:'center',gap:4}} >
     <TouchableOpacity onPress={navigateToUploadFiles}>
                   <AntDesign name="edit" size={20} color="white" />
                 </TouchableOpacity>
                 <TouchableOpacity
                               onPress={() =>
                                 view(!item?.loanType ? item?.id : item?.leadId, item?.loanType)
                               }
                             >
                               <Icon name="file-eye-outline" size={20} color="white" />
                             </TouchableOpacity>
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
          <Menu.Item onPress={() => { onClickAddToLead(!item?.loanType ? item?.id:item?.leadId, 1,item?.loanType) }} title="send to Leads" />
          <Menu.Item onPress={() => { onClickAddToLead(!item?.loanType ? item?.id:item?.leadId, 4,item?.loanType) }} title="send to CNI" />
          <Menu.Item onPress={() => {onClickAddToCreditEvaluation(!item?.loanType ? item?.id:item?.leadId, 5,item?.loanType)}}  title="send to credit evalution" />
           <Menu.Item onPress={() => { view(!item?.loanType ? item?.id : item?.leadId,item?.loanType) }} title="View" />
        </Menu>
     
      </View>
        

      </View>
      {/* <Text>Business Name: {item.businessName}</Text> */}
      <View style={{...styles.detailsSec,gap:4}}>
       
         {
         !item?.loanType &&
         <CustomInlineDropdown 
         size='small'
          options={projectConstantsLocal.FILE_REMARKS || []}
          selectKey="id"
                                    label='Select Remarks'
                          
                                    value={selectedRemarks}
                                    onSelect={(value:any) => {

                                      handleChangeRemarks(item?.id,value)

                                    }}
                                    placeholder="Select Remarks"
                                    style={{ marginBottom: 12 }}
                                    //  errorMessage={formik?.errors?.leadSource}

          />
}
        <Text>Contact Person: {item.contactPerson}</Text>
        <View style={styles.phoneContainer}>
          {/* <Image source={phone} style={styles.phoneIcon} /> */}
          <Text style={styles.phoneText}>{item.primaryPhone}</Text>
        </View>
        <View style={styles.placeDetails}>
          <Text>City: {item.city}</Text>
          <Text>State: {item.state}</Text>
        </View>
      </View>
    </View>
  )
})

export default FilesCard

const styles = StyleSheet.create({
  itemContainer: {
    marginBottom:16,
    borderRadius: 10,
    backgroundColor: Colors.p2,
    elevation: 3,
    overflow: 'hidden',
  },
  headers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.p2,   // 👈 header background like doctor card
    paddingHorizontal: 16,
    
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#fff',   // 👈 white text for contrast
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  phoneIcon: {
    height: 16,
    width: 16,
    paddingTop: 3,
    paddingBottom: 3
  },
  phoneText: {
    fontWeight: '300',
    color: '#141414ff',
    paddingLeft: 8,
    paddingTop: 3,
    paddingBottom: 3
  },
  placeDetails:{
    paddingTop:3,
    paddingBottom:3
  },
  detailsSec: {
    backgroundColor: '#f4f6f6',
    padding: 16,
    borderRadius: 10
  },

});