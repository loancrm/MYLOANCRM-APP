import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";


 export const createAnBankerApi = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post( 
                `/bankers`,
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




 export const updateAnBankerApi = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/bankers/${id}`,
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

 export const getBankersApi = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
 

    const response = await api.get(
                `/bankers`,
               
                {
                    params:filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            return response.data;

}

 export const getBankersCountApi = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
 

    const response = await api.get(
                `/bankers/total`,
               
                {
                    params:filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            return response.data;

}


 export const getBankerById = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
 

    const response = await api.get(
                `/bankers/${id}`,
               
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            return response.data;

}