
import React from 'react'
import { Modal, View ,Text, Button,StyleSheet} from 'react-native'
import PostSubscription from '../forms/subscription';

const CreateSubScriptionModel = React.memo(({modalVisible, setModalVisible,navigation,plan}:any) => {
    return (
 <View style={styles.container}>
       
      <Modal
        animationType="slide"       
        transparent={true}        
        visible={modalVisible}    
        onRequestClose={() => setModalVisible(false)} 
      >
        <View style={styles.modalView}>
            <View style={{display:'flex',alignItems:'center',justifyContent:'flex-end'}} >
 <Button title="Close" onPress={() => setModalVisible(false)} />
            </View>
            

          <PostSubscription 
            navigation={navigation}
            plan={plan}
          />
          
                 </View>
      </Modal>
    </View>
    )
})


const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    margin: 50,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    fontSize: 18,
  },
});
export default CreateSubScriptionModel
