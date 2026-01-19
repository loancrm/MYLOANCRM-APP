import { showSnackbar } from '@/src/features/snackBar/slice';
import { useAppSelector } from '@/src/hooks/hook';
import { logout } from '@/src/store/authActions';
import CustomLoading from '@/src/ui/customLoader';
import { decodedCookie } from '@/src/utills/getDecodedToken';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { getSubs, getSubscriptionList, postSubscription } from '../../../features/subscriptions/slice';
import { AppDispatch, RootState } from '../../../store/store';
import CustomSubmitButton from '../../../ui/customSubmitButton';

const SubscriptionScreen = ({navigation}:any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { subscripitionList, subscripitionListLoading, subscripitionListError } = useSelector((state: RootState) => state.subscription);
    const { activeSubscription,loading } = useAppSelector(
      (state: RootState) => state?.subscription
    ); 
  const [modalVisible, setModalVisible] = useState(false);
   const [selectedPlan,setSelectedPlan] = useState(null)
   const [loadingData,setLoadingData] = useState(false) 

const user = React.useMemo(() => decodedCookie()?.user, []);

    
    
 
  useEffect(() => {
    if (user?.accountId) {
      dispatch(getSubs(user?.accountId));
    }
  }, []);

  useEffect(() => {
    if (activeSubscription) {
      navigation.navigate('Home')
    }
  },[activeSubscription])

  useEffect(() => {
    dispatch(getSubscriptionList());
  }, [dispatch]);

  

  if (subscripitionListLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  } if (subscripitionListError) {
    return (
      <View style={styles.container}>
        <Text>Error: {subscripitionListError}</Text>
      </View>
    );
  }
  const plans = subscripitionList || [];

  const handleCreateSubscription = async () => {

      const tkn:any = await AsyncStorage.getItem('token')

    const decodedToken:any = jwtDecode(tkn);
    setLoadingData(true)
    const userData = decodedToken?.user

    const subscriptionData = {
      accountId:userData?.accountId ,
      name: userData?.name,
      emailId: userData?.email,
      plan_name: 'Free Trial',
      plan_type: 'Free',
      price: 0,
      durationDays: 30,
      auto_renew: 1
    };

          dispatch(postSubscription(subscriptionData)) 
          .then((action) => {
            console.log('actionpayload',action.payload);
            

             dispatch(showSnackbar({ message: 'Subscribed Successfully...!', type: 'success' }));
             setLoadingData(false)
             dispatch(logout())
            //  dispatch(getSubs(user?.accountId))
              
       
            //  navigation.navigate('Home'); 
          })
          .catch((error:any) => {
            console.log('actionerror',error);
            
            dispatch(showSnackbar({ message: "An Error occured", type: 'error' }));
            setLoadingData(false)
          })

          

  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {
      
      loadingData ?
        <CustomLoading />
      :
      plans.map((plan: any) => ( 
        <View key={plan.id} style={styles.planCard}>
          <Text style={styles.planName}>{plan.name}</Text>
          <Text style={styles.planType}>{plan.plan_type}</Text>
          <Text style={styles.planPrice}>{plan.price}</Text>
          <Text>{plan.updated_on}</Text>
          <View style={styles.featuresList}>
            {typeof plan.features === 'string' && (
              <View style={styles.featuresList}>
                {plan.features.split(',').map((feature: string, index: number) => (
                  <Text key={index} style={styles.featureItem}>• {feature.trim()}</Text>
                ))}
              </View>
            )}
          </View>
          <CustomSubmitButton 
          title='Subscribe'
          onPress={() => handleCreateSubscription()}
          buttonStyle={styles.subscribeButton}
          textStyle={styles.subscribeButtonText}
          />
         
        </View>
      ))}

      {/* <CreateSubScriptionModel 
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        navigation={navigation}
        plan={selectedPlan}
      /> */}
    </ScrollView>
  );
};

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  planCard: {
    width: screenWidth * 0.9,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  planName: {
    fontSize: 20,
    fontWeight: '600',
  },
  planPrice: {
    fontSize: 18,
    color: '#4CAF50',
    marginVertical: 10,
  },
  planType: {
    fontSize: 16,
    color: '#555',
    fontStyle: 'italic',
    fontWeight: '500',
  },

  featuresList: {
    marginBottom: 15,
  },
  featureItem: {
    fontSize: 16,
    marginVertical: 2,
  },
  subscribeButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SubscriptionScreen;