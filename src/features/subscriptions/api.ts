import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

// subscriptions

export const getSubSubscriptions = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/subscriptions/${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const postSubscription = async (data:any) => {
    const token = await AsyncStorage.getItem('token')

    const reqData = JSON.stringify(data)

    const response = await api.post(
                `/subscriptions`,
                reqData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
    return response.data;
}

export const getPlans = async () => {

    const token = await AsyncStorage.getItem('token')   

    const response = await api.get(
                `subscriptionPlans`,
                {
                    headers: {
                        "Content-Type": "application/json", 
                        Authorization: `Bearer ${token}`
                    },
                }
            );
           
            return response.data;
}